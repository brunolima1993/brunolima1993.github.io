/* Session feedback and timing only. No credentials, account data or tokens. */
(function(root){
  'use strict';
  const start=root.TMYCAR_BOOT_AT??performance.now(), samples=[];
  const allowed=new Set(['plano-cache','plano-servidor','garagem-visivel','pagina-pronta','login-inicio','login-pronto','auth-recebido','cache-conta-pronto','garagem-ou-entrada-pronta','appcheck','push-suspender','auth-sair','saida-inicio','saida-concluida']);
  function record(stage,ms,ok=true){
    if(!allowed.has(stage))return;
    const value={stage,ms:Math.round(ms),ok:!!ok};
    samples.push(value);if(samples.length>40)samples.shift();
    if(root.TMyNative)root.TMyNative.call('timing',value).catch(()=>{});
  }
  function mark(stage){record(stage,performance.now()-start);}
  async function measure(stage,work){const at=performance.now();try{const result=await work();record(stage,performance.now()-at);return result;}catch(e){record(stage,performance.now()-at,false);throw e;}}
  const style=document.createElement('style');
  style.textContent='.session-overlay{position:fixed;inset:0;z-index:10000;display:grid;place-content:center;gap:16px;text-align:center;background:var(--bg,#061322);color:var(--text,#fff);padding:28px}html[data-theme="light"] .session-overlay{background:#f0f5ff;color:#112a43}.session-overlay[hidden]{display:none}.session-spinner{width:30px;height:30px;border:3px solid #91a7be;border-top-color:#198ce6;border-radius:50%;margin:auto;animation:session-spin .8s linear infinite}@keyframes session-spin{to{transform:rotate(360deg)}}.splash-recovery{position:absolute;left:20px;right:20px;bottom:9%;text-align:center;color:#fff}.splash-recovery[hidden]{display:none}.splash-recovery button{margin-top:12px;padding:12px 20px;border:1px solid #8cbce2;border-radius:12px;background:#07355b;color:#fff;font:inherit}.splash-recovery p{margin:8px 0;font:15px/1.4 system-ui}';
  document.head.appendChild(style);
  const overlay=document.createElement('div');overlay.className='session-overlay';overlay.hidden=true;overlay.setAttribute('role','status');overlay.setAttribute('aria-live','polite');overlay.innerHTML='<span class="session-spinner" aria-hidden="true"></span><strong>Saindo da conta…</strong><span>Guardando seus dados neste aparelho.</span>';
  document.body.appendChild(overlay);
  let oldFocus=null,locked=[];
  function busy(on,mode){
    if(on){overlay.querySelector("strong").textContent=mode==='login'?'Entrando…':'Saindo da conta…';overlay.querySelector("span:last-child").textContent=mode==='login'?'':'Guardando seus dados neste aparelho.';}
    if(on===!overlay.hidden)return;
    overlay.hidden=!on;document.documentElement.classList.toggle('tmycar-session-busy',on);
    if(on){oldFocus=document.activeElement;locked=[...document.body.children].filter(x=>x!==overlay&&!x.inert);locked.forEach(x=>x.inert=true);overlay.setAttribute('tabindex','-1');overlay.focus();}
    else{locked.forEach(x=>x.inert=false);locked=[];if(oldFocus?.isConnected)oldFocus.focus();}
    root.TMyNative?.sync(true);
  }
  document.addEventListener('DOMContentLoaded',()=>mark('pagina-pronta'),{once:true});
  function bootError(){root.dispatchEvent(new Event('tmycar:boot-error'));}
  root.TMySessionUI={mark,measure,busy,bootError,snapshot:()=>samples.map(x=>({...x}))};
})(window);
