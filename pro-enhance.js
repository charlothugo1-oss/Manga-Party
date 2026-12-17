(function(){
const AV=[{"id":"op_luffy","name":"Luffy","anime":"op","need":0,"bg":"hsl(204 55% 42%)"},{"id":"op_zoro","name":"Zoro","anime":"op","need":0,"bg":"hsl(51 55% 42%)"},{"id":"op_nami","name":"Nami","anime":"op","need":0,"bg":"hsl(266 55% 42%)"},{"id":"op_sanji","name":"Sanji","anime":"op","need":0,"bg":"hsl(113 55% 42%)"},{"id":"op_usopp","name":"Usopp","anime":"op","need":0,"bg":"hsl(328 55% 42%)"},{"id":"op_chopper","name":"Chopper","anime":"op","need":0,"bg":"hsl(175 55% 42%)"},{"id":"op_robin","name":"Robin","anime":"op","need":0,"bg":"hsl(22 55% 42%)"},{"id":"op_franky","name":"Franky","anime":"op","need":25,"bg":"hsl(237 55% 42%)"},{"id":"op_brook","name":"Brook","anime":"op","need":25,"bg":"hsl(84 55% 42%)"},{"id":"op_jinbe","name":"Jinbe","anime":"op","need":25,"bg":"hsl(299 55% 42%)"},{"id":"op_ace","name":"Ace","anime":"op","need":25,"bg":"hsl(146 55% 42%)"},{"id":"op_sabo","name":"Sabo","anime":"op","need":25,"bg":"hsl(361 55% 42%)"},{"id":"op_law","name":"Law","anime":"op","need":40,"bg":"hsl(208 55% 42%)"},{"id":"op_shanks","name":"Shanks","anime":"op","need":40,"bg":"hsl(55 55% 42%)"},{"id":"op_mihawk","name":"Mihawk","anime":"op","need":50,"bg":"hsl(270 55% 42%)"},{"id":"op_akainu","name":"Akainu","anime":"op","need":50,"bg":"hsl(117 55% 42%)"},{"id":"op_katakuri","name":"Katakuri","anime":"op","need":55,"bg":"hsl(332 55% 42%)"},{"id":"op_yamato","name":"Yamato","anime":"op","need":60,"bg":"hsl(179 55% 42%)"},{"id":"op_kaido","name":"Kaido","anime":"op","need":70,"bg":"hsl(26 55% 42%)"},{"id":"op_bigmom","name":"Big Mom","anime":"op","need":70,"bg":"hsl(241 55% 42%)"},{"id":"op_bb","name":"Barbe Noire","anime":"op","need":75,"bg":"hsl(88 55% 42%)"},{"id":"op_roger","name":"Roger","anime":"op","need":85,"bg":"hsl(303 55% 42%)"},{"id":"op_wb","name":"Barbe Blanche","anime":"op","need":80,"bg":"hsl(150 55% 42%)"},{"id":"op_imu","name":"Im","anime":"op","need":100,"bg":"hsl(365 55% 42%)"},{"id":"op_joyboy","name":"Joy Boy","anime":"op","need":100,"bg":"hsl(212 55% 42%)"},{"id":"op_rocks","name":"Rocks","anime":"op","need":100,"bg":"hsl(59 55% 42%)"},{"id":"na_naruto","name":"Naruto","anime":"na","need":0,"bg":"hsl(274 55% 42%)"},{"id":"na_sasuke","name":"Sasuke","anime":"na","need":0,"bg":"hsl(121 55% 42%)"},{"id":"na_sakura","name":"Sakura","anime":"na","need":0,"bg":"hsl(336 55% 42%)"},{"id":"na_kakashi","name":"Kakashi","anime":"na","need":0,"bg":"hsl(183 55% 42%)"},{"id":"na_itachi","name":"Itachi","anime":"na","need":25,"bg":"hsl(30 55% 42%)"},{"id":"na_gaara","name":"Gaara","anime":"na","need":20,"bg":"hsl(245 55% 42%)"},{"id":"na_pain","name":"Pain","anime":"na","need":50,"bg":"hsl(92 55% 42%)"},{"id":"na_madara","name":"Madara","anime":"na","need":75,"bg":"hsl(307 55% 42%)"},{"id":"na_kaguya","name":"Kaguya","anime":"na","need":100,"bg":"hsl(154 55% 42%)"},{"id":"db_goku","name":"Goku","anime":"db","need":0,"bg":"hsl(1 55% 42%)"},{"id":"db_vegeta","name":"Vegeta","anime":"db","need":0,"bg":"hsl(216 55% 42%)"},{"id":"db_gohan","name":"Gohan","anime":"db","need":0,"bg":"hsl(63 55% 42%)"},{"id":"db_piccolo","name":"Piccolo","anime":"db","need":0,"bg":"hsl(278 55% 42%)"},{"id":"db_freezer","name":"Freezer","anime":"db","need":25,"bg":"hsl(125 55% 42%)"},{"id":"db_cell","name":"Cell","anime":"db","need":40,"bg":"hsl(340 55% 42%)"},{"id":"db_boo","name":"Boo","anime":"db","need":50,"bg":"hsl(187 55% 42%)"},{"id":"db_broly","name":"Broly","anime":"db","need":55,"bg":"hsl(34 55% 42%)"},{"id":"db_beerus","name":"Beerus","anime":"db","need":70,"bg":"hsl(249 55% 42%)"},{"id":"db_jiren","name":"Jiren","anime":"db","need":80,"bg":"hsl(96 55% 42%)"},{"id":"db_whis","name":"Whis","anime":"db","need":85,"bg":"hsl(311 55% 42%)"},{"id":"ds_tanjiro","name":"Tanjiro","anime":"ds","need":0,"bg":"hsl(158 55% 42%)"},{"id":"ds_nezuko","name":"Nezuko","anime":"ds","need":0,"bg":"hsl(5 55% 42%)"},{"id":"ds_rengoku","name":"Rengoku","anime":"ds","need":40,"bg":"hsl(220 55% 42%)"},{"id":"ds_muzan","name":"Muzan","anime":"ds","need":100,"bg":"hsl(67 55% 42%)"},{"id":"jjk_yuji","name":"Yuji","anime":"jjk","need":0,"bg":"hsl(282 55% 42%)"},{"id":"jjk_gojo","name":"Gojo","anime":"jjk","need":20,"bg":"hsl(129 55% 42%)"},{"id":"jjk_sukuna","name":"Sukuna","anime":"jjk","need":70,"bg":"hsl(344 55% 42%)"},{"id":"mha_deku","name":"Deku","anime":"mha","need":0,"bg":"hsl(191 55% 42%)"},{"id":"mha_bakugo","name":"Bakugo","anime":"mha","need":0,"bg":"hsl(38 55% 42%)"},{"id":"mha_allmight","name":"All Might","anime":"mha","need":30,"bg":"hsl(253 55% 42%)"},{"id":"mha_afo","name":"AFO","anime":"mha","need":100,"bg":"hsl(100 55% 42%)"}];
const AL={"op":"One Piece","na":"Naruto","db":"Dragon Ball","ds":"Demon Slayer","jjk":"Jujutsu Kaisen","mha":"My Hero Academia"};
const sk=k=>"mp_"+k;
const get=(k,d)=>{try{const v=localStorage.getItem(sk(k));return v?JSON.parse(v):d}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(sk(k),JSON.stringify(v))}catch(e){}};
const starters=()=>AV.filter(a=>!a.need).map(a=>a.id);
function defProf(){
  const pl=get("players",["Hugo","Joueur 2"]);
  return {active:0,list:pl.slice(0,8).map((p,i)=>({id:"p"+i,pseudo:String(p).slice(0,16),avatar:AV[i%6].id,unlocked:starters()}))};
}
function loadP(){
  let P=get("profiles_v1",null);
  if(!P||!P.list||!P.list.length){P=defProf();set("profiles_v1",P)}
  const st=new Set(starters());
  P.list.forEach(pr=>{const u=new Set([...(pr.unlocked||[]),...st]);pr.unlocked=[...u];if(!AV.some(a=>a.id===pr.avatar))pr.avatar=starters()[0]});
  return P;
}
function saveP(P){set("profiles_v1",P);const names=P.list.map(p=>p.pseudo);set("players",names);try{if(window.S&&S.players){S.players=names.slice();if(typeof save==="function")save()}}catch(e){}}
function loadProg(){return Object.assign({op:0,na:0,db:0,ds:0,jjk:0,mha:0},get("anime_progress_v1",{}))}
function saveProg(p){set("anime_progress_v1",p)}
function bump(a,d){if(!a)return;const p=loadProg();p[a]=Math.min(100,Math.max(0,(p[a]|0)+(d||5)));saveProg(p);unlock()}
function unlock(){
  const prog=loadProg(),P=loadP();let ch=0;
  P.list.forEach(pr=>{const h=new Set(pr.unlocked||[]);AV.forEach(a=>{if((!a.need||(prog[a.anime]|0)>=a.need)&&!h.has(a.id)){h.add(a.id);ch=1}});pr.unlocked=[...h]});
  if(ch)saveP(P);
}
const byId=id=>AV.find(a=>a.id===id)||AV[0];
const sty=id=>"background:"+byId(id).bg;
const ini=n=>(String(n||"?").trim().charAt(0)||"?").toUpperCase();
function close(){document.querySelector(".mp-sheet-bg")?.remove()}
function openProfile(i){
  close();unlock();
  const P=loadP(),prog=loadProg();
  i=Math.max(0,Math.min(P.list.length-1,i|0));const pr=P.list[i];const un=new Set(pr.unlocked||[]);
  let sel=pr.avatar;
  const bg=document.createElement("div");bg.className="mp-sheet-bg";
  bg.onclick=e=>{if(e.target===bg)close()};
  const cells=AV.map(a=>{
    const lock=!un.has(a.id),on=pr.avatar===a.id;
    return `<button type="button" class="${lock?"locked":""}" data-av="${a.id}" aria-pressed="${on}" style="${sty(a.id)}" title="${a.name}${lock?` (${a.need}% ${AL[a.anime]||a.anime})`:""}"><span class="mp-an">${a.name}</span></button>`;
  }).join("");
  const rows=Object.keys(AL).map(k=>{const v=Math.min(100,prog[k]|0);return `<div class="row"><span class="lab">${AL[k]}</span><div class="bar"><i style="width:${v}%"></i></div><span class="pct">${v}%</span></div>`}).join("");
  bg.innerHTML=`<div class="mp-sheet" role="dialog"><h2>Profil joueur</h2><p class="mp-sub">Pseudo + tête de perso. Débloque les têtes selon ta progression (ex. 100% One Piece → Im & Joy Boy).</p>
  <div class="mp-field"><label>Pseudo</label><input id="mpPseudo" maxlength="16" value="${(pr.pseudo||"").replace(/"/g,""")}"></div>
  <div class="mp-field"><label>Tête d'utilisateur</label></div><div class="mp-avatars">${cells}</div>
  <div class="mp-field"><label>Progression</label></div><div class="mp-progress">${rows}</div>
  <div class="mp-row"><button type="button" class="ghost" id="mpX">Fermer</button><button type="button" class="pri" id="mpOK">Enregistrer</button></div></div>`;
  document.body.appendChild(bg);
  bg.querySelectorAll(".mp-avatars button").forEach(b=>b.onclick=()=>{
    if(b.classList.contains("locked")){const a=byId(b.dataset.av);alert(a.name+"\nAtteins "+a.need+"% sur "+(AL[a.anime]||a.anime));return}
    sel=b.dataset.av;bg.querySelectorAll(".mp-avatars button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.av===sel?"true":"false"));
  });
  bg.querySelector("#mpX").onclick=close;
  bg.querySelector("#mpOK").onclick=()=>{
    pr.pseudo=(bg.querySelector("#mpPseudo").value||"").trim().slice(0,16)||pr.pseudo;
    pr.avatar=sel;P.active=i;saveP(P);close();
    try{if(typeof draw==="function")draw();else location.reload()}catch(e){location.reload()}
  };
}
function openHub(){
  unlock();const P=loadP();close();
  const bg=document.createElement("div");bg.className="mp-sheet-bg";bg.onclick=e=>{if(e.target===bg)close()};
  const rows=P.list.map((pr,i)=>`<button type="button" data-i="${i}" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:10px 12px;margin-bottom:8px"><span class="av av-img" style="${sty(pr.avatar)};width:40px;height:40px">${ini(pr.pseudo)}</span><span style="flex:1"><b style="display:block">${pr.pseudo}</b><small style="color:var(--muted)">${byId(pr.avatar).name}</small></span><span style="color:var(--muted)">›</span></button>`).join("");
  bg.innerHTML=`<div class="mp-sheet"><h2>Joueurs</h2><p class="mp-sub">Chaque joueur a son pseudo et sa tête débloquable.</p>${rows}<div class="mp-row"><button type="button" class="ghost" id="mpAdd">Ajouter</button><button type="button" class="pri" id="mpClose">OK</button></div></div>`;
  document.body.appendChild(bg);
  bg.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>openProfile(+b.dataset.i));
  bg.querySelector("#mpClose").onclick=close;
  bg.querySelector("#mpAdd").onclick=()=>{if(P.list.length>=8){alert("Max 8 joueurs");return}P.list.push({id:"p"+Date.now(),pseudo:"Joueur "+(P.list.length+1),avatar:AV[0].id,unlocked:starters()});saveP(P);openHub()};
}
function paint(){
  unlock();const P=loadP();
  const avs=document.querySelector(".hplayers .avs");
  if(avs)avs.innerHTML=P.list.slice(0,6).map(pr=>`<span class="av av-img" style="${sty(pr.avatar)}">${ini(pr.pseudo)}</span>`).join("");
  const hp=document.querySelector(".hplayers");
  if(hp&&!hp.dataset.mp){hp.dataset.mp="1";hp.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();openHub()},true)}
  const sm=document.querySelector(".hplayers small");if(sm)sm.textContent="Profils";
  const b=document.querySelector(".hplayers b");if(b)b.textContent=P.list.length+" joueur"+(P.list.length>1?"s":"");
}
document.addEventListener("click",e=>{
  if(!e.target.closest("[data-g],[data-a=open],[data-a=openT],[data-a=openDaily]"))return;
  try{((window.S&&S.animes)||get("animes2",["op","na","db"])).slice(0,2).forEach(a=>bump(a,3))}catch(err){}
},true);
function run(){paint()}
const app=document.getElementById("app");
if(app){const mo=new MutationObserver(()=>{clearTimeout(run.t);run.t=setTimeout(run,50)});mo.observe(app,{childList:true,subtree:false})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
setTimeout(run,300);setTimeout(run,1000);
})();
