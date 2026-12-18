// Relie chaque perso de l'appli à son image AniList.
// Usage : node outils/anilist_match.js dossier_cache  -> écrit outils/images-persos.js (à coller dans index.html) et un rapport.
const fs=require('fs'),path=require('path');
const dir=process.argv[2],root=path.join(__dirname,'..');
const h=fs.readFileSync(path.join(root,'index.html'),'utf8');
const js=h.slice(h.indexOf("const L=s=>"),h.indexOf("const QSJ1=QSJ.length"));
const D=new Function(js.replace(/const (ANIME|AUC|HARD|QSJ)=/g,"var $1=")+";return {ANIME,AUC,QSJ}")();
const ALIAS=require('./alias-persos.js');
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ō/g,'o').replace(/ū/g,'u').replace(/['’]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/ou\b/g,'o').replace(/ou/g,'o').replace(/uu/g,'u').replace(/oo/g,'o').replace(/ei/g,'e').replace(/ii/g,'i').replace(/\s+/g,' ').trim();
const e0=h.indexOf("const ENC_T={"),e1=h.indexOf("};",e0)+2,ENC_T=new Function(h.slice(e0,e1).replace("const ENC_T=","return "))();
const chars=a=>{const s=new Set();for(const c of D.ANIME[a].cats)if(c.p)c.l.forEach(n=>s.add(n));(D.AUC[a]||[]).forEach(n=>s.add(n));
 for(const t of Object.values(ENC_T[a]||{}))t.split(',').forEach(x=>x.split('/').forEach(y=>{y=y.replace(/=.*/,'').trim();if(y)s.add(y)}));
 D.QSJ.filter(q=>q[0]==a).forEach(q=>{const al=q[1].split('|');if(!al.some(x=>s.has(x)))s.add(al[0])});return [...s]};
const qsjNames=a=>D.QSJ.filter(q=>q[0]==a).map(q=>q[1].split('|')[0]);
module.exports.chars=chars;
if(require.main!==module)return;
const out={},rep=[];let tot=0,ok=0;
for(const a of Object.keys(D.ANIME)){
 const list=[],seen=new Set();
 for(const f of fs.readdirSync(dir).filter(f=>f.startsWith(a+'-'))){for(const c of JSON.parse(fs.readFileSync(path.join(dir,f))).chars){if(seen.has(c.id)||!c.img||/default/.test(c.img))continue;seen.add(c.id);
  const full=norm(c.n),toks=full.split(' ').filter(Boolean);list.push({...c,full,rev:toks.slice().reverse().join(' '),toks,alts:c.alt.map(norm)})}}
 const al=ALIAS[a]||{};out[a]={};
 for(const n of [...new Set([...chars(a),...qsjNames(a)])]){tot++;const qs=[al[n],n,n.replace(/\s*\(.*?\)\s*/g,' ')].filter(Boolean).map(norm);const ps=(n.match(/\((.*?)\)/)||[])[1];if(ps)qs.push(norm(ps));
  let best=null;
  for(const c of list){let s=0;
   for(const q of qs){const qt=q.split(' ');let t=0;
    if(q==c.full||q==c.rev)t=100;else if(c.alts.includes(q))t=85;else if(qt.length>1&&qt.every(x=>c.toks.includes(x)))t=75;else if(qt.length==1&&c.toks.includes(q))t=55;
    if(q!==qs[0]&&al[n])t-=10;s=Math.max(s,t)}
   if(!s)continue;s+=(c.r=='MAIN'?6:c.r=='SUPPORTING'?2:0)+Math.min(8,Math.log10(1+c.f)*1.6);
   if(!best||s>best.s)best={s,c}}
  if(best){ok++;out[a][n]=best.c.img.replace('https://s4.anilist.co/file/anilistcdn/character/','');rep.push(`${a}\t${n}\t=> ${best.c.n}\t${best.s.toFixed(0)}`)}else rep.push(`${a}\t${n}\t=> ???`)}
}

// Dernier recours : images des wikis Fandom (outils/fandom_images.py), adresse complète
const FD=fs.existsSync(path.join(__dirname,'images-fandom.json'))?JSON.parse(fs.readFileSync(path.join(__dirname,'images-fandom.json'))):{};
for(const a in FD)for(const [n,u] of Object.entries(FD[a]))if(out[a]&&!out[a][n]){out[a][n]=u;ok++;const i=rep.indexOf(`${a}\t${n}\t=> ???`);if(i>=0)rep[i]=`${a}\t${n}\t=> (Fandom)`}
fs.writeFileSync(path.join(__dirname,'rapport-images.txt'),rep.join('\n')+'\n');
console.log(`${ok} / ${tot} persos ont une image`);
// Met la liste à jour directement dans index.html (entre les marqueurs /*PIC_IMG*/ … /*/PIC_IMG*/)
const ip=path.join(root,'index.html'),ih=fs.readFileSync(ip,'utf8').replace(/\/\*PIC_IMG\*\/.*?\/\*\/PIC_IMG\*\//s,'/*PIC_IMG*/const PIC_IMG='+JSON.stringify(out)+';/*/PIC_IMG*/');
fs.writeFileSync(ip,ih);
