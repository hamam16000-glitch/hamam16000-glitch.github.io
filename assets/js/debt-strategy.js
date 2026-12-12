(function () {
  'use strict';
  window.DCHDebtStrategy = function (strategy) {
    var get = function (id) { return document.getElementById(id); };
    function n(id) { var s = get(id).value.trim(); return s === '' ? NaN : Number(s); }
    function money(x) {
      var locale = window.DCHI18N && window.DCHI18N.getLocale ? window.DCHI18N.getLocale() : 'en-US';
      return new Intl.NumberFormat(locale, {style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', useGrouping: 'always', minimumFractionDigits: 2, maximumFractionDigits: 2}).format(x);
    }
    function curLang() { return (window.DCHI18N && window.DCHI18N.getLanguage && window.DCHI18N.getLanguage()) || document.documentElement.lang || 'en'; }
    function t(tpl) {
      var args = Array.prototype.slice.call(arguments, 1), l = curLang();
      var d = l !== 'en' && window.DCH_GUIDE_I18N && window.DCH_GUIDE_I18N[l];
      return ((d && d[tpl]) || tpl).replace(/\{(\d+)\}/g, function (m, i) { return args[+i]; });
    }
    function fail(message) {
      get('mainResult').textContent = t(message);
      ['interest', 'paid', 'first'].forEach(function (id) { get(id).textContent = '—'; });
      get('detailOut').textContent = '';
    }
    function orderFor(which) {
      return which === 'avalanche' ? function (a, b) { return b.rate - a.rate; } : function (a, b) { return a.balance - b.balance; };
    }
    function whole(x) {
      var locale = window.DCHI18N && window.DCHI18N.getLocale ? window.DCHI18N.getLocale() : 'en-US';
      return new Intl.NumberFormat(locale, {style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', useGrouping: 'always', minimumFractionDigits: 0, maximumFractionDigits: 0}).format(x);
    }
    var NAMES = {snowball: 'Snowball', avalanche: 'Avalanche'};
    function nm(k) { return t(NAMES[k]); }
    var MAX_ROWS = 10, BASE_ROWS = 3;
    // The payoff model is the one this page has always used: interest is added
    // monthly, every open debt gets its minimum, and the rest of a fixed budget
    // goes to the first debt in the chosen order.
    function simulate(list, extra, which) {
      var order = orderFor(which);
      var debts = list.map(function (d) { return {id: d.id, balance: d.balance, rate: d.rate, minimum: d.minimum}; });
      var budget = debts.reduce(function (sum, d) { return sum + d.minimum; }, extra);
      var months = 0, interest = 0, paid = 0, cleared = [], rows = [];
      var bad = false;
      while (debts.length && months < 1200) {
        months++;
        var available = budget, monthInterest = 0, monthPaid = 0;
        debts.forEach(function (d) { var accrued = d.balance * d.rate / 1200; d.balance += accrued; interest += accrued; monthInterest += accrued; });
        if (!Number.isFinite(interest)) { bad = true; break; }
        debts.forEach(function (d) {
          var p = Math.min(d.minimum, d.balance, available);
          d.balance -= p; available -= p; paid += p; monthPaid += p;
        });
        debts.forEach(function (d) { if (d.balance <= 1e-8 && !d.done) { d.done = true; cleared.push({id: d.id, month: months}); } });
        debts = debts.filter(function (d) { return d.balance > 1e-8; });
        debts.sort(order);
        for (var j = 0; j < debts.length && available > 0; j++) {
          var p2 = Math.min(available, debts[j].balance);
          debts[j].balance -= p2; available -= p2; paid += p2; monthPaid += p2;
        }
        debts.forEach(function (d) { if (d.balance <= 1e-8 && !d.done) { d.done = true; cleared.push({id: d.id, month: months}); } });
        debts = debts.filter(function (d) { return d.balance > 1e-8; });
        rows.push({interest: monthInterest, paid: monthPaid, balance: debts.reduce(function (s, d) { return s + d.balance; }, 0)});
      }
      return {bad: bad, months: months, interest: interest, paid: paid, done: debts.length === 0,
        cleared: cleared, left: debts.map(function (d) { return d.id; }), rows: rows};
    }
    function el(tag, text, cls) { var e = document.createElement(tag); if (text !== undefined) e.textContent = text; if (cls) e.className = cls; return e; }
    function span(months) {
      var y = Math.floor(months / 12), m = months % 12, out = [];
      if (y) out.push(y === 1 ? t('{0} year', y) : t('{0} years', y));
      if (m || !y) out.push(m === 1 ? t('{0} month', m) : t('{0} months', m));
      return out.join(' ');
    }
    function orderText(sim) {
      if (!sim.cleared.length && !sim.left.length) return t('No debts');
      var groups = [], last = null;
      sim.cleared.forEach(function (c) {
        if (last && last.month === c.month) last.names.push(t('Debt {0}', c.id));
        else { last = {month: c.month, names: [t('Debt {0}', c.id)]}; groups.push(last); }
      });
      var text = groups.map(function (g) { return g.names.join(' + '); }).join(' → ');
      if (sim.left.length) text += (text ? ' → ' : '') + t('not cleared: {0}', sim.left.map(function (i) { return t('Debt {0}', i); }).join(', '));
      return text;
    }
    function cell(row, text, head, scope) {
      var c = el(head ? 'th' : 'td', text); if (scope) c.setAttribute('scope', scope); row.appendChild(c); return c;
    }
    function table(caption, heads, cls) {
      var wrap = el('div', undefined, 'dch-table-wrap'), t = el('table', undefined, 'dch-table' + (cls ? ' ' + cls : ''));
      t.appendChild(el('caption', caption));
      var tr = el('tr'); heads.forEach(function (h) { cell(tr, h, true, 'col'); });
      var th = el('thead'); th.appendChild(tr); t.appendChild(th);
      var tb = el('tbody'); t.appendChild(tb); wrap.appendChild(t);
      return {wrap: wrap, body: tb};
    }
    function render(debts, extra, sims, main) {
      var box = get('detailOut'); box.textContent = '';
      if (!debts.length) { return; }
      var other = strategy === 'avalanche' ? 'snowball' : 'avalanche';
      // 1. Side-by-side comparison on the same debts
      box.appendChild(el('h3', t('Snowball vs avalanche on your numbers')));
      var t1 = table(t('Same debts, same monthly budget, two payoff orders'), ['', t('Snowball'), t('Avalanche')]);
      function line(label, f) { var tr = el('tr'); cell(tr, label, true, 'row'); cell(tr, f(sims.snowball)); cell(tr, f(sims.avalanche)); t1.body.appendChild(tr); }
      line(t('Time to debt-free'), function (s) { return s.bad ? t('Out of range') : s.done ? t('{0} months ({1})', s.months, span(s.months)) : t('Not repaid within 100 years'); });
      line(t('Total interest'), function (s) { return s.bad || !s.done ? '—' : money(s.interest); });
      line(t('Debts cleared in this order'), orderText);
      box.appendChild(t1.wrap);
      var a = sims.snowball, b = sims.avalanche, msg;
      if (a.bad || b.bad) msg = t('These values exceed the calculation range.');
      else if (a.done && b.done) {
        var di = a.interest - b.interest, dm = a.months - b.months;
        if (Math.abs(di) < 0.005 && dm === 0) msg = t('Both orders give the same result here. That happens when the smallest balance also carries the highest rate, or when the budget clears everything at once.');
        else if (di > 0) {
          var sm = a.cleared[0] ? a.cleared[0].month : 0, am = b.cleared[0] ? b.cleared[0].month : 0;
          var when = dm === 0 ? t('in the same number of months') : (dm === 1 ? t('{0} month sooner', dm) : t('{0} months sooner', dm));
          msg = sm === am
            ? t('On these numbers, avalanche costs {0} less interest and finishes {1}. Both orders clear their first debt in month {2}.', money(di), when, sm)
            : t('On these numbers, avalanche costs {0} less interest and finishes {1}. Snowball clears its first debt in month {2} against month {3} for avalanche.', money(di), when, sm, am);
        }
        else msg = t('On these numbers, snowball costs {0} less interest, which is unusual. Recheck the rates and minimums you typed.', money(-di));
      } else msg = t('At least one order does not clear the debts within 100 years, so interest is not compared. A larger extra payment or higher minimums would be needed.');
      box.appendChild(el('p', msg, 'dch-note'));
      // 2. Effect of the extra payment, same method as the page
      if (extra > 0) {
        var base = simulate(debts, 0, strategy);
        if (main.done && base.done) {
          var dmo = base.months - main.months;
          box.appendChild(el('p', t('Compared with paying only the entered minimums in {0} order ({1} months, {2} interest), the extra {3} a month (freed minimums still roll over in both runs) saves {4} of interest and {5}.', nm(strategy).toLowerCase(), base.months, money(base.interest), money(extra), money(base.interest - main.interest), dmo === 1 ? t('{0} month', dmo) : t('{0} months', dmo)), 'dch-note'));
        }
      }
      // 3. Year-by-year summary of this page's method
      box.appendChild(el('h3', t('{0} plan, year by year', nm(strategy))));
      var t2 = table(t('{0} plan year by year', nm(strategy)), [t('Year'), t('Paid'), t('Interest'), t('Balance left')], 'num');
      var years = Math.ceil(main.rows.length / 12), shown = Math.min(years, 10);
      for (var y = 0; y < shown; y++) {
        var from = y * 12, to = Math.min(main.rows.length, from + 12), paid = 0, intr = 0;
        for (var k = from; k < to; k++) { paid += main.rows[k].paid; intr += main.rows[k].interest; }
        var tr = el('tr'); cell(tr, to - from === 12 ? String(y + 1) : t('{0} (months {1}-{2})', y + 1, from + 1, to), true, 'row');
        cell(tr, whole(paid)); cell(tr, whole(intr)); cell(tr, whole(main.rows[to - 1].balance)); t2.body.appendChild(tr);
      }
      box.appendChild(t2.wrap);
      box.appendChild(el('p', (years > shown ? t('Showing the first {0} of {1} years.', shown, years) + ' ' : '') + t('Yearly figures are rounded to the dollar.'), 'dch-note'));
      if (main.done && main.cleared.length) {
        var ul = el('ol', undefined, 'dch-order');
        main.cleared.forEach(function (c) { ul.appendChild(el('li', c.month >= 12 ? t('Debt {0} is paid off in month {1} ({2}).', c.id, c.month, span(c.month)) : t('Debt {0} is paid off in month {1}.', c.id, c.month))); });
        box.appendChild(el('h3', t('When each debt disappears'))); box.appendChild(ul);
      }
    }
    function rowIndexes() {
      var out = [];
      for (var i = 1; i <= MAX_ROWS; i++) {
        if (get('b' + i) && get('r' + i) && get('min' + i)) out.push(i);
      }
      return out;
    }
    function rowValues(i) {
      var ids = ['b' + i, 'r' + i, 'min' + i], raw = ids.map(function (id) { return get(id).value.trim(); });
      if (raw[0] === '' && raw[1] === '' && raw[2] === '') return {blank: true};
      return {balance: raw[0] === '' ? NaN : Number(raw[0]),
        rate: raw[1] === '' ? NaN : Number(raw[1]),
        minimum: raw[2] === '' ? NaN : Number(raw[2])};
    }
    function group(labelText, inputId, step) {
      var wrap = el('div', undefined, 'form-group');
      var label = el('label', labelText);
      label.setAttribute('for', inputId);
      var input = document.createElement('input');
      input.className = 'form-control';
      input.id = inputId;
      input.type = 'number';
      input.min = '0';
      input.step = step;
      input.value = '';
      wrap.appendChild(label);
      wrap.appendChild(input);
      return wrap;
    }
    function addRow() {
      var used = rowIndexes(), next = 0;
      for (var i = BASE_ROWS + 1; i <= MAX_ROWS; i++) { if (used.indexOf(i) < 0) { next = i; break; } }
      if (!next) return;
      var button = get('calculateButton'), card = button && button.parentNode;
      if (!card) return;
      var box = el('div', undefined, 'grid-two');
      box.id = 'debtRow' + next;
      box.appendChild(group(t('Debt {0} balance ($)', next), 'b' + next, '100'));
      box.appendChild(group(t('Debt {0} APR (%)', next), 'r' + next, '0.01'));
      box.appendChild(group(t('Debt {0} minimum payment ($/month)', next), 'min' + next, '0.01'));
      var remove = el('button', t('Remove debt {0}', next), 'result-action');
      remove.type = 'button';
      remove.setAttribute('data-debt-remove', String(next));
      var holder = el('div', undefined, 'form-group');
      holder.style.gridColumn = '1 / -1';
      holder.appendChild(remove);
      box.appendChild(holder);
      card.insertBefore(box, get('debtRowActions') || button);
      ['b' + next, 'r' + next, 'min' + next].forEach(function (id) {
        get(id).addEventListener('input', function () { if (get('mainResult').textContent === 'Invalid input') get('detailOut').textContent = ''; });
      });
      refreshBaseLabels();
    syncAddButton();
      var first = get('b' + next);
      if (first && first.focus) first.focus();
    }
    function removeRow(i) {
      var box = get('debtRow' + i);
      if (box && box.parentNode) box.parentNode.removeChild(box);
      syncAddButton();
    }
    function syncAddButton() {
      var button = get('addDebtButton');
      if (!button) return;
      var full = rowIndexes().length >= MAX_ROWS;
      button.disabled = full;
      button.textContent = full ? t('Maximum of {0} debts', MAX_ROWS) : t('Add another debt');
    }
    function refreshBaseLabels() {
      for (var i = 1; i <= BASE_ROWS; i++) {
        var label = document.querySelector ? document.querySelector('label[for="min' + i + '"]') : null;
        if (label) label.textContent = t('Debt {0} minimum payment ($/month)', i);
      }
    }
    function refreshRowLabels() {
      refreshBaseLabels();
      rowIndexes().forEach(function (i) {
        if (i <= BASE_ROWS) return;
        var box = get('debtRow' + i);
        if (!box || !box.querySelectorAll) return;
        var labels = box.querySelectorAll('label');
        if (labels.length === 3) {
          labels[0].textContent = t('Debt {0} balance ($)', i);
          labels[1].textContent = t('Debt {0} APR (%)', i);
          labels[2].textContent = t('Debt {0} minimum payment ($/month)', i);
        }
        var remove = box.querySelector('[data-debt-remove]');
        if (remove) remove.textContent = t('Remove debt {0}', i);
      });
    }
    var STORE_KEY = 'dch-debt-rows:' + location.pathname;
    function saveRows() {
      try {
        var rows = rowIndexes().map(function (i) {
          return [get('b' + i).value, get('r' + i).value, get('min' + i).value];
        });
        sessionStorage.setItem(STORE_KEY, JSON.stringify({t: Date.now(), rows: rows}));
      } catch (e) {}
    }
    function restoreRows() {
      var raw = null;
      try { raw = sessionStorage.getItem(STORE_KEY); sessionStorage.removeItem(STORE_KEY); } catch (e) { return; }
      if (!raw) return;
      var data = null;
      try { data = JSON.parse(raw); } catch (e) { return; }
      if (!data || !data.rows || !(Date.now() - data.t < 60000)) return;
      for (var n = data.rows.length; n > BASE_ROWS; n--) addRow();
      data.rows.forEach(function (values, index) {
        var i = index + 1;
        ['b', 'r', 'min'].forEach(function (prefix, k) {
          var field = get(prefix + i);
          if (field && values[k] !== undefined) field.value = values[k];
        });
      });
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    }
    var okRun = false;
    function calc() {
      okRun = false;
      var debts = [], rows = rowIndexes();
      for (var r = 0; r < rows.length; r++) {
        var i = rows[r], values = rowValues(i);
        if (values.blank) continue;
        var balance = values.balance, rate = values.rate, minimum = values.minimum;
        if (![balance, rate, minimum].every(Number.isFinite) || Math.min(balance, rate, minimum) < 0) return fail('Enter nonnegative balances, rates and minimum payments.');
        if (balance > 0) debts.push({id: i, balance: balance, rate: rate, minimum: minimum});
      }
      var extra = n('extra');
      if (!Number.isFinite(extra) || extra < 0) return fail('Enter a nonnegative extra payment.');
      var budget = debts.reduce(function (sum, d) { return sum + d.minimum; }, extra);
      if (debts.length && budget <= 0) return fail('Enter a positive monthly payment.');
      var first = debts.length ? debts.slice().sort(orderFor(strategy))[0] : null;
      var firstLabel = first ? t('{0} at {1}% APR', money(first.balance), new Intl.NumberFormat(window.DCHI18N && window.DCHI18N.getLocale ? window.DCHI18N.getLocale() : 'en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}).format(first.rate)) : t('None');
      var sims = {snowball: simulate(debts, extra, 'snowball'), avalanche: simulate(debts, extra, 'avalanche')};
      var main = sims[strategy];
      if (main.bad) return fail('These values exceed the calculation range.');
      okRun = true;
      if (!main.done) {
        get('mainResult').textContent = t('Not repaid within 100 years');
        get('interest').textContent = t('Not available: payoff not completed within 100 years');
        get('paid').textContent = t('{0} simulated through the 100-year limit (payoff incomplete)', money(main.paid));
        get('first').textContent = firstLabel;
        render(debts, extra, sims, main);
        return;
      }
      get('mainResult').textContent = t('{0} months', main.months);
      get('interest').textContent = money(main.interest);
      get('paid').textContent = money(main.paid);
      get('first').textContent = firstLabel;
      render(debts, extra, sims, main);
    }
    calc = window.DCHCalculator.wrap(calc, {"fields": [{"id": "b1", "min": 0.0}, {"id": "r1", "min": 0.0}, {"id": "b2", "min": 0.0}, {"id": "r2", "min": 0.0}, {"id": "b3", "min": 0.0}, {"id": "r3", "min": 0.0}, {"id": "min1", "min": 0.0}, {"id": "min2", "min": 0.0}, {"id": "min3", "min": 0.0}, {"id": "extra", "min": 0.0}], "outputs": ["mainResult", "interest", "paid", "first"], "primary": "mainResult"});
    ['b1', 'r1', 'b2', 'r2', 'b3', 'r3', 'min1', 'min2', 'min3', 'extra'].forEach(function (id) {
      get(id).addEventListener('input', function () { if (get('mainResult').textContent === 'Invalid input') get('detailOut').textContent = ''; });
    });
    document.addEventListener('change', function (event) {
      if (event.target && event.target.id === 'dchLanguageSelect') saveRows();
    }, true);
    var cardInputs = get('calculateButton') ? get('calculateButton').parentNode : null;
    if (cardInputs && cardInputs.addEventListener) {
      cardInputs.addEventListener('input', function () { saveRows(); });
    }
    var addButton = get('addDebtButton');
    if (addButton) addButton.addEventListener('click', function () { addRow(); });
    var cardNode = get('calculateButton') ? get('calculateButton').parentNode : null;
    if (cardNode && cardNode.addEventListener) cardNode.addEventListener('click', function (event) {
      var target = event.target && event.target.closest ? event.target.closest('[data-debt-remove]') : null;
      if (!target) return;
      removeRow(Number(target.getAttribute('data-debt-remove')));
    });
    syncAddButton();
    restoreRows();
    var wrapped = calc;
    function run2() {
      wrapped.apply(this, arguments);
      if (!okRun) get('detailOut').textContent = '';
    }
    get('calculateButton').onclick = run2;
    run2();
    var relang = function () { var d = get('detailOut'); d.setAttribute('lang', curLang() === 'en' ? 'en' : curLang()); d.setAttribute('data-dch-no-i18n', 'true'); refreshRowLabels(); syncAddButton(); if (okRun) run2(); };
    document.addEventListener('dch:guideapplied', relang);
  };
}());
