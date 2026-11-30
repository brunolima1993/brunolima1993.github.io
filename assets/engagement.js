/* Observational only: never grants a plan or blocks a user action. */
(function(root){
  const screens={garagem:'Garagem',cadastro:'Cadastro_Veiculo',painel:'Painel',servicos:'Historico_Manutencoes','servico-form':'Registro_Manutencao',planos:'Assinatura',config:'Ajustes',bemvindo:'Boas_vindas',conta:'Boas_vindas','criar-conta':'Cadastro_Conta','verificar-email':'Verificar_Email','recuperar-senha':'Recuperar_Senha','recuperacao-enviada':'Recuperacao_Enviada',identidade:'Nome_Termos',termos:'Termos',avisos:'Avisos',fipe:'FIPE',gastos:'Gastos',notificacoes:'Notificacoes','conta-dados':'Conta_Dados','documento-legal':'Documento_Legal',guia:'Guia','adicionar-gasto':'Controle_Gastos',lancamentos:'Lancamentos',ferramentas:'Ferramentas',etanol:'Etanol_Gasolina',veiculos:'Veiculos',corrida:'Gerar_Corrida',clientes:'Clientes',comprovantes:'Comprovantes',viagens:'Checklists_Viagem',viagem:'Checklist_Viagem',transferencia:'Exportar_Dados','listas-corridas':'Listas_Corridas','lista-corridas':'Lista_Corridas'};
  const events=new Set(['cadastro_concluido','veiculo_cadastrado','manutencao_registrada','trial_start','trial_end','paywall_visto','subscribe','termos_aceitos','comecar_sem_conta','login_concluido','garagem_vazia_vista','cadastro_veiculo_iniciado','painel_visto','notificacao_permitida','notificacao_negada']);
  const inFlight=new Set(), viewedThisScreen=new Set(); let lastScreen='';
  const send=(op,args)=>{try{return Promise.resolve(root.TMyNative?.call(op,args)).catch(()=>false);}catch(_){return Promise.resolve(false);}};
  function event(name){if(events.has(name))send('analytics',{name});}
  async function once(name,key){
    if(!events.has(name)||!key||!root.TMyNative)return;
    const raw=name+'|'+key;if(inFlight.has(raw))return;inFlight.add(raw);
    try{
      const digest=await root.crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));
      const storage='tmycar:analytics:'+Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
      if(root.localStorage.getItem(storage))return;
      const ok=await send('analytics',{name});
      if(ok===true)root.localStorage.setItem(storage,'1');
    }catch(_){}finally{inFlight.delete(raw);}
  }
  function screen(route){
    const name=screens[route]||({'gasto-ipva':'IPVA','gasto-multas':'Multas','gasto-seguro':'Seguro','gasto-combustivel':'Abastecimento','gasto-manutencao':'Gastos_Manutencao','gasto-outros':'Outros_Gastos'})[route];
    if(!name||name===lastScreen)return;lastScreen=name;viewedThisScreen.clear();
    send('analyticsScreen',{name});if(name==='Assinatura')event('paywall_visto');
  }
  function viewed(name,route){
    if(screens[route]!==lastScreen || viewedThisScreen.has(name) || !events.has(name))return;
    viewedThisScreen.add(name);event(name);
  }
  async function trial(uid,end,active){
    if(!uid||!Number.isFinite(end)||!root.TMyNative)return;
    try{
      const digest=await root.crypto.subtle.digest('SHA-256',new TextEncoder().encode(uid+'|'+end));
      const key='tmycar:trial-observed:'+Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
      if(active && end>Date.now())root.localStorage.setItem(key,'1');
      else if(end<=Date.now() && root.localStorage.getItem(key))await once('trial_end',uid+'|'+end);
    }catch(_){}
  }
  root.TMyEngagement={event,once,screen,viewed,trial,maintenance(){event('manutencao_registrada');send('reviewPositive',{});}};
})(window);
