/* Langues de Soirée Manga.
   L'appli est écrite en français. Pour les autres langues, on traduit le texte au moment où il s'affiche :
   chaque texte français affiché est cherché dans lang/<code>.json (texte français -> traduction).
   - Clé sans accolades : texte exact (espaces en trop ignorés).
   - Clé avec {0}, {1}… : modèle. "Termine {0} parties" reconnaît "Termine 5 parties".
     Dans la traduction : {0} remet la valeur (traduite si elle est elle-même dans le dictionnaire),
     {0:forme1|forme2} choisit le singulier ou le pluriel selon le nombre {0}
     (3 formes pour le russe : un|quelques|beaucoup).
   - Les noms de persos et le texte non trouvé restent tels quels.
   Ajouter un texte dans l'appli : lancer `node outils/i18n.js` qui liste les textes à traduire. */
(function(){
'use strict';
const LANGS={fr:'Français',en:'English',es:'Español'};
const LOC={fr:'fr-FR',en:'en-GB',es:'es-ES',it:'it-IT',zh:'zh-CN',ja:'ja-JP',ko:'ko-KR',ru:'ru-RU',fi:'fi-FI'};
const KEY='mp_lang';
let pref=null;try{pref=localStorage.getItem(KEY)}catch(e){}
const detect=()=>{const l=[].concat(navigator.languages||[],navigator.language||[]);for(const x of l){const c=String(x).slice(0,2).toLowerCase();if(LANGS[c])return c}return 'en'};
const lang=pref&&LANGS[pref]?pref:detect();
const html=document.documentElement;html.lang=lang;
window.MP_LANG=lang;
const I={lang,auto:!(pref&&LANGS[pref]),langs:LANGS,locale:LOC[lang],ready:lang=='fr',t:s=>s,
 set(c){try{if(c&&LANGS[c])localStorage.setItem(KEY,c);else localStorage.removeItem(KEY)}catch(e){}location.reload()},
 /* Liste à afficher dans les Réglages */
 select(){const o=(v,n,on)=>`<option value="${v}"${on?' selected':''}>${n}</option>`;
  return `<select id="langSel" translate="no" aria-label="Langue · Language">${o('',(LANGS[detect()])+' (auto)',I.auto)}${Object.keys(LANGS).map(c=>o(c,LANGS[c],!I.auto&&c==lang)).join('')}</select>`}};
window.MP_I18N=I;
document.addEventListener('change',e=>{if(e.target&&e.target.id=='langSel')I.set(e.target.value)});
if(lang=='fr')return;

/* Dates et nombres dans la langue choisie (le code demande 'fr-FR') */
const fixLoc=l=>l==='fr-FR'||l==='fr'?LOC[lang]:l;
for(const [P,ms] of [[Date.prototype,['toLocaleDateString','toLocaleTimeString','toLocaleString']],[Number.prototype,['toLocaleString']]])
 for(const m of ms){const f=P[m];P[m]=function(l,o){return f.call(this,fixLoc(l),o)}}

html.classList.add('i18n-wait');
const unhide=()=>html.classList.remove('i18n-wait');
setTimeout(unhide,2500);

const EX=new Map(),EXL=new Map(),PAT=[],CACHE=new Map();
const caseLike=(k,v)=>{const a=k[0],up=a!==a.toLowerCase();return up?v[0].toUpperCase()+v.slice(1):v[0].toLowerCase()+v.slice(1)};
const PR=(()=>{try{return new Intl.PluralRules(LOC[lang])}catch(e){return {select:n=>n==1?'one':'other'}}})();
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const norm=s=>s.replace(/\s+/g,' ').trim();
function build(d){for(const k in d){const v=d[k];if(typeof v!='string'||!v)continue;const nk=norm(k);
 if(!/\{\d+#?\}/.test(nk)){EX.set(nk,v);if(!EXL.has(nk.toLowerCase()))EXL.set(nk.toLowerCase(),v);continue}
 const lit=nk.replace(/\{\d+#?\}/g,'');if(lit.replace(/[^\p{L}]/gu,'').length<3)continue;
 const idx=[];/* {n} collé à la fin d'un mot ("joueur{2}") : juste une terminaison (s, e, es…) */
 const parts=nk.split(/(\{\d+#?\})/);
 const src='^'+parts.map((p,i)=>{const m=p.match(/^\{(\d+)(#?)\}$/);if(m){idx.push(+m[1]);return m[2]?'(\\d[\\d\\s.,]*)':/\p{L}$/u.test(parts[i-1]||'')?'(s|e|es|x|)':'([\\s\\S]+?)'}return reEsc(p)}).join('')+'$';
 const src2=src;
 const hint=lit.split(/\s+/).sort((a,b)=>b.length-a.length)[0]||'';
 PAT.push({re:new RegExp(src2,'u'),idx,v,hint,len:lit.length})}
 PAT.sort((a,b)=>b.len-a.len)}
function fill(v,vals){return v.replace(/\{(\d+)(?::([^{}]*))?\}/g,(m,n,forms)=>{const x=vals[n];if(x===undefined)return '';
 if(forms==null){const r=tr(x);return r==null?x:r}
 const f=forms.split('|'),num=parseFloat(String(x).replace(/[^\d.,-]/g,'').replace(',','.'));const c=isNaN(num)?'other':PR.select(num);
 return f.length>=3?f[{one:0,few:1,many:2}[c]??2]:f[c=='one'?0:f.length-1]})}
/* Traduit un texte ; renvoie null s'il n'est pas dans le dictionnaire */
function tr(s){const k=norm(s);if(!k||!/\p{L}/u.test(k))return null;if(CACHE.has(k))return CACHE.get(k);
 let r=EX.has(k)?EX.get(k):EXL.has(k.toLowerCase())?caseLike(k,EXL.get(k.toLowerCase())):null;
 if(r==null)for(const p of PAT){if(p.hint&&!k.includes(p.hint))continue;const m=k.match(p.re);if(m){const vals={};p.idx.forEach((n,i)=>vals[n]=m[i+1]);r=fill(p.v,vals);break}}
 /* Ponctuation autour (« : texte », « , texte ») : on traduit le cœur */
 if(r==null){const m=k.match(/^([:,;·.()«»"“”\-–—\s]*)(.*?)([:,;·.()«»"“”\-–—\s]*)$/);if(m&&(m[1]||m[3])&&m[2]&&m[2]!==k){let c=EX.get(m[2]);if(c!=null)r=m[1]+c+m[3];else{const k2=norm(m[2]+m[3]);c=EX.get(k2);if(c!=null&&k2!==k)r=m[1]+c}}}
 CACHE.set(k,r);return r}
const keep=(orig,out)=>{const a=orig.match(/^\s*/)[0],b=orig.match(/\s*$/)[0];return a+out+b};
I.t=s=>{if(s==null)return s;const r=tr(String(s));return r==null?s:keep(String(s),r)};
const tLines=s=>String(s).split('\n').map(I.t).join('\n');
const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','CODE','NOSCRIPT']);
const DONE=new WeakMap();
const ATTRS=['placeholder','aria-label','title','alt'];
function tNode(n){if(n.nodeType==3){const p=n.parentNode;if(!p||SKIP.has(p.nodeName)||DONE.get(n)===n.data)return;if(p.closest&&p.closest('[translate=no]'))return;
  const r=tr(n.data);if(r!=null){const o=keep(n.data,r);if(o!==n.data)n.data=o}DONE.set(n,n.data);return}
 if(n.nodeType!=1||SKIP.has(n.nodeName))return;if(n.getAttribute('translate')=='no')return;
 tAttrs(n);if(n.querySelectorAll)n.querySelectorAll('['+ATTRS.join('],[')+']').forEach(tAttrs);
 const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let x;const L=[];while((x=w.nextNode()))L.push(x);L.forEach(tNode)}
const ADONE=new WeakMap();
function tAttrs(el){if(!el.getAttribute||(el.closest&&el.closest('[translate=no]')))return;const d=ADONE.get(el)||{};for(const a of ATTRS){const v=el.getAttribute(a);if(v&&d[a]!==v){const r=tr(v);const o=r!=null?r:v;d[a]=o;if(o!==v)el.setAttribute(a,o)}}ADONE.set(el,d)}
/* Textes dessinés (image de fin à partager) et textes copiés ou partagés */
const C2=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;
if(C2)for(const m of ['fillText','strokeText','measureText']){const f=C2[m];C2[m]=function(t,...a){return f.call(this,I.ready?I.t(t):t,...a)}}
try{const cb=navigator.clipboard;if(cb&&cb.writeText){const f=cb.writeText.bind(cb);cb.writeText=t=>f(I.ready?tLines(t):t)}}catch(e){}
try{if(navigator.share){const f=navigator.share.bind(navigator);navigator.share=o=>f(o&&I.ready&&o.text?{...o,text:tLines(o.text)}:o)}}catch(e){}

function start(d){build(d);I.ready=true;
 const go=()=>{tNode(document.body);document.title=I.t(document.title);
  new MutationObserver(ms=>{for(const m of ms){if(m.type=='characterData')tNode(m.target);else if(m.type=='attributes')tAttrs(m.target);else m.addedNodes.forEach(tNode)}})
   .observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});unhide()};
 if(document.body)go();else document.addEventListener('DOMContentLoaded',go)}
fetch('lang/'+lang+'.json').then(r=>{if(!r.ok)throw r.status;return r.json()}).then(start).catch(()=>unhide());
})();
