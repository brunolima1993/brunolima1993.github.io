(function(root){
  'use strict';
  root.TMyFerramentasUI=function(api){
    const F=root.TMyFerramentas,$=id=>document.getElementById(id);
    const icon=path=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
    const screen=(id,title,body,back='ferramentas')=>'<div class="screen tools-screen" id="s-'+id+'"><div class="topbar"><div class="topbar-left"><button type="button" class="tools-back" data-back="'+back+'" aria-label="Voltar">'+icon('M15 5l-7 7 7 7')+'</button><span class="title">'+title+'</span></div></div><div class="section">'+body+'</div></div>';
    const card=(dest,title,sub)=>'<button type="button" class="tools-card" data-tool="'+dest+'"><span><strong>'+title+'</strong><small>'+sub+'</small></span></button>';
    const markup=screen('ferramentas','Ferramentas','<p class="tools-intro">Praticidade para o seu carro e suas viagens.</p><div class="tools-grid">'+
      card('viagens','Checklist de viagem','Organize os cuidados antes de pegar a estrada.')+
      card('etanol','Cálculo etanol x gasolina','Compare os preços antes de abastecer.','calc')+
      card('veiculos','Veículos','Confira quais estão ativos no seu plano.','veiculos')+
      card('corrida','Gerar comprovante','Crie um comprovante para sua corrida.','corrida')+'</div>','garagem')+
      screen('etanol','Etanol x gasolina','<form id="toolsFuelForm" class="tools-form"><label>Etanol — preço por litro (R$)<input id="toolsEtanol" inputmode="decimal" placeholder="Ex.: 4,20" maxlength="12" required></label><label>Gasolina — preço por litro (R$)<input id="toolsGasolina" inputmode="decimal" placeholder="Ex.: 6,00" maxlength="12" required></label><button class="tools-action" type="submit">Calcular</button><p class="tools-error" id="toolsFuelError" role="alert"></p></form><div id="toolsFuelResult" class="tools-result" role="status" hidden></div>')+
      screen('veiculos','Veículos','<p id="toolsVehicleSummary" class="tools-intro"></p><div id="toolsVehicles"></div><button id="toolsChooseVehicle" type="button" class="tools-action" hidden>Escolher veículo ativo</button><button id="toolsSubscribe" type="button" class="tools-action" hidden>Ver planos Premium</button>')+
      screen('corrida','Gerar comprovante','<div class="tools-grid tools-ride-menu"><button class="tools-action tools-secondary" data-tool="clientes" type="button">Clientes</button><button class="tools-action tools-secondary" data-tool="comprovantes" type="button">Comprovantes salvos</button><button class="tools-action tools-secondary" data-tool="listas-corridas" type="button">Lista</button></div><p class="tools-intro">Cada nova corrida começa com os campos limpos. Ao gerar, o comprovante é guardado no histórico para baixar ou compartilhar depois.</p><form id="toolsRideForm" class="tools-form"><label>Cliente (opcional)<select id="rideCliente"><option value="">Sem cliente selecionado</option></select></label>'+
      '<div class="tools-client-prefill"><label>Nome ou razão social do cliente (opcional)<input id="rideClienteNome" maxlength="100"></label><label>CPF/CNPJ do cliente (opcional)<input id="rideClienteDocumento" maxlength="18"></label><label>Telefone do cliente (opcional)<input id="rideClienteTelefone" type="tel" maxlength="24"></label></div><label>Local de saída<input id="rideOrigem" maxlength="180" required></label><label>Local de chegada<input id="rideDestino" maxlength="180" required></label><label>Data da corrida<input id="rideData" type="date" required></label><label>Valor da corrida (R$)<input id="rideValor" inputmode="decimal" maxlength="12" placeholder="Ex.: 85,00" required></label><label>Mensagem do comprovante<textarea id="rideMensagem" maxlength="300" required></textarea></label><button class="tools-action" type="submit">Gerar comprovante</button><p id="toolsRideError" class="tools-error" role="alert"></p></form><div id="toolsRideOutput" hidden><div id="toolsRidePreview" class="tools-preview"></div><button id="toolsSharePdf" type="button" class="tools-action tools-secondary">Compartilhar PDF</button><button id="toolsDownloadPdf" type="button" class="tools-action tools-secondary">Baixar PDF</button><p id="toolsShareStatus" class="tools-note" role="status">No compartilhamento, escolha o WhatsApp. Se não estiver disponível, baixe o PDF e anexe na conversa.</p></div>');
    $('s-config').parentElement.insertAdjacentHTML('beforeend',markup);
    $('s-config').parentElement.insertAdjacentHTML('beforeend',
      screen('clientes','Clientes','<p class="tools-intro">Preencha os dados disponíveis: nome ou razão social, telefone ou CPF/CNPJ. Nenhum campo é obrigatório individualmente. Use somente dados que você tem autorização para guardar.</p><button class="tools-action" id="toolsAddClient" type="button" aria-expanded="false" aria-controls="toolsClientForm">Adicionar cliente</button><form id="toolsClientForm" class="tools-form" hidden><label>Nome ou razão social (opcional)<input id="clientNome" maxlength="100"></label><label>Telefone (opcional)<input id="clientTelefone" type="tel" maxlength="24"></label><label>CPF/CNPJ (opcional)<input id="clientDocumento" maxlength="18"></label><button class="tools-action" type="submit">Salvar cliente</button><button id="toolsCancelClient" class="tools-action tools-secondary" type="button">Cancelar</button></form><p id="toolsClientStatus" class="tools-note" role="status"></p><h3 class="tools-list-title">Clientes salvos</h3><label class="tools-search">Buscar cliente<input id="toolsClientSearch" type="search" maxlength="120" placeholder="Nome, razão social, CPF/CNPJ ou telefone"></label><div id="toolsClients"></div>','corrida')+
      screen('comprovantes','Comprovantes salvos','<p class="tools-intro">Abra um comprovante para baixar o PDF ou compartilhar. O histórico preserva os dados da corrida original.</p><p id="toolsArchiveStatus" class="tools-note" role="status"></p><div class="tools-archive-filters"><h3>Organização</h3><label>Ano<select id="toolsArchiveYear"></select></label><label>Mês<select id="toolsArchiveMonth"></select></label></div><div id="toolsReceipts"></div>','corrida'));
    const viagens=root.TMyViagensUI(api,screen,card);
    $('s-config').parentElement.insertAdjacentHTML('beforeend',
      screen('listas-corridas','Listas de corridas',
        '<form id="rideListNew" class="tools-form"><label>Nome da lista<input id="rideListName" maxlength="100" placeholder="Ex.: Ana · novembro" required></label><button class="tools-action" type="submit">Criar lista</button><button id="rideListCancelEdit" class="tools-action tools-secondary" type="button" hidden>Cancelar edição</button></form>'+
        '<p id="rideListsStatus" class="tools-note" role="status"></p><h3 class="tools-list-title">Listas salvas</h3><div id="rideLists"></div>','corrida')+
      screen('lista-corridas','Lista de corridas',
        '<h3 id="rideListTitle" class="tools-list-title"></h3><form id="rideListEntry" class="tools-form" autocomplete="off">'+
        '<div class="tools-ride-pair"><label>Data da corrida<input id="rideListDate" type="date" required></label><label>Valor da corrida (R$)<input id="rideListValue" required></label></div>'+
        '<div class="tools-ride-pair"><label>Local de saída<input id="rideListOrigin" maxlength="180" required></label><label>Local de chegada<input id="rideListDestination" maxlength="180" required></label></div>'+
        '<div class="tools-ride-times"><label>Horário de saída<input id="rideListDeparture" type="time"></label><label>Horário de chegada<input id="rideListArrival" type="time"></label></div>'+
        '<label>Distância percorrida (km, opcional)<input id="rideListKm" inputmode="numeric" maxlength="7" placeholder="Ex.: 50"></label>'+
        '<button class="tools-action" type="submit">Adicionar corrida</button><button id="rideCancelEdit" class="tools-action tools-secondary" type="button" hidden>Cancelar edição</button></form>'+
        '<p id="rideListStatus" class="tools-note" role="status"></p>'+
        '<div id="rideListEntries" class="tools-preview"></div>'+
        '<div id="rideListPdfActions" hidden><button id="rideListShare" class="tools-action tools-secondary" type="button">Compartilhar PDF</button>'+
        '<button id="rideListDownload" class="tools-action tools-secondary" type="button">Baixar PDF</button></div>','listas-corridas'));
    document.querySelectorAll('.tools-screen [data-back],.tools-screen [data-tool]').forEach(b=>b.addEventListener('click',()=>api.go(b.dataset.back||b.dataset.tool)));
    let editingClient=null;
    function clientForm(visible){$('toolsClientForm').hidden=!visible;$('toolsAddClient').setAttribute('aria-expanded',String(visible));}
    $('toolsAddClient').addEventListener('click',()=>{editingClient=null;$('toolsClientForm').reset();clientForm(true);});
    $('toolsCancelClient').addEventListener('click',()=>{editingClient=null;$('toolsClientForm').reset();clientForm(false);});
    let file=null,receipt=null,lastRoute='',generation=0,busy=false;
    const id=()=>crypto.randomUUID();
    function cleanRide(){generation++;busy=false;invalidate();$('toolsRideForm').reset();$('rideMensagem').value=F.MENSAGEM;$('toolsRideError').textContent='';$('toolsRideForm').querySelector('button[type="submit"]').disabled=false;}
    function invalidate(){file=null;receipt=null;$('toolsRideOutput').hidden=true;$('toolsRidePreview').textContent='';$('toolsShareStatus').textContent='No compartilhamento, escolha o WhatsApp. Se não estiver disponível, baixe o PDF e anexe na conversa.';}
    function reset(){viagens.reset();resetRideLists();editingClient=null;$('toolsClientSearch').value='';$('toolsArchiveYear').replaceChildren();$('toolsArchiveMonth').replaceChildren();clientForm(false);cleanRide();lastRoute='';$('toolsClientForm').reset();$('toolsClients').replaceChildren();$('toolsReceipts').replaceChildren();$('toolsClientStatus').textContent='';$('toolsArchiveStatus').textContent='';$('rideCliente').replaceChildren(new Option('Sem cliente selecionado',''));$('toolsFuelForm').reset();$('toolsFuelResult').hidden=true;$('toolsFuelError').textContent='';$('toolsVehicles').replaceChildren();}
    $('rideMensagem').value=F.MENSAGEM;
    ['toolsEtanol','toolsGasolina','rideValor','rideListValue'].forEach(name=>{const input=$(name);input.maxLength=18;input.placeholder='R$ 0,00';input.inputMode='numeric';input.addEventListener('input',()=>F.mascaraMoeda(input));});
    $('toolsRideForm').autocomplete='off';
    function clientOptions(){const selected=$('rideCliente').value;$('rideCliente').replaceChildren(new Option('Sem cliente selecionado',''));(api.state().clientes||[]).forEach(c=>$('rideCliente').add(new Option([c.nome,c.documento].filter(Boolean).join(' · ')||c.telefone,c.id)));$('rideCliente').value=selected;}
    $('rideCliente').addEventListener('change',()=>{const c=(api.state().clientes||[]).find(c=>c.id===$('rideCliente').value);$('rideClienteNome').value=c?.nome||'';$('rideClienteDocumento').value=c?.documento||'';$('rideClienteTelefone').value=c?.telefone||'';invalidate();});
    const normalized=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    $('toolsClientSearch').addEventListener('input',clients);
    function clientIcon(label,path,handler){const b=action('',handler);b.className='tools-client-icon';b.setAttribute('aria-label',label);b.title=label;b.innerHTML=icon(path);return b;}
    function action(text,callback){const b=document.createElement('button');b.type='button';b.className='tools-action tools-secondary';b.textContent=text;b.addEventListener('click',callback);return b;}
    function listBox(title,detail){const box=document.createElement('div');box.className='tools-vehicle';const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=detail;box.append(h,p);return box;}
    function clients(){
      const list=$('toolsClients');list.replaceChildren();const query=normalized($('toolsClientSearch').value).trim();
      const items=(api.state().clientes||[]).filter(c=>{const text=normalized([c.nome,c.documento,c.telefone].join(' '));return query.split(/\s+/).every(q=>text.includes(q)||(/^[\d().+/-]+$/.test(q)&&/\d/.test(q)&&text.replace(/\D/g,'').includes(q.replace(/\D/g,''))));});
      if(!items.length){list.append(listBox(query?'Nenhum cliente encontrado':'Nenhum cliente cadastrado',query?'Tente outro nome ou documento.':'Toque em Adicionar cliente para cadastrar.'));return;}
      items.forEach(c=>{
        const box=document.createElement('div');box.className='tools-client-row';
        const info=listBox(c.nome||c.documento||c.telefone,[c.nome?c.documento:'',(c.nome||c.documento)?c.telefone:''].filter(Boolean).join(' · '));info.className='tools-client-info';
        const controls=document.createElement('div');controls.className='tools-client-controls';
        controls.append(clientIcon('Editar cliente','M12 20h9M16 3l5 5-12 12-5 1 1-5z',()=>{editingClient=c.id;$('clientNome').value=c.nome||'';$('clientDocumento').value=c.documento||'';$('clientTelefone').value=c.telefone||'';clientForm(true);$('toolsClientForm').scrollIntoView({block:'nearest'});}));
        controls.append(clientIcon('Apagar cliente','M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7',()=>api.confirm('Excluir cliente','Os comprovantes já gerados serão preservados.',async()=>{
          const session=generation;const ok=await api.saveTools('clientes',(api.state().clientes||[]).filter(x=>x.id!==c.id));if(session!==generation)return;
          if(ok){if(editingClient===c.id){editingClient=null;clientForm(false);}clients();clientOptions();}else $('toolsClientStatus').textContent='Não foi possível salvar a exclusão. Tente novamente.';
        })));
        box.append(info,controls);list.append(box);
      });
    }
    $('toolsClientForm').addEventListener('submit',async event=>{
      event.preventDefault();const button=event.submitter||$('toolsClientForm').querySelector('button');if(button.disabled)return;
      const session=generation;button.disabled=true;
      try{const c=F.cliente({nome:$('clientNome').value,telefone:$('clientTelefone').value,documento:$('clientDocumento').value});const items=api.state().clientes||[];
        if(!editingClient&&items.length>=100)throw new Error('Limite de 100 clientes. Exclua um cadastro antigo para continuar.');
        const edit=editingClient;if(edit&&!items.some(x=>x.id===edit))throw new Error('Cliente não encontrado. Abra o cadastro novamente.');
        if(!await api.saveTools('clientes',edit?items.map(x=>x.id===edit?{...x,...c}:x):[...items,{id:id(),...c}]))throw new Error('Não foi possível salvar. Verifique o armazenamento do aparelho.');
        if(session!==generation)return;editingClient=null;$('toolsClientForm').reset();$('toolsClientStatus').textContent='Cliente salvo.';clientForm(false);clients();clientOptions();
      }catch(e){if(session===generation)$('toolsClientStatus').textContent=e.message;}finally{button.disabled=false;}
    });
    function showReceipt(d,generated){receipt=d;file=generated||makePdf(d);$('toolsRidePreview').textContent=F.mensagem(d);$('toolsRideOutput').hidden=false;const screen=$('s-corrida');screen.scrollTo({top:screen.scrollTop+$('toolsRideOutput').getBoundingClientRect().top-screen.getBoundingClientRect().top-78,behavior:'smooth'});}
    const months=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
    $('toolsArchiveYear').addEventListener('change',archive);$('toolsArchiveMonth').addEventListener('change',archive);
    function archive(){
      const list=$('toolsReceipts');list.replaceChildren();const all=(api.state().comprovantes||[]).filter(r=>r.tipo!=='lista-corridas');const year=$('toolsArchiveYear').value,month=$('toolsArchiveMonth').value;
      $('toolsArchiveYear').replaceChildren(new Option('Todos os anos',''));[...new Set(all.map(r=>String(r.data||'').slice(0,4)))].filter(y=>/^\d{4}$/.test(y)).sort().reverse().forEach(y=>$('toolsArchiveYear').add(new Option(y,y)));$('toolsArchiveYear').value=year;
      $('toolsArchiveMonth').replaceChildren(new Option('Todos os meses',''));months.forEach((m,i)=>$('toolsArchiveMonth').add(new Option(m,String(i+1).padStart(2,'0'))));$('toolsArchiveMonth').value=month;
      const items=all.filter(r=>(!$('toolsArchiveYear').value||r.data.slice(0,4)===$('toolsArchiveYear').value)&&(!month||r.data.slice(5,7)===month));
      if(!items.length){list.append(listBox(all.length?'Nenhum comprovante neste período':'Nenhum comprovante salvo',all.length?'Escolha outro ano ou mês.':'Os comprovantes aparecerão aqui depois de gerar uma corrida.'));return;}
      items.slice().sort((a,b)=>b.data.localeCompare(a.data)||(b.criadoEm||0)-(a.criadoEm||0)).forEach(r=>{const box=listBox(F.dataPt(r.data)+' · '+F.moeda(r.valor),(r.cliente?(r.cliente.nome||r.cliente.documento||'')+' · ':'')+r.origem+' → '+r.destino);
        box.append(action('Abrir comprovante',()=>{api.go('corrida');try{showReceipt(r);}catch(e){$('toolsRideError').textContent=e.message;}}));
        box.append(action('Excluir comprovante',()=>api.confirm('Excluir comprovante','O comprovante será removido do histórico. Arquivos já baixados não serão apagados.',async()=>{try{if(await updateReceipts(records=>records.filter(x=>x.id!==r.id)))archive();}catch(e){$('toolsArchiveStatus').textContent=e.message;}})));
        list.append(box);
      });
    }
    let listId=null,editingRide=null,editingList=null,listSession=0,listMutation=false,receiptWrites=Promise.resolve();
    const listTotal=list=>list.corridas.reduce((total,ride)=>total+ride.valor,0);
    const listSummary=list=>list.corridas.length+' '+(list.corridas.length===1?'corrida':'corridas')+' · '+F.moeda(listTotal(list));
    const selectedList=()=>api.state().comprovantes.find(record=>record.id===listId && record.tipo==='lista-corridas');
    function resetRideLists(){
      listSession++;listId=null;listMutation=false;resetListEditor();resetRideEntry();
      for(const id of ['rideListNew','rideListEntry']){$(id).reset();$(id).querySelector('button[type="submit"]').disabled=false;}
      for(const id of ['rideListsStatus','rideListStatus','rideListTitle','rideLists','rideListEntries'])$(id).textContent='';
      $('rideListPdfActions').hidden=true;
    }
    function updateReceipts(change){
      const session=listSession;
      const write=receiptWrites.then(async()=>{
        if(session!==listSession)return false;
        if(!await api.saveTools('comprovantes',change(api.state().comprovantes))){
          if(session!==listSession)return false;
          throw new Error('Não foi possível salvar. Verifique o armazenamento do aparelho.');
        }
        return session===listSession;
      });
      receiptWrites=write.catch(()=>{});
      return write;
    }
    async function saveListChange(change,statusId,onSuccess,button){
      if(listMutation)return;
      const session=listSession;listMutation=true;if(button)button.disabled=true;
      $(statusId).textContent='';
      try{if(await updateReceipts(change))onSuccess();}
      catch(e){if(session===listSession)$(statusId).textContent=e.message;}
      finally{if(session===listSession){listMutation=false;if(button)button.disabled=false;}}
    }
    function renderRideLists(){
      const container=$('rideLists');container.replaceChildren();
      const lists=api.state().comprovantes.filter(record=>record.tipo==='lista-corridas');
      if(!lists.length)container.append(listBox('Nenhuma lista salva','Crie uma lista para começar a registrar as corridas.'));
      lists.slice().reverse().forEach(list=>{
        const box=listBox(list.nome,listSummary(list));box.classList.add('tools-saved-ride-list');
        const controls=document.createElement('div');controls.className='tools-ride-list-controls';
        const edit=action('Editar',()=>{
          if(listMutation)return;
          editingList=list.id;$('rideListName').value=list.nome;
          $('rideListNew').querySelector('button[type="submit"]').textContent='Salvar alterações';
          $('rideListCancelEdit').hidden=false;$('rideListsStatus').textContent='';
          $('rideListNew').scrollIntoView({block:'start'});$('rideListName').focus({preventScroll:true});
        });
        edit.className='tools-action tools-secondary tools-ride-list-edit';edit.setAttribute('aria-label','Editar lista '+list.nome);
        controls.append(clientIcon('Excluir lista','M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7',()=>
          api.confirm('Excluir lista','A lista e todas as corridas dela serão apagadas.',()=>
            saveListChange(records=>records.filter(record=>record.id!==list.id),'rideListsStatus',()=>{
              if(editingList===list.id)resetListEditor();renderRideLists();
            }))));
        const heading=document.createElement('div');heading.className='tools-saved-list-heading';
        heading.append(box.querySelector('h3'),controls);box.prepend(heading);
        const actions=document.createElement('div');actions.className='tools-ride-list-actions';
        actions.append(action('Abrir lista',()=>{
          listId=list.id;resetRideEntry();$('rideListStatus').textContent='';
          api.go('lista-corridas');
        }),edit);
        box.append(actions);
        container.append(box);
      });
    }
    function renderRideList(){
      const list=selectedList();
      $('rideListEntry').hidden=!list;$('rideListTitle').textContent=list?.nome||'Lista indisponível';
      $('rideListPdfActions').hidden=!list?.corridas.length;
      const container=$('rideListEntries');container.replaceChildren();
      if(!list?.corridas.length){container.textContent='Nenhuma corrida registrada.';return;}
      list.corridas.forEach(ride=>{
        const row=document.createElement('div');row.className='tools-ride-list-row';
        const detail=document.createElement('div');
        detail.textContent=F.dataPt(ride.data)+' · '+F.moeda(ride.valor)+'\n'+ride.origem+' → '+ride.destino+(rideExtras(ride)?'\n'+rideExtras(ride):'');
        const controls=document.createElement('div');controls.className='tools-ride-entry-controls';
        controls.append(clientIcon('Editar corrida de '+F.dataPt(ride.data)+' de '+ride.origem+' para '+ride.destino,'M12 20h9M16 3l5 5-12 12-5 1 1-5z',()=>{
          if(listMutation)return;
          editingRide={listId:list.id,id:ride.id};
          $('rideListOrigin').value=ride.origem;$('rideListDestination').value=ride.destino;
          $('rideListDate').value=ride.data;$('rideListValue').value=F.moeda(ride.valor);
          $('rideListKm').value=Number.isInteger(ride.km)?ride.km.toLocaleString('pt-BR'):'';
          $('rideListDeparture').value=ride.horarioSaida||'';$('rideListArrival').value=ride.horarioChegada||'';
          $('rideListEntry').querySelector('button[type="submit"]').textContent='Salvar correção';
          $('rideCancelEdit').hidden=false;$('rideListStatus').textContent='Editando a corrida selecionada.';
          $('rideListEntry').scrollIntoView({block:'start'});
        }),clientIcon('Excluir corrida de '+F.dataPt(ride.data)+' de '+ride.origem+' para '+ride.destino,'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7',()=>
          api.confirm('Excluir corrida','O valor será retirado do total da lista.',()=>
            saveListChange(records=>changeListEntries(records,list.id,rides=>rides.filter(item=>item.id!==ride.id)),
              'rideListStatus',()=>{if(editingRide?.id===ride.id)resetRideEntry();renderRideList();}))));
        row.append(detail,controls);container.append(row);
      });
      const total=document.createElement('strong');total.textContent='Total · '+listSummary(list);container.append(total);
    }
    function changeListEntries(records,listKey,change){
      if(!records.some(record=>record.id===listKey && record.tipo==='lista-corridas'))throw new Error('A lista não está mais disponível.');
      return records.map(record=>{
        if(record.id!==listKey)return record;
        const updated={...record,corridas:change(record.corridas)};
        return {...updated,valor:listTotal(updated),data:updated.corridas.at(-1)?.data||record.data};
      });
    }
    function appendReceipt(records,record){
      if(records.length>=200)throw new Error('Limite de 200 comprovantes e listas. Baixe e exclua registros antigos para continuar.');
      return [...records,record];
    }
    function resetRideEntry(){
      editingRide=null;$('rideListEntry').reset();
      $('rideListEntry').querySelector('button[type="submit"]').textContent='Adicionar corrida';
      $('rideCancelEdit').hidden=true;
    }
    $('rideCancelEdit').addEventListener('click',()=>{if(!listMutation){resetRideEntry();$('rideListStatus').textContent='';}});
    function resetListEditor(){
      editingList=null;$('rideListNew').reset();
      $('rideListNew').querySelector('button[type="submit"]').textContent='Criar lista';
      $('rideListCancelEdit').hidden=true;
    }
    $('rideListCancelEdit').addEventListener('click',()=>{if(!listMutation)resetListEditor();});
    $('rideListKm').addEventListener('input',()=>{
      const digits=$('rideListKm').value.replace(/\D/g,'').slice(0,6);
      $('rideListKm').value=digits?Number(digits).toLocaleString('pt-BR'):'';
    });
    function rideExtras(ride){
      const times=[ride.horarioSaida?'Saída: '+ride.horarioSaida:'',ride.horarioChegada?'Chegada: '+ride.horarioChegada:''].filter(Boolean).join(' · ');
      return [times,Number.isInteger(ride.km)?ride.km.toLocaleString('pt-BR')+' km percorridos':''].filter(Boolean).join('\n');
    }
    $('rideListNew').addEventListener('submit',event=>{
      event.preventDefault();
      const nome=$('rideListName').value.trim();
      if(!nome){$('rideListsStatus').textContent='Informe um nome para a lista.';return;}
      if(editingList){
        const key=editingList;
        saveListChange(records=>{
          if(!records.some(record=>record.id===key&&record.tipo==='lista-corridas'))throw new Error('A lista não está mais disponível.');
          return records.map(record=>record.id===key?{...record,nome,destino:nome}:record);
        },'rideListsStatus',()=>{resetListEditor();renderRideLists();$('rideListsStatus').textContent='Lista atualizada.';},$('rideListNew').querySelector('button[type="submit"]'));
        return;
      }
      const created=new Date();
      const data=created.getFullYear()+'-'+String(created.getMonth()+1).padStart(2,'0')+'-'+String(created.getDate()).padStart(2,'0');
      // Keep receipt fields readable by app versions predating ride lists.
      const list={id:id(),tipo:'lista-corridas',nome,corridas:[],data,criadoEm:created.getTime(),
        origem:'Lista de corridas',destino:nome,valor:0,mensagem:'Abra a lista na versão atualizada do TMy Car para ver todas as corridas.'};
      saveListChange(records=>appendReceipt(records,list),'rideListsStatus',()=>{
        $('rideListNew').reset();
        if(lastRoute!=='listas-corridas')return;
        listId=list.id;resetRideEntry();$('rideListStatus').textContent='';api.go('lista-corridas');
      },$('rideListNew').querySelector('button[type="submit"]'));
    });
    $('rideListEntry').addEventListener('submit',event=>{
      event.preventDefault();
      try{
        const {data,origem,destino,valor}=F.corrida({
          origem:$('rideListOrigin').value,destino:$('rideListDestination').value,
          data:$('rideListDate').value,valor:$('rideListValue').value,mensagem:F.MENSAGEM
        });
        const rawKm=$('rideListKm').value.trim(),horarioSaida=$('rideListDeparture').value,horarioChegada=$('rideListArrival').value;
        if(rawKm&&!/^\d{1,3}(?:\.\d{3})?$/.test(rawKm))throw new Error('Informe um KM válido, com até 6 dígitos.');
        for(const time of [horarioSaida,horarioChegada])if(time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))throw new Error('Informe um horário válido.');
        const currentId=listId,edit=editingRide;
        if(edit&&edit.listId!==currentId)throw new Error('Abra novamente a corrida para editar.');
        const ride={id:edit?edit.id:id(),data,origem,destino,valor};
        if(rawKm)ride.km=Number(rawKm.replace(/\./g,''));
        if(horarioSaida)ride.horarioSaida=horarioSaida;
        if(horarioChegada)ride.horarioChegada=horarioChegada;
        saveListChange(records=>changeListEntries(records,currentId,rides=>{
          if(!edit)return [...rides,ride];
          if(!rides.some(item=>item.id===edit.id))throw new Error('A corrida não está mais disponível.');
          return rides.map(item=>{
            if(item.id!==edit.id)return item;
            const updated={...item,...ride};
            for(const field of ['km','horarioSaida','horarioChegada'])if(!(field in ride))delete updated[field];
            return updated;
          });
        }),'rideListStatus',()=>{
          if(lastRoute!=='lista-corridas'||listId!==currentId)return;
          resetRideEntry();renderRideList();$('rideListStatus').textContent=edit?'Corrida corrigida.':'Corrida adicionada.';
        },$('rideListEntry').querySelector('button[type="submit"]'));
      }catch(e){$('rideListStatus').textContent=e.message;}
    });
    $('toolsFuelForm').addEventListener('submit',event=>{
      event.preventDefault();$('toolsFuelError').textContent='';$('toolsFuelResult').hidden=true;
      try{const r=F.comparar($('toolsEtanol').value,$('toolsGasolina').value);
        $('toolsFuelResult').textContent='Pela regra dos 70%, '+(r.melhor==='etanol'?'o etanol é mais vantajoso.':'a gasolina é mais vantajosa.')+'\n'+F.moeda(r.etanol)+' ÷ '+F.moeda(r.gasolina)+' = '+r.proporcao.toLocaleString('pt-BR',{maximumFractionDigits:4})+' ('+(r.proporcao*100).toLocaleString('pt-BR',{maximumFractionDigits:2})+'%).';
        $('toolsFuelResult').hidden=false;
      }catch(e){$('toolsFuelError').textContent=e.message;}
    });
    $('toolsFuelForm').addEventListener('input',()=>{$('toolsFuelResult').hidden=true;$('toolsFuelError').textContent='';});
    $('toolsRideForm').addEventListener('input',()=>{invalidate();$('toolsRideError').textContent='';});
    function makePdf(d){
      // Measure before drawing: receipt length follows the content, without clipping.
      const canvas=document.createElement('canvas');canvas.width=800;
      let c=canvas.getContext('2d'),y=68,rows=[];
      const pages=[];
      function text(value,size=30,bold=false){
        const font=(bold?'bold ':'')+size+'px Arial';c.font=font;let line='';
        const flush=()=>{if(line){rows.push({text:line.trimEnd(),font,y});y+=size*1.4;line='';}};
        for(const word of String(value).split(/\s+/)){
          if(c.measureText(line?line+' '+word:word).width<=688){line=line?line+' '+word:word;continue;}
          flush();for(const letter of Array.from(word)){if(c.measureText(line+letter).width>688)flush();line+=letter;}
        }
        flush();
      }
      const rule=()=>{y+=16;rows.push({line:true,y});y+=38;};
      function field(label,value){text(label.toUpperCase(),24,true);text(value,30);y+=14;}
      function finishPage(){
        canvas.height=Math.ceil(y+52);c=canvas.getContext('2d');
        c.fillStyle='#fff';c.fillRect(0,0,canvas.width,canvas.height);
        c.fillStyle='#18212b';c.strokeStyle='#76808a';c.lineWidth=2;c.textAlign='center';c.textBaseline='top';
        for(const row of rows){
          if(row.line){c.setLineDash([8,8]);c.beginPath();c.moveTo(56,row.y);c.lineTo(744,row.y);c.stroke();}
          else{c.font=row.font;c.fillText(row.text,400,row.y);}
        }
        const raw=atob(canvas.toDataURL('image/jpeg',0.94).split(',')[1]);
        const paperWidth=226.77; // 80 mm, with proportional height.
        pages.push({jpeg:Uint8Array.from(raw,ch=>ch.charCodeAt(0)),width:canvas.width,height:canvas.height,
          paper:{width:paperWidth,height:paperWidth*canvas.height/canvas.width}});
        rows=[];y=68;
      }
      if(d.tipo==='lista-corridas'){
        function listHeader(){
          text('TMy Car',48,true);text('LISTA DE CORRIDAS',30,true);text(d.nome,28);rule();
        }
        listHeader();
        d.corridas.forEach((ride,i)=>{
          if(y>1900){finishPage();listHeader();}
          text((i+1)+'.  '+F.dataPt(ride.data)+'  ·  '+F.moeda(ride.valor),32,true);
          text(ride.origem+' → '+ride.destino);for(const line of rideExtras(ride).split('\n'))if(line)text(line,26);rule();
        });
        text('TOTAL · '+listSummary(d),32,true);rule();
        text('Não é nota fiscal nem confirmação de pagamento.',24);
        finishPage();
        return new File([F.pdfJpegPages(pages)],'lista-corridas.pdf',{type:'application/pdf'});
      }
      text('TMy Car',48,true);text('COMPROVANTE DE CORRIDA',30,true);text('Transporte particular',26);rule();
      if(d.nome)field('Prestador',d.nome);if(d.cpf)field('CPF informado',d.cpf);if(d.cnpj)field('CNPJ informado',d.cnpj);
      if(d.cliente){if(d.cliente.nome)field('Cliente',d.cliente.nome);if(d.cliente.documento)field('CPF/CNPJ do cliente',d.cliente.documento);if(d.cliente.telefone)field('Telefone do cliente',d.cliente.telefone);}
      field('Saída',d.origem);field('Chegada',d.destino);field('Data',F.dataPt(d.data));
      rule();text('VALOR INFORMADO',26,true);text(F.moeda(d.valor),52,true);rule();
      text(d.mensagem,28);rule();text('Comprovante simples',24,true);
      text('Não é nota fiscal nem confirmação de pagamento.',24);
      finishPage();
      return new File([F.pdfJpegPages(pages)],'corrida-'+d.data+'.pdf',{type:'application/pdf'});
    }
    $('toolsRideForm').addEventListener('submit',async event=>{
      event.preventDefault();if(busy)return;invalidate();$('toolsRideError').textContent='';
      const session=generation,button=$('toolsRideForm').querySelector('button[type="submit"]');busy=true;button.disabled=true;
      try{
        const d=F.corrida({origem:$('rideOrigem').value,destino:$('rideDestino').value,data:$('rideData').value,valor:$('rideValor').value,mensagem:$('rideMensagem').value,cliente:($('rideClienteNome').value.trim()||$('rideClienteDocumento').value.trim()||$('rideClienteTelefone').value.trim())?{telefone:$('rideClienteTelefone').value,nome:$('rideClienteNome').value,documento:$('rideClienteDocumento').value}:undefined});
        const generated=makePdf(d); // Reuse the validated PDF after saving.
        if(!await updateReceipts(records=>appendReceipt(records,{id:id(),criadoEm:Date.now(),...d})))return;
        if(session!==generation)return;
        $('toolsRideForm').reset();$('rideMensagem').value=F.MENSAGEM;showReceipt(d,generated);
        $('toolsRideError').textContent='Comprovante salvo. Os campos foram limpos para a próxima corrida.';
        // Only after validation, PDF creation and local persistence; re-opening
        // or sharing an existing receipt never triggers this event.
        if(api.receiptSaved){try{api.receiptSaved();}catch(_){}}
      }catch(e){if(session===generation){invalidate();$('toolsRideError').textContent=e.message||'Não foi possível gerar o PDF.';}}
      finally{if(session===generation){busy=false;button.disabled=false;}}
    });
    async function sharePdf(pdf,title,report){
      try{
        if(!navigator.share||!navigator.canShare||!navigator.canShare({files:[pdf]})){
          report('Toque em Baixar PDF e anexe o arquivo no WhatsApp.');return;
        }
        await navigator.share({files:[pdf],title});
        report('Compartilhamento concluído.');
      }catch(e){report(e.name==='AbortError'?'Compartilhamento cancelado.':'Não foi possível compartilhar. Baixe o PDF e anexe na conversa.');}
    }
    function downloadPdf(pdf){
      const url=URL.createObjectURL(pdf),a=document.createElement('a');
      a.href=url;a.download=pdf.name;document.body.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),60000);
    }
    $('toolsSharePdf').addEventListener('click',()=>{
      const sent=file;
      if(sent)sharePdf(sent,'Comprovante de corrida',message=>{if(file===sent)$('toolsShareStatus').textContent=message;});
    });
    $('toolsDownloadPdf').addEventListener('click',()=>{if(file)downloadPdf(file);});
    function exportList(share){
      const list=selectedList();
      if(listMutation||!list?.corridas.length)return;
      const session=listSession;
      const report=message=>{
        if(session===listSession&&lastRoute==='lista-corridas'&&listId===list.id)$('rideListStatus').textContent=message;
      };
      try{
        const pdf=makePdf(list);
        if(share)sharePdf(pdf,'Lista de corridas',report);
        else downloadPdf(pdf);
      }catch(_){report('Não foi possível gerar o PDF. Tente novamente.');}
    }
    $('rideListShare').addEventListener('click',()=>exportList(true));
    $('rideListDownload').addEventListener('click',()=>exportList(false));
    $('toolsSubscribe').addEventListener('click',()=>api.go('planos'));
    $('toolsChooseVehicle').addEventListener('click',api.chooseVehicle);
    function vehicles(){
      const state=api.state(),list=$('toolsVehicles');list.replaceChildren();
      const pending=state.pending,choice=!pending&&state.plano==='free'&&state.veiculos.filter(v=>!v.inativo).length>1;
      $('toolsVehicleSummary').textContent=pending?'Confirmando seu plano…':choice?'Seu plano grátis permite 1 veículo. Escolha qual ficará ativo; os outros serão preservados.':state.plano==='free'?'Plano grátis: 1 veículo ativo.':'Premium: até 3 veículos ativos.';
      $('toolsChooseVehicle').hidden=!choice;
      $('toolsSubscribe').hidden=pending||state.plano!=='free'||!state.veiculos.some(v=>v.inativo);
      if(!state.veiculos.length){const p=document.createElement('p');p.className='tools-note';p.textContent='Nenhum veículo cadastrado. Adicione seu primeiro veículo na Garagem.';list.append(p);return;}
      state.veiculos.forEach((v,i)=>{
        const box=document.createElement('div');box.className='tools-vehicle';
        const heading=document.createElement('div');heading.className='tools-vehicle-heading';box.append(heading);
        const h=document.createElement('h3');h.textContent=[v.marca,v.modelo,v.ano].filter(Boolean).join(' ');heading.append(h);
        const badge=document.createElement('span');badge.className='tools-badge'+(pending||choice?' tools-pending':v.inativo?' tools-offline':'');badge.textContent=pending?'Confirmando':choice?'Escolha pendente':v.inativo?'Offline':'Ativo';heading.append(badge);
        if(v.placa){const p=document.createElement('p');p.textContent='Placa: '+v.placa;box.append(p);}
        if(v.inativo){const p=document.createElement('p');p.textContent='Seu veículo e histórico estão preservados. Assine o Premium para voltar a utilizá-lo.';box.append(p);}
        else if(!pending&&!choice){const b=document.createElement('button');b.type='button';b.className='tools-action tools-secondary';b.textContent='Abrir veículo';b.addEventListener('click',()=>api.openVehicle(i));box.append(b);}
        list.append(box);
      });
    }
    return {reset,render(t){if(t!==lastRoute&&lastRoute==='lista-corridas')resetRideEntry();viagens.render(t);if(t==='veiculos')vehicles();if(t!==lastRoute){if(t==='corrida'||lastRoute==='corrida')cleanRide();if(t==='clientes'){editingClient=null;clientForm(false);$('toolsClientForm').reset();$('toolsClientStatus').textContent='';}}if(t==='corrida')clientOptions();if(t==='clientes')clients();if(t==='comprovantes')archive();if(t==='listas-corridas')renderRideLists();if(t==='lista-corridas')renderRideList();lastRoute=t;}};
  };
})(window);
