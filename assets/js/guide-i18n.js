/* Sentence-level translation for the long English guide sections.
   Dictionaries (assets/js/guide-i18n-<lang>.js) map an English sentence or text node to its translation.
   Text without an entry stays English and is counted, so coverage can be measured. English is always restorable. */
(function () {
  'use strict';
  var SEL = '[data-dch-guide-root], [lang="en"][data-dch-no-i18n], p.seo-summary-v12[data-dch-no-i18n], label[data-dch-no-i18n], .toc-v12-content, .page-meta-v12';
  var SKIP = '#costModel,#costShare,script,style,pre,code,.dch-guide-language-note,[data-dch-keep-en]';
  var orig = new WeakMap(), loaded = {}, loading = {};
  function lang() { return (window.DCHI18N && window.DCHI18N.getLanguage && window.DCHI18N.getLanguage()) || document.documentElement.lang || 'en'; }
  function units(text) {
    var m = String(text).match(/^(\s*)([\s\S]*?)(\s*)$/);
    var core = m[2];
    if (!core) return {pre: m[1], parts: [], post: m[3]};
    var parts = core.split(/(?<=[.!?])(?<!\b[A-Z]\.)(?<!\b(?:e\.g|i\.e|vs|approx|No)\.)\s+(?=[A-Z0-9(\u201c"])/);
    return {pre: m[1], parts: parts, post: m[3]};
  }
  function textNodes() {
    var out = [];
    document.querySelectorAll(SEL).forEach(function (root) {
      if (root.closest('#costModel,#costShare')) return;
      root.setAttribute('data-dch-guide-root', '1');
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) {
        var p = n.parentElement;
        if (!p || p.closest(SKIP) || !n.nodeValue.trim()) continue;
        out.push(n);
      }
    });
    return out;
  }
  var ATTRS = ['Back to home', 'Site information'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function dated(s, l) {
    var r = s.match(/^Updated (January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2}), (\d{4}) \u2022 Estimated reading time: (\d+) ?\S+$/);
    if (r) {
      var d2 = new Date(Date.UTC(+r[3], MONTHS.indexOf(r[1]), +r[2])), lc = l === 'es' ? 'es-ES' : l === 'zh-CN' ? 'zh-CN' : 'fil-PH';
      var f2 = new Intl.DateTimeFormat(lc, {year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'}).format(d2), k = r[4];
      if (l === 'es') return 'Actualizado: ' + f2 + ' \u2022 Tiempo estimado de lectura: ' + k + ' min';
      if (l === 'zh-CN') return '更新日期：' + f2 + ' \u2022 预计阅读时间：' + k + ' 分钟';
      return 'Na-update: ' + f2 + ' \u2022 Tinatayang oras ng pagbasa: ' + k + ' min';
    }
    var m = s.match(/^Updated (January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2}), (\d{4})\.?$/);
    if (!m) return null;
    var dt = new Date(Date.UTC(+m[3], MONTHS.indexOf(m[1]), +m[2])), loc = l === 'es' ? 'es-ES' : l === 'zh-CN' ? 'zh-CN' : 'fil-PH';
    var f = new Intl.DateTimeFormat(loc, {year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'}).format(dt);
    return (l === 'es' ? 'Actualizado: ' : l === 'zh-CN' ? '更新日期：' : 'Na-update: ') + f + (l === 'zh-CN' || !/\.$/.test(s) ? '' : '.');
  }
  var DYN = ['Check the waist, neck and hip measurements.', 'Enter positive measurements in inches and a positive weight in pounds.', 'These measurements do not produce a valid estimate.', 'Invalid input', 'Enter valid values.', 'Check the vehicle price, down payment and fees.', 'Enter an amount and a positive exchange rate.', 'Enter a valid first day of the last period.', '40 weeks'];
  var MANGLED = {'Check the vehicle price, down payment and fees.': ['Check the vehicle price, down payment y fees.'], '40 weeks': ['40 Linggo']};
  function fixInvalid() {
    var l = lang(), all = window.DCH_GUIDE_I18N || {}, d = l === 'en' ? null : all[l];
    document.querySelectorAll('.result-main, #weeks').forEach(function (e) {
      var cur = e.textContent.trim();
      DYN.forEach(function (k) {
        var variants = [k, k.replace(/ and /g, ' y '), k.replace(/ and /g, ' at ')].concat(MANGLED[k] || []);
        Object.keys(all).forEach(function (g) { if (all[g][k]) variants.push(all[g][k]); });
        if (variants.indexOf(cur) < 0) return;
        var t = (d && d[k]) || k;
        if (cur !== t) e.textContent = t;
      });
    });
  }
  ['input', 'click', 'change'].forEach(function (ev) { document.addEventListener(ev, function () { setTimeout(fixInvalid, 30); }, true); });
  var uiTimer = 0, uiRuns = 0; var UIKEYS = ['Save calculator', 'Saved \u2713'], UIBAD = {'I-i-print / PDF': 'I-print / PDF'}, uiBusy = false;
  function fixUi() {
    if (uiBusy) return; uiBusy = true; var STRV = {"No clicks": ["No clics", "No 次点击"], "No positive monthly contribution": ["Sin aportación mensual positiva", "没有为正的月度贡献", "Walang positibong buwanang kontribusyon"], "Cash-flow positive": ["Flujo de caja positivo", "现金流为正", "Positibo ang cash flow"], "No finite runway at current assumptions": ["Sin duración finita con los supuestos actuales", "按当前假设没有有限的可维持时间", "Walang may hangganang runway sa kasalukuyang palagay"], "Undefined (no current liabilities)": ["No definido (sin pasivos corrientes)", "未定义（无流动负债）", "Hindi tinukoy (walang kasalukuyang pananagutan)"]};
    var l = lang(), all = window.DCH_GUIDE_I18N || {}, d = l === 'en' ? null : all[l];
    document.querySelectorAll('.dch-favorite-btn span:last-child').forEach(function (e) {
      var cur = e.textContent.trim();
      UIKEYS.forEach(function (k) {
        var v = [k]; Object.keys(all).forEach(function (g) { if (all[g][k]) v.push(all[g][k]); });
        if (v.indexOf(cur) < 0) return;
        var t = (d && d[k]) || k; if (cur !== t) e.textContent = t;
      });
    });
    document.querySelectorAll('.result-list li strong').forEach(function (e) {
      var cur = e.textContent.trim(); ['Estimate calculated','Undefined (zero CPC)','Undefined (zero CPA)','Undefined (zero spend)','Not available','No clicks','No positive monthly contribution','Cash-flow positive','No finite runway at current assumptions','Undefined (no current liabilities)'].forEach(function (k) {
        var v = [k].concat(STRV[k]||[]); Object.keys(all).forEach(function (g) { if (all[g][k]) v.push(all[g][k]); });
        if (v.indexOf(cur) < 0) return; var t = (d && d[k]) || k; if (cur !== t) e.textContent = t; });
    });
    var LBL = {'Total interest over full term:': ['Kabuuang Tagal ng interes sa loob ng buo:'], 'Remaining balance after elapsed years:': ['Natitirang balanse pagkatapos ng elapsed Taon:'], 'Paid off after:': [], 'Total interest with the extra payment:': [], 'Interest saved:': [], 'Calculation status:': [], 'Total payments simulated:': [],"Clicks from future budget at the same CPC:": ["Clics del presupuesto futuro con el mismo CPC:", "按相同 CPC 计算的未来预算可获点击次数：", "Clicks mula sa hinaharap badyet at ang same CPC:"],"Spend per 100 clicks:": ["Gastar por 100 clics:", "支出每100 点击次数：", "Gastos bawat 100 clicks:"],"Clicks per $1,000 spend:": ["Clics por gasto de $1,000:", "每 1,000 美元支出获得的点击次数：", "Clicks bawat $1,000 gastos:"],"Current total ad spend:": ["Gasto total actual de anuncios:", "当前广告总支出：", "Kasalukuyang Kabuuang ad gastos:"],"Estimated clicks from future impressions:": ["Clics estimados de impresiones futuras:", "未来展示次数预计可带来的点击次数：", "Tinatayang clicks mula sa hinaharap impressions:"],"Estimated spend for future clicks:": ["Gasto estimado para futuros clics:", "未来点击次数的预计支出：", "Tinatayang gastos para sa hinaharap clicks:"],"Clicks per 1,000 impressions:": ["Clics por 1,000 impresiones:", "点击次数每1,000 展示次数：", "Clicks bawat 1,000 impressions:"],"Current impressions per click:": ["Impresiones actuales por clic:", "当前展示次数每次点击：", "Kasalukuyan impressions bawat click:"],"Estimated acquisitions from future budget:": ["Adquisiciones estimadas con cargo al presupuesto futuro:", "未来预算预计可带来的获客数：", "Tinatayang acquisitions mula sa hinaharap badyet:"],"Revenue from current acquisitions:": ["Ingresos de las adquisiciones actuales:", "当前获客带来的收入：", "Kita mula sa kasalukuyan acquisitions:"],"Return on ad spend:": ["Retorno del gasto publicitario:", "广告支出回报率：", "Tubo on ad gastos:"],"Gross value minus ad spend:": ["Valor bruto menos gasto publicitario:", "总价值减去广告支出：", "Kabuuan halaga minus ad gastos:"],"Expected gross profit from all leads:": ["Ganancia bruta esperada de todos los clientes potenciales:", "全部销售线索的预计毛利润：", "Inaasahang kabuuang tubo mula sa lahat ng mga lead:"],"Lead acquisition spend:": ["Gasto en adquisición de clientes potenciales:", "线索获取支出：", "Potensyal na kostumer pagkuha gastos:"],"Estimated net acquisition return:": ["Rentabilidad neta estimada de la adquisición:", "预计获客净回报：", "Tinatayang netong balik mula sa pagkuha:"],"Expected customers won:": ["Los clientes esperados ganaron:", "预期客户胜场：", "Inaasahang mga kostumer won:"],"Contribution margin per unit:": ["Margen de contribución por unidad:", "单位贡献毛利：", "Margin ng ambag bawat yunit:"],"Contribution margin ratio:": ["Relación de margen de contribución:", "贡献毛利比率：", "Margin ng ambag ratio:"],"Estimated operating profit:": ["Beneficio operativo estimado:", "预计运营利润：", "Tinatayang Tubo sa operasyon:"],"Break-even units:": ["Unidades de equilibrio:", "盈亏平衡单位：", "Punto ng pagbawi mga yunit:"],"Estimated total processed volume:": ["Volumen total procesado estimado:", "预计处理总额：", "Tinatayang Kabuuang processed Dami:"],"Estimated net received:": ["Se ha estimado que se recibe en la red:", "预计实际净收入：", "Tinatayang neto received:"],"Effective fee rate:": ["Tasa de comisión efectiva:", "实际费率：", "Antas ng Epektibo bayarin:"],"Charge needed to net the target per payment:": ["Cargo necesario para redir el objetivo por pago:", "每笔付款达到目标净额所需的收费金额：", "Singil kinakailangan to neto ang layunin bawat bayad:"],"Estimated gross contribution before ads:": ["Contribución bruta estimada antes de los anuncios:", "扣除广告支出前的预计贡献利润：", "Tinatayang kabuuan ambag bago mga patalastas:"],"Estimated payment and refund cost:": ["Gasto estimado de pago y reembolso:", "预计还款额和退税费用：", "Tinatayang Gastos sa bayad at refund:"],"Estimated net profit margin:": ["Margen de beneficio neto estimado:", "预计净利润利润率：", "Tinatayang netong tubo margin:"],"Estimated break-even revenue:": ["Ingresos estimados por equilibrio:", "预计盈亏平衡收入：", "Tinatayang punto ng pagbawi kita:"],"Estimated campaign revenue:": ["Ingresos estimados de la campaña:", "预计广告活动收入：", "Tinatayang kampanya kita:"],"Estimated gross profit:": ["Beneficio bruto estimado:", "预计毛利润：", "Tinatayang kabuuang tubo:"],"Total SEO investment:": ["Inversión SEO total:", "SEO 总投入：", "Kabuuang SEO pamumuhunan:"],"Estimated conversions:": ["Conversiones estimadas:", "预计转化：", "Tinatayang conversions:"],"Estimated monthly sales volume:": ["Volumen de ventas mensuales estimado:", "预计每月销售额：", "Tinatayang Buwanang dami ng benta:"],"Estimated transaction fees:": ["Tarifas de transacción estimadas:", "预计交易手续费：", "Tinatayang transaction mga bayarin:"],"Estimated net proceeds:": ["Ingresos netos estimados:", "预计净所得：", "Tinatayang neto matatanggap:"],"Effective processing cost:": ["Costo de procesamiento efectivo:", "实际处理费用：", "Gastos sa Epektibo processing:"],"Estimated clicks and conversions:": ["Clics y conversiones estimados:", "预计点击量和转化量：", "Tinatayang mga click at pagpapalit:"],"Estimated revenue:": ["Ingresos estimados:", "预计收入：", "Tinatayang kita:"],"Estimated ROAS:": ["ROAS estimados:", "预计 ROAS（广告支出回报率）：", "Tinatayang ROAS:"],"Estimated ROI and break-even CPC:": ["ROI estimado y CPC de equilibrio:", "预计 ROI（投资回报率） 和盈亏平衡 CPC（每次点击成本）：", "Tinatayang ROI at punto ng pagbawi CPC:"],"Total CRM cost:": ["Costo total del CRM:", "CRM 总成本：", "Kabuuang Gastos sa CRM:"],"Estimated productivity value:": ["Valor estimado de productividad:", "预计生产效率价值：", "Tinatayang productivity halaga:"],"Gross profit from incremental revenue:": ["Beneficios brutos de ingresos incrementales:", "增量收入带来的毛利润：", "Kabuuang tubo mula sa incremental kita:"],"Estimated net benefit:": ["Beneficio neto estimado:", "预计净收益：", "Tinatayang neto benepisyo:"],"Estimated final value fee:": ["Cuota de valor final estimada:", "预计最终价值费用：", "Tinatayang Panghuling halaga bayarin:"],"Estimated promoted listing fee:": ["Cuota de cotización promovida estimada:", "预计促销后的挂牌费用：", "Tinatayang bayarin sa na-promote na listing:"],"Estimated order profit:": ["Beneficio estimado de la orden:", "预计订单利润：", "Tinatayang order tubo:"],"Estimated processing fees:": ["Tarifas de procesamiento estimadas:", "预计处理费用：", "Tinatayang processing mga bayarin:"],"Estimated refund and dispute fees:": ["Tasas estimadas de reembolso y disputa:", "预计退税和争议费用：", "Tinatayang refund at dispute mga bayarin:"],"Gross processed volume:": ["Volumen bruto procesado:", "处理总额：", "Kabuuan processed Dami:"],"Estimated net received before refunds:": ["Se ha recibido neto estimado antes de los reembolsos:", "退款前预计净到账金额：", "Tinatayang neto received bago refunds:"],"Contribution profit per order before ads:": ["Beneficio de contribución por pedido antes de los anuncios:", "扣除广告支出前的每单贡献利润：", "Ambag tubo bawat order bago mga patalastas:"],"Break-even revenue from entered budget:": ["Ingresos de equilibrio de los presupuestos introducidos:", "按输入预算计算的盈亏平衡收入：", "Punto ng pagbawi kita mula sa inilagay badyet:"],"Break-even orders from entered budget:": ["Pedidos de equilibrio del presupuesto introducido:", "按输入预算计算的盈亏平衡订单数：", "Punto ng pagbawi mga order mula sa inilagay badyet:"],"Maximum advertising cost per order:": ["Máximo costo publicitario por pedido:", "每笔订单可承受的最高广告成本：", "Pinakamataas advertising gastos bawat order:"],"Estimated transaction and processing fees:": ["Tarifas estimadas de transacción y procesamiento:", "预计交易和处理费用：", "Tinatayang transaction at processing mga bayarin:"],"Estimated advertising fee:": ["Cuota de publicidad estimada:", "预计广告手续费：", "Tinatayang advertising bayarin:"],"Estimated referral fee:": ["Cuota de referencia estimada:", "预计推荐费费用：", "Tinatayang referral bayarin:"],"Fulfillment, storage and other fees:": ["Cumplimiento, almacenamiento y otros gastos:", "履约，存储和其他费用：", "Fulfillment, imbakan at iba pang mga bayarin:"],"Estimated advertising cost:": ["Costo de publicidad estimado:", "预计广告费用：", "Tinatayang Gastos sa advertising:"],"Estimated net proceeds before product cost:": ["Los ingresos netos estimados antes del costo del producto:", "扣除产品成本前的预计净收入：", "Tinatayang neto matatanggap bago produkto gastos:"],"Total campaign cost:": ["Costo total de la campaña:", "广告活动总成本：", "Kabuuang Gastos sa kampanya:"],"Estimated purchases or conversions:": ["Compras o conversiones estimadas:", "预计购买金额或转化：", "Tinatayang mga pagbili o pagpapalit:"]};
    document.querySelectorAll('.result-list li').forEach(function (li) {
      var n = li.firstChild; if (!n || n.nodeType !== 3) return;
      var cur = n.nodeValue.trim();
      Object.keys(LBL).forEach(function (k) {
        var v = [k].concat(LBL[k]); Object.keys(all).forEach(function (g) { if (all[g][k]) v.push(all[g][k]); });
        if (v.indexOf(cur) < 0) return;
        var t = ((d && d[k]) || k) + ' ';
        if (n.nodeValue !== t) n.nodeValue = t;
      });
    });
    if (l === 'fil') document.querySelectorAll('button').forEach(function (b) { var c = b.textContent.trim(); if (UIBAD[c]) b.textContent = UIBAD[c]; });
    uiBusy = false;
  }
  if (window.MutationObserver) new MutationObserver(function () { if (uiTimer || uiRuns > 40) return; uiTimer = setTimeout(function () { uiTimer = 0; uiRuns++; fixUi(); }, 60); }).observe(document.documentElement, {childList: true, subtree: true, characterData: true});
  var _dated0 = dated;
  var UN = {es: {month: 'mes', hour: 'hora', year: 'año', week: 'semana', day: 'día', months: 'meses', years: 'años', weeks: 'semanas', days: 'días', units: 'unidades', unit: 'unidad'}, 'zh-CN': {month: '月', hour: '小时', year: '年', week: '周', day: '天', months: '个月', years: '年', weeks: '周', days: '天', units: '件', unit: '件'}, fil: {month: 'buwan', hour: 'oras', year: 'taon', week: 'linggo', day: 'araw', months: 'buwan', years: 'taon', weeks: 'linggo', days: 'araw', units: 'yunit', unit: 'yunit'}};
  dated = function (s, l) {
    var r = _dated0(s, l); if (r) return r;
    var u = UN[l]; if (!u) return r; var m;
    if ((m = s.match(/^(.+?)\s*\/\s*(month|hour|year|week|day)$/))) return l === 'zh-CN' ? m[1] + '/' + u[m[2]] : m[1] + ' / ' + u[m[2]];
    if ((m = s.match(/^([\d.,]+) (months?|years?|weeks?|days?|units?)$/))) { var w = m[2]; return l === 'zh-CN' ? m[1] + ' ' + u[w] : m[1] + ' ' + (u[w] || w); }
    return r;
  };
  function dict(l) { return window.DCH_GUIDE_I18N && window.DCH_GUIDE_I18N[l]; }
  function apply(l) {
    var d = l === 'en' ? null : dict(l), missing = 0, total = 0, missList = [];
    textNodes().forEach(function (n) {
      var r = orig.get(n);
      if (!r) { r = {o: n.nodeValue, t: null}; orig.set(n, r); }
      else if (n.nodeValue !== r.o && n.nodeValue !== r.t) { r.o = n.nodeValue; r.t = null; }
      var rec = r.o;
      if (!d) { if (n.nodeValue !== rec) n.nodeValue = rec; r.t = null; return; }
      if (!/[A-Za-z\u00C0-\u024F\u4e00-\u9fff]/.test(rec)) { r.t = null; return; }
      if (n.parentElement.closest('.page-meta-v12') && !/^Updated /.test(rec)) { r.t = null; return; }
      var u = units(rec), whole = d[u.parts.join(' ')];
      if (!whole && u.parts.length === 1) whole = dated(u.parts[0], l);
      var out;
      if (whole) out = whole;
      else out = u.parts.map(function (s) { total++; var t = d[s] || dated(s, l); if (t) return t; missing++; missList.push(s); return s; }).join(' ');
      if (whole) total++;
      r.t = u.pre + out + u.post; n.nodeValue = r.t;
    });
    fixInvalid();
    uiRuns = 0; fixUi();
    document.querySelectorAll('[aria-label],[title]').forEach(function (e) {
      ['aria-label', 'title'].forEach(function (a) {
        var v = e.getAttribute(a), k = 'dchGuideO' + a.replace('-', '');
        if (v === null) return;
        var o = e.dataset[k];
        if (o === undefined) { if (ATTRS.indexOf(v) < 0) return; o = v; e.dataset[k] = v; }
        var t = d && d[o];
        e.setAttribute(a, t || o);
      });
    });
    document.querySelectorAll(SEL).forEach(function (r) { if (!r.closest('#costModel,#costShare')) r.setAttribute('lang', l === 'en' || !d ? 'en' : l); });
    document.querySelectorAll('.dch-guide-language-note').forEach(function (note) { if (d && missing === 0) { note.setAttribute('data-dch-guide-complete', 'true'); note.hidden = true; } else note.removeAttribute('data-dch-guide-complete'); });
    window.DCHGuideI18N.lastCoverage = {language: l, units: total, missing: missing, list: missList};
    document.dispatchEvent(new CustomEvent('dch:guideapplied', {detail: {language: l}}));
  }
  function load(l, cb) {
    if (l === 'en' || dict(l)) { cb(); return; }
    if (loading[l]) { loading[l].push(cb); return; }
    loading[l] = [cb];
    var s = document.createElement('script');
    s.src = 'assets/js/guide-i18n-' + l + '.js?v=20261212';
    s.onload = s.onerror = function () { var q = loading[l]; loading[l] = null; q.forEach(function (f) { f(); }); };
    document.head.appendChild(s);
  }
  function run() { var l = lang(); load(l, function () { if (lang() === l) apply(l); }); }
  window.DCHGuideI18N = {units: units, textNodes: textNodes, apply: apply, run: run, lastCoverage: null};
  document.addEventListener('dch:languagechange', run);
  (function liveResults() {
    var timer = 0, applying = false, obs = null;
    function go() {
      var m = document.querySelector('main'); if (!m || !window.MutationObserver || !document.querySelector('form[data-dch-no-i18n]')) return;
      obs = new MutationObserver(function () {
        if (applying || timer) return;
        timer = setTimeout(function () {
          timer = 0; var l = lang(); if (l === 'en' || !dict(l)) return;
          applying = true; try { apply(l); } finally { obs.takeRecords(); applying = false; }
        }, 120);
      });
      obs.observe(m, {childList: true, subtree: true, characterData: true});
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go, {once: true}); else go();
  }());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, {once: true}); else run();
  if (window.DCHI18NLoader && window.DCHI18NLoader.ready) window.DCHI18NLoader.ready.then(run);

  /* Keep the user's entries when the language is switched. The shared loader reloads the page on a switch, which
     used to put every input back to its start value and drop a shown result or error. We save the entries and the
     last calculated entries before the reload, then restore: re-calculate the calculated entries, then put back
     any edits that were not calculated yet, without calculating them. */
  (function scenarioText() {
    var T = {
      'Enter a valid scenario before saving or comparing.': ['Ingresa un escenario válido antes de guardar o comparar.', '保存或比较之前，请先输入有效的情景。', 'Maglagay ng wastong senaryo bago mag-save o magkumpara.'],
      'Previous comparison \u2014 inputs have changed': ['Comparación anterior: los datos han cambiado', '上一次比较：输入已更改', 'Nakaraang paghahambing: nagbago ang mga input'],
      'Inputs changed. Select Compare current to refresh the comparison.': ['Los datos cambiaron. Selecciona Comparar actual para actualizar la comparación.', '输入已更改。选择“比较当前”以刷新比较。', 'Nagbago ang mga input. Piliin ang Ikumpara ang kasalukuyan para i-refresh ang paghahambing.'],
      'Baseline and current scenario': ['Base y escenario actual', '基准与当前情景', 'Baseline at kasalukuyang senaryo'],
      'Saved baseline': ['Base guardada', '已保存的基准', 'Naka-save na baseline'],
      'Input or result': ['Dato o resultado', '输入或结果', 'Input o resulta'],
      'Current calculation': ['Cálculo actual', '当前计算', 'Kasalukuyang kalkulasyon'],
      'Inputs': ['Datos', '输入', 'Mga input'],
      'Results': ['Resultados', '结果', 'Mga resulta'],
      'Not used': ['No se usa', '未使用', 'Hindi ginamit'],
      'Not compared yet': ['Aún sin comparar', '尚未比较', 'Hindi pa naikukumpara'],
      'Baseline saved. Change an input, then select Compare current.': ['Base guardada. Cambia un dato y luego selecciona Comparar actual.', '基准已保存。请修改一个输入，然后选择“比较当前”。', 'Na-save ang baseline. Magpalit ng input, saka piliin ang Ikumpara ang kasalukuyan.'],
      'Comparison updated from the inputs shown in each column.': ['Comparación actualizada con los datos mostrados en cada columna.', '比较已根据各列显示的输入更新。', 'Na-update ang paghahambing batay sa mga input na ipinapakita sa bawat column.'],
      'Saved comparison cleared.': ['Se borró la comparación guardada.', '已清除保存的比较。', 'Nabura na ang naka-save na paghahambing.'],
      'Comparison copied.': ['Comparación copiada.', '比较已复制。', 'Nakopya ang paghahambing.'],
      'Copy is unavailable here. You can select and copy the comparison table.': ['Aquí no se puede copiar. Puedes seleccionar y copiar la tabla de comparación.', '此处无法复制。您可以选中并复制比较表。', 'Hindi available ang pagkopya rito. Maaari mong piliin at kopyahin ang talahanayan ng paghahambing.'],
      'The worked example inputs are loaded.': ['Se cargaron los datos del ejemplo resuelto.', '已载入示例输入。', 'Na-load ang mga input ng halimbawa.'],
      'The page\u2019s starting values are restored.': ['Se restauraron los valores iniciales de la página.', '已恢复页面的初始值。', 'Naibalik ang mga panimulang halaga ng pahina.']
    };
    var IDX = {es: 0, 'zh-CN': 1, fil: 2}, busy = false, timer = 0;
    function run() {
      timer = 0;
      var l = lang(), i = IDX[l], root = document.getElementById('dch-scenarios');
      if (i === undefined || !root) return;
      busy = true;
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
      while ((n = w.nextNode())) { var v = n.nodeValue.trim(); if (T[v] && !n.parentElement.closest('button')) list.push([n, v]); }
      list.forEach(function (x) { x[0].nodeValue = x[0].nodeValue.replace(x[1], T[x[1]][i]); });
      busy = false;
    }
    function queue() { if (busy || timer) return; timer = setTimeout(run, 20); }
    function start() {
      var root = document.getElementById('dch-scenarios');
      if (!root || !window.MutationObserver) return false;
      new MutationObserver(queue).observe(root, {childList: true, subtree: true, characterData: true});
      queue(); return true;
    }
    var tries = 0, iv = setInterval(function () { if (start() || ++tries > 40) clearInterval(iv); }, 250);
    window.addEventListener('dchlanguagechange', queue);
  }());
  (function keepState() {
    var KEY = 'dchLangKeep:' + location.pathname, lastCalc = null, base = null, cur = null;
    function fields() { return Array.prototype.slice.call(document.querySelectorAll('main input, main select, main textarea')).filter(function (e) { return e.id !== 'dchLanguageSelect' && e.id !== 'pageCalculatorSearch' && e.type !== 'search' && e.type !== 'button' && e.type !== 'submit' && e.type !== 'hidden' && !e.closest('.dch-language-control'); }); }
    function keyOf(e, i) { return (e.id || e.name || ('#' + i)) + (e.type === 'radio' ? '=' + e.value : ''); }
    function read() { var o = {}; fields().forEach(function (e, i) { o[keyOf(e, i)] = (e.type === 'checkbox' || e.type === 'radio') ? e.checked : e.value; }); return o; }
    function write(o, fire, quietText) {
      fields().forEach(function (e, i) {
        var k = keyOf(e, i); if (!(k in o)) return;
        if (e.type === 'checkbox' || e.type === 'radio') { if (e.checked !== o[k]) { e.checked = o[k]; if (fire) e.dispatchEvent(new Event('change', {bubbles: true})); } }
        else if (e.value !== o[k]) { e.value = o[k]; if (fire && !(quietText && e.tagName !== 'SELECT')) e.dispatchEvent(new Event(e.tagName === 'SELECT' ? 'change' : 'input', {bubbles: true})); }
      });
    }
    function mark() { lastCalc = read(); }
    document.addEventListener('click', function (ev) { if (ev.target && ev.target.closest && ev.target.closest('#calculateButton')) mark(); }, true);
    function sc(n) { return document.querySelector('[data-scenario="' + n + '"]'); }
    document.addEventListener('click', function (ev) {
      var b = ev.target && ev.target.closest && ev.target.closest('[data-scenario]'); if (!b) return;
      var n = b.getAttribute('data-scenario'), snap = read();
      if (n === 'save') { var c = sc('compare'); if (c && !c.disabled) { base = snap; cur = null; } }
      else if (n === 'compare') { var p = sc('copy'); if (base && p && !p.disabled) cur = snap; }
      else if (n === 'clear') { base = null; cur = null; }
    }, false);
    document.addEventListener('submit', mark, true);
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && ev.target && ev.target.closest && ev.target.closest('main') && ev.target.tagName === 'INPUT') mark(); }, true);
    document.addEventListener('change', function (ev) {
      if (!ev.target || ev.target.id !== 'dchLanguageSelect') return;
      try { sessionStorage.setItem(KEY, JSON.stringify({ts: Date.now(), E: read(), C: lastCalc, B: base, V: cur, y: window.pageYOffset})); } catch (_) {}
    }, true);
    function restore() {
      var raw = null, st = null;
      try { raw = sessionStorage.getItem(KEY); if (raw) sessionStorage.removeItem(KEY); } catch (_) {}
      if (!raw) return;
      try { st = JSON.parse(raw); } catch (_) { return; }
      if (!st || Date.now() - st.ts > 30000) return;
      var btn = document.getElementById('calculateButton');
      if (st.B && sc('save')) {
        write(st.B, true); sc('save').click(); base = st.B;
        if (st.V && sc('compare')) { write(st.V, true); sc('compare').click(); cur = st.V; }
      }
      if (st.C && btn) { write(st.C, true); btn.click(); lastCalc = st.C; }
      write(st.E, true, false);
      if (st.y) window.scrollTo(0, st.y);
    }
    function go() { setTimeout(restore, 250); }
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, {once: true});
  }());
}());
