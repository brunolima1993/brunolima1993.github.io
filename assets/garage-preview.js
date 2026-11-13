/* Read-only local garage preview. Never changes Auth, plans, routes or app state. */
(function(root){
 'use strict';
 const KEY='tmycar:garage-preview:v1';let panel=null,owner=null;
 function project(uid,vehicles){
  if(typeof uid!=='string'||!uid)return null;
  return {uid,vehicles:(Array.isArray(vehicles)?vehicles:[]).filter(v=>v&&!v.inativo).slice(0,3).map(v=>({name:[v.marca,v.modelo].filter(Boolean).join(' ').slice(0,100),km:Number.isFinite(v.km)&&v.km>=0?v.km:null})),saved:Date.now()};
 }
 function hide(){if(panel)panel.remove();panel=null;owner=null;root.document?.documentElement.classList.remove('garage-preview-open');}
 function clear(){hide();try{root.localStorage.removeItem(KEY);}catch(e){}}
 function save(uid,vehicles){try{const value=project(uid,vehicles);if(value)root.localStorage.setItem(KEY,JSON.stringify(value));}catch(e){}}
 function verify(user){if(!user||(owner&&user.uid!==owner))clear();}
 function show(){
  let data;try{data=JSON.parse(root.localStorage.getItem(KEY));}catch(e){return;}
  if(!data||typeof data.uid!=='string'||!Array.isArray(data.vehicles)||!data.vehicles.length||!Number.isFinite(data.saved)||Date.now()-data.saved>30*86400000)return;
  const splash=root.document.getElementById('splash');if(!splash)return;
  owner=data.uid;panel=root.document.createElement('section');panel.className='garage-start-preview';panel.setAttribute('aria-label','Prévia local da garagem');
  function text(tag,value,parent=panel){const el=root.document.createElement(tag);el.textContent=value;parent.appendChild(el);return el;}
  text('h1','Sua garagem');text('p','Dados salvos neste aparelho. Confirmando sua conta…');
  for(const v of data.vehicles.slice(0,3)){const card=text('article','');text('h2',String(v.name||'Veículo').slice(0,100),card);if(Number.isFinite(v.km))text('p',v.km.toLocaleString('pt-BR')+' km',card);}
  text('small','A edição fica disponível após confirmar sua conta.');
  splash.appendChild(panel);root.document.documentElement.classList.add('garage-preview-open');
 }
 root.TMyGaragePreview={save,clear,verify,hide,project};
 if(root.document){
  const css=root.document.createElement('style');css.textContent='.garage-start-preview{position:absolute;inset:0;z-index:1;overflow:auto;padding:60px 24px 190px;background:var(--bg,#061322);color:var(--text,#fff);font-family:system-ui;text-align:center}.garage-start-preview h1{font-size:30px}.garage-start-preview>p,.garage-start-preview small{opacity:.75}.garage-start-preview article{border:1px solid #7894ad55;border-radius:20px;padding:16px;margin:16px 0;background:var(--card,#102133)}html[data-theme="light"] .garage-start-preview{background:#eef4ff;color:#172e45}html[data-theme="light"] .garage-start-preview article{background:#fff}.garage-preview-open .splash-recovery{z-index:2;background:#092039;padding:12px;border-radius:16px;bottom:15px}';root.document.head.appendChild(css);
  root.addEventListener('tmycar:rota-pronta',hide);root.addEventListener('tmycar:pronto',hide);
  show();
 }
})(typeof window==='undefined'?globalThis:window);
