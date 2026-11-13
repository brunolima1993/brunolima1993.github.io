/* Routing readiness is separate from elapsed time; a timeout never means logout. */
(() => {
  const splash=document.getElementById('splash');if(!splash)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let closed=false,routeReady=false,planDeadline=0,planTimer=null;
  const PLAN_WAIT_MS=3000;
  const recovery=document.createElement('div');recovery.className='splash-recovery';recovery.hidden=true;
  recovery.innerHTML='<p role="status" aria-live="polite">Restaurando sua conta. Isso está demorando mais que o esperado.</p><button type="button">Tentar novamente</button>';
  recovery.querySelector('button').addEventListener('click',()=>location.reload());
  splash.appendChild(recovery);
  function slow(){if(!closed && !routeReady)recovery.hidden=false;}
  function error(){if(closed || routeReady)return;slow();recovery.querySelector('p').textContent='Não foi possível abrir sua conta. Confira a conexão e tente novamente.';}
  const timer=setTimeout(slow,6000);
  function planPending(){try{return window.TMyBootPlan?.pending()===true;}catch(_){return false;}}
  function revealWhenReady(){
    if(closed)return;
    routeReady=true;
    if(planPending()){
      if(!planDeadline)planDeadline=performance.now()+PLAN_WAIT_MS;
      if(performance.now()<planDeadline){
        clearTimeout(planTimer);planTimer=setTimeout(revealWhenReady,50);return;
      }
      // A slow/offline service never traps the user's own local data behind a loader.
      close();window.TMyBootPlan?.fallback();return;
    }
    close();
  }
  function close(){
    if(closed)return;closed=true;window.TMySessionUI?.mark('garagem-visivel');clearTimeout(timer);clearTimeout(planTimer);recovery.hidden=true;
    splash.setAttribute('aria-hidden','true');splash.classList.add('saindo');
    window.removeEventListener('tmycar:rota-pronta',revealWhenReady);window.removeEventListener('tmycar:pronto',revealWhenReady);window.removeEventListener('tmycar:boot-error',error);
    setTimeout(()=>{splash.classList.remove('on');document.documentElement.classList.remove('tmycar-splash');document.documentElement.classList.add('tmycar-sem-splash');window.dispatchEvent(new Event('tmycar:splash-fechada'));},reduced?0:140);
  }
  splash.classList.add('on');
  window.addEventListener('tmycar:rota-pronta',revealWhenReady);window.addEventListener('tmycar:pronto',revealWhenReady);window.addEventListener('tmycar:boot-error',error);
})();
