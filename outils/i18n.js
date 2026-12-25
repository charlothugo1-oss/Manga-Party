/* Liste les textes de l'interface (index.html) qui ne sont pas encore traduits dans lang/en.json et lang/es.json.
   Utilisation, depuis ce dossier :  npm i --no-save acorn acorn-walk  puis  node i18n.js
   Les questions des jeux (VF, QSJ, HARD, QD, catégories…) restent en français pour l'instant et sont ignorées ici.
   Pour un texte avec des valeurs (${n}), la clé s'écrit avec {0}, {1}… dans l'ordre des ${…} du modèle.
   Les textes qu'on ne traduit pas exprès (codes, polices…) vont dans lang/_ignorer.json. */
const fs=require('fs'),acorn=require('acorn'),walk=require('acorn-walk');
const path=require('path'),ROOT=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
const i=html.indexOf('<script>\n{')+8, j=html.indexOf('</script>',i);
const src=html.slice(i,j);
const ast=acorn.parse(src,{ecmaVersion:'latest'});
const body=ast.body[0].body;
const CONTENT=/^(ES:X|ES:QSJ\.push|PIC_IMG|ES:VF\.push|ENC_T|SYN_T|QSJ|PIC_DB,PIC_SRC|ULT_Q|HARD|PM_RAW|ANIME|QB|MI_RAW|DUO_T|POW_RAW|VF|ES:ANIME.*|TPQ|PA_RAW|QD|AUC|DK_.*|DOKI_TXT|APL|OPN|STOPW|RX|ES:Object\.assign|BlockStatement|ES:AssignmentExpression|AVATARS|ICON|LOGO|NI|QI|picSvg|bdgArt|pdSvg|BOTN|esc|PCODE|FB.*|ACCT_DOM)$/;
const NAMES=new Set();
const keys=new Map();
const add=(s,where)=>{s=s.replace(/\s+/g,' ').trim();if(!s)return;
 const lit=s.replace(/\{\d+\}/g,'');
 if(!/[A-Za-zÀ-ÿ]{2}/.test(lit))return;
 if(/^[a-z0-9_\-\.]+$/.test(s))return;
 if(/^[a-z]+[A-Z][A-Za-z0-9]*$/.test(s))return;
 if(/^[A-Z_0-9.]+$/.test(s)&&s!='IA')return;
 if(/=|^&|^[\.#\[]|^https?:|^data:|^M[\d\s.-]|^[a-z-]+:[^ ]|;\s*[a-z-]+:|^[a-z][a-zA-Z0-9]*\(|=>|\bvar\(|^\$|^\?|^image\/|Error$|^button,/.test(s))return;
 if(/^[a-z0-9 _\-]+$/.test(s)&&!/ (de|la|le|les|un|une|et|du|des|à|en|tu|ton|ta|tes|pour|avec|sur|par|ou) /.test(' '+s+' '))return;
 if(!keys.has(s))keys.set(s,new Set());keys.get(s).add(where)};
const seg=(s,where)=>{
 s.replace(/\b(?:aria-label|placeholder|title|alt|data-tip)="([^"]*)"/g,(m,v)=>{add(v,where);return ''});
 s=s.replace(/<style[\s\S]*?<\/style>/g,'').replace(/<svg[\s\S]*?<\/svg>/g,'\u0001').replace(/<[^>]*>/g,'\u0001').replace(/<[^>]*$/,'\u0001').replace(/^[^<]*>/,'\u0001');
 s.split('\u0001').forEach(x=>add(x.replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;/g,'<').replace(/&gt;/g,'>'),where))};
const tl=nd=>{let s='';nd.quasis.forEach((q,k)=>{s+=q.value.cooked;if(k<nd.expressions.length)s+='{'+k+'}'});return s};
for(const st of body){let name=st.type;if(st.type=='VariableDeclaration')name=st.declarations.map(d=>d.id.name||'?').join(',');else if(st.type=='FunctionDeclaration')name=st.id.name;
 else if(st.type=='ExpressionStatement'){const e=st.expression;const c=e.type=='CallExpression'?e.callee:null;name='ES:'+(c?src.slice(c.start,c.end).slice(0,30):e.type)}
 if(CONTENT.test(name)){walk.full(st,nd=>{if(nd.type=='Literal'&&typeof nd.value=='string')nd.value.split(/[,;|]/).forEach(t=>{t=t.split(':')[0].trim();if(t&&t.length<30)NAMES.add(t)})});continue}
 walk.full(st,nd=>{if(nd.type=='Literal'&&typeof nd.value=='string')seg(nd.value,name);else if(nd.type=='TemplateLiteral')seg(tl(nd),name)});
}
// HTML body static text
const body0=html.slice(html.indexOf('<body'),i-8).replace(/<script[\s\S]*?<\/script>/g,'');
seg(body0,'HTML');
const UIW=new Set(['Expert','Facile','Moyen','Impossible','Vrai','Faux','Prudent','Joueur','Solo','Quiz','Survie','Record','Oui','Non','Code','Mode','Équilibre','Fan','Sensei','Otaku','Maître','Légende','Détective','Éclair']);
const arr=[...keys].filter(([k])=>!(NAMES.has(k)&&!UIW.has(k)&&!/[a-zà-ÿ]{2,} [a-zà-ÿ]/.test(k))).map(([k,w])=>({k,w:[...w].join(' ')}));
const LANGS=['en','es'];
const IGN=new Set(require(path.join(ROOT,'lang','_ignorer.json')));
let total=0;
for(const l of LANGS){const d=require(path.join(ROOT,'lang',l+'.json'));const miss=arr.filter(x=>!(x.k in d)&&!IGN.has(x.k));total+=miss.length;
 console.log(`\n== ${l} : ${miss.length} texte(s) à traduire`);miss.forEach(x=>console.log(JSON.stringify(x.k),'  ←',x.w))}
if(!total)console.log('\nTout est traduit.');
