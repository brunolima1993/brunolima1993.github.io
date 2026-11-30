/* Presentation only: never used to authorize purchases, ads, or Premium actions. */
(function(root){
  /* Presentation cache only: it never grants Premium or changes limits.
     Keep a confirmed plan visible for a week so reopening after a few days
     does not wait for Auth/App Check/Firestore before showing the garage. */
  const prefix='tmycar:plan-display:v1:', maxAge=7*24*60*60*1000;
  function read(uid,local=false,now=Date.now()){
    if(local||!uid)return null;
    try{
      const c=JSON.parse(root.localStorage.getItem(prefix+uid));
      if(!c||c.uid!==uid||!Number.isFinite(c.at)||c.at>now||now-c.at>maxAge)return null;
      if(c.plan!=='premium'||!['mensal','anual','teste'].includes(c.cycle)||!Number.isFinite(c.end)||c.end<=now)return null;
      return c;
    }catch(_){return null;}
  }
  function save(uid,d,now=Date.now()){
    if(!uid)return;
    const millis=v=>typeof v==='number'?v:v?.toMillis?v.toMillis():v?.seconds?v.seconds*1000:Date.parse(v);
    const end=millis(d?.ciclo==='teste'?d?.testeFim:d?.periodoFim);
    try{
      root.localStorage.removeItem(prefix+uid);
      if(d?.status==='ativo'&&d.plano==='premium'&&['mensal','anual','teste'].includes(d.ciclo)&&Number.isFinite(end)&&end>now)
        root.localStorage.setItem(prefix+uid,JSON.stringify({uid,plan:'premium',cycle:d.ciclo,end,at:now}));
    }catch(_){}
  }
  root.TMyPlanDisplay={read,save,clear:uid=>{try{root.localStorage.removeItem(prefix+uid)}catch(_){}}};
})(globalThis);
