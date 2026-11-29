/* Daily Calculator Hub: guide (blog) page translator. Uses the saved language, loads only that dictionary. */
(function(){'use strict';
var KEY='dch-language-v2';
function norm(x){x=String(x||'en').toLowerCase();return x==='es'?'es':(x==='zh-cn'||x==='zh'?'zh-CN':(x==='fil'||x==='tl'?'fil':'en'));}
var lang='en';try{lang=norm(localStorage.getItem(KEY));}catch(_){}
var LBL={en:'Language',es:'Idioma','zh-CN':'\u8bed\u8a00',fil:'Wika'};
function sel(){
 var h=document.querySelector('.header-inner');if(!h||document.getElementById('dchBlogLang'))return;
 var w=document.createElement('label');w.style.cssText='display:inline-flex;align-items:center;gap:6px;font-size:14px;margin-left:auto';
 var s=document.createElement('select');s.id='dchBlogLang';s.style.cssText='font-size:14px;padding:4px;max-width:150px';
 [['en','English'],['es','Espa\u00f1ol'],['zh-CN','\u7b80\u4f53\u4e2d\u6587'],['fil','Filipino (Beta)']].forEach(function(o){var e=document.createElement('option');e.value=o[0];e.textContent=o[1];if(o[0]===lang)e.selected=true;s.appendChild(e);});
 s.addEventListener('change',function(){try{localStorage.setItem(KEY,s.value);}catch(_){}location.reload();});
 w.appendChild(document.createTextNode(LBL[lang]+' '));w.appendChild(s);h.appendChild(w);
}
function ws(x){return String(x).replace(/\s+/g,' ').trim();}
function apply(D){
 var tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n,list=[];
 while((n=tw.nextNode())){var p=n.parentNode&&n.parentNode.nodeName;if(p==='SCRIPT'||p==='STYLE'||p==='OPTION'||p==='SELECT')continue;list.push(n);}
 list.forEach(function(n){var t=ws(n.nodeValue);if(t&&D[t]!==undefined){var m=n.nodeValue.match(/^(\s*)[\s\S]*?(\s*)$/);n.nodeValue=m[1]+D[t]+m[2];}});
 document.querySelectorAll('[aria-label],[alt],[title],[placeholder]').forEach(function(e){['aria-label','alt','title','placeholder'].forEach(function(a){var v=e.getAttribute(a);if(v&&D[ws(v)]!==undefined)e.setAttribute(a,D[ws(v)]);});});
 var tt=ws(document.title);if(D[tt]!==undefined)document.title=D[tt];
 document.querySelectorAll('meta[name=description],meta[property="og:title"],meta[property="og:description"]').forEach(function(m){var v=m.getAttribute('content');if(v&&D[ws(v)]!==undefined)m.setAttribute('content',D[ws(v)]);});
 document.documentElement.setAttribute('lang',lang);
}
function run(){sel();if(lang==='en')return;
 var base=(document.currentScript&&document.currentScript.src)||'';
 var s=document.createElement('script');s.src=BASE+'blog-i18n-'+lang+'.js?v=19.5.9';s.onload=function(){if(window.DCH_BLOG_DICT)apply(window.DCH_BLOG_DICT);};document.head.appendChild(s);}
var BASE=(function(){var sc=document.currentScript;return sc&&sc.src?sc.src.replace(/[^\/]*$/,''):'../assets/js/';})();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
}());
