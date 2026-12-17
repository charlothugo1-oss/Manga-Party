/* pro-enhance v3 — structure pro sans changer la logique metier */
(function(){
  const ICON_TR='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.4 7.2H22l-6 4.8 2.3 7L12 16.8 5.7 21 8 14 2 9.2h7.6z"/></svg>';

  function readTournament(){
    try{
      const raw=localStorage.getItem('mp_tournament')||localStorage.getItem('tournament');
      if(raw) return JSON.parse(raw);
    }catch(e){}
    try{
      for(const k of Object.keys(localStorage)){
        if(/tournoi|tournament/i.test(k)){
          const v=JSON.parse(localStorage.getItem(k));
          if(v && (v.plan||v.i!=null)) return v;
        }
      }
    }catch(e){}
    return null;
  }

  function injectContinueBanner(){
    const main=document.querySelector('main .wrap.stack, main .wrap');
    if(!main) return;
    if(document.querySelector('.mp-cont')) return;
    if(!document.querySelector('.hhero') && !document.querySelector('.gcard')) return;

    const existing=[...document.querySelectorAll('button,a')].some(el=>/reprendre le tournoi/i.test(el.textContent||''));
    if(existing) return;

    const t=readTournament();
    if(!t || t.done) return;

    const i=(t.i|0)+1;
    const n=(t.plan&&t.plan.length)||'?';
    const btn=document.createElement('button');
    btn.className='mp-cont';
    btn.type='button';
    btn.innerHTML=`<span class="mp-ic">${ICON_TR}</span><div><span class="mp-k">Tournoi en cours</span><b>Manche ${i} sur ${n}</b><span>Reprendre la partie</span></div><i aria-hidden="true">›</i>`;
    btn.addEventListener('click',()=>{
      const open=document.querySelector('[data-a="openT"]');
      if(open) open.click();
      else {
        const any=[...document.querySelectorAll('button')].find(b=>/tournoi/i.test(b.textContent||''));
        if(any) any.click();
      }
    });
    const feat=main.querySelector('.feat');
    if(feat) main.insertBefore(btn, feat);
    else main.insertBefore(btn, main.firstChild);
  }

  function polishHomeCopy(){
    const sm=document.querySelector('.hplayers small');
    if(sm && /touche pour modifier/i.test(sm.textContent||'')){
      sm.textContent='Modifier';
    }
  }

  function polishGameHeaders(){
    document.querySelectorAll('.top .help').forEach(el=>{
      el.style.fontWeight='600';
    });
  }

  function run(){
    polishHomeCopy();
    injectContinueBanner();
    polishGameHeaders();
  }

  const app=document.getElementById('app');
  if(app){
    const mo=new MutationObserver(()=>{ clearTimeout(run._t); run._t=setTimeout(run,40); });
    mo.observe(app,{childList:true,subtree:false});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run);
  else run();
  setTimeout(run,300);
  setTimeout(run,1000);
})();
