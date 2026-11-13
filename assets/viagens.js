(function(root){
 'use strict';
 root.TMyViagensUI=function(api,screen,card){
  const $=id=>document.getElementById(id),esc=root.TMyFerramentas.esc|| (v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
  const itens=['Nível de óleo','Nível de água do reservatório (arrefecimento)','Calibragem dos pneus e do estepe','Água do limpador','Combustível','Documentos'];
  const electricItems=['Calibragem dos pneus','Carga da bateria','Líquido do limpador de para-brisa','Documentos'];
  const itemsFor=type=>type==='eletrico'?electricItems:itens;
  const typeOf=trip=>trip?.tipo==='eletrico'?'eletrico':'combustao';
  const aviso='<div class="trip-note"><p>Se você tiver seguro, não esqueça de salvar o número da assistência.</p><strong>Boa viagem!</strong><p>Lembre-se do cinto de segurança.</p></div>';
  $('s-config').parentElement.insertAdjacentHTML('beforeend',
   screen('viagens','Checklist de viagem','<div class="trip-toolbar"><button type="button" class="tools-action" id="tripAdd">Adicionar checklist</button><select id="tripYear" aria-label="Filtrar checklists por ano"><option value="">Todos</option></select></div><div id="tripList"></div>')+
   screen('viagem','Checklist de viagem','<form id="tripForm" class="tools-form"><label>Nome da viagem<input id="tripName" maxlength="100" placeholder="Ex.: Viagem para Salvador" required></label><label>Data<input id="tripDate" type="date" required></label><label>Km inicial (opcional)<input id="tripKm" inputmode="numeric" maxlength="7" placeholder="Ex.: 50.000"></label><label>Tipo de veículo<select id="tripType"><option value="combustao">Combustão</option><option value="eletrico">Elétrico</option></select></label><div class="trip-checks" id="tripChecks"></div>'+aviso+'<p id="tripError" class="tools-error" role="alert"></p><button type="submit" class="tools-action">Salvar checklist</button><button type="button" class="tools-action tools-secondary" data-back="viagens">Cancelar</button></form>','viagens'));
  let editing=null,version=0,year='';
  function reset(){year='';version++;editing=null;$('tripForm').reset();$('tripError').textContent='';$('tripList').replaceChildren();$('tripForm').querySelector('[type=submit]').disabled=false;}
  function renderChecks(values=[]){$('tripChecks').innerHTML=itemsFor($('tripType').value).map((label,i)=>'<label class="trip-check"><input type="checkbox" id="tripItem'+i+'" '+(values[i]===true?'checked':'')+'><span>'+label+'</span></label>').join('');}
  $('tripType').onchange=()=>renderChecks();
  function open(id){const trip=(api.state().viagens||[]).find(x=>x.id===id);reset();editing=trip?.id||null;api.go('viagem');$('tripName').value=trip?.nome||'';$('tripDate').value=trip?.data||new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);$('tripKm').value=trip?.km==null?'':trip.km.toLocaleString('pt-BR');$('tripType').value=typeOf(trip);renderChecks(trip?.itens);}
  const complete=trip=>trip.itens?.length===itemsFor(typeOf(trip)).length&&trip.itens.every(x=>x===true);
  const tick='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';
  function render(t){
   if(t!=='viagens')return;
   const list=api.state().viagens||[],years=[...new Set(list.map(x=>String(x.data).slice(0,4)))].sort().reverse();
   if(year&&!years.includes(year))year='';
   $('tripYear').innerHTML='<option value="">Todos</option>'+years.map(y=>'<option value="'+esc(y)+'">'+esc(y)+'</option>').join('');$('tripYear').value=year;
   const visible=list.filter(x=>!year||String(x.data).startsWith(year+'-'));
   $('tripList').innerHTML=visible.length?visible.map(trip=>{
    const done=trip.finalizado===true&&complete(trip);
    return '<div class="trip-saved"><div class="trip-card-body"><button type="button" class="tools-card" data-trip="'+esc(trip.id)+'"><span><strong>'+esc(trip.nome)+'</strong><small>'+esc(String(trip.data).split('-').reverse().join('/'))+(trip.km==null?'':' · '+Number(trip.km).toLocaleString('pt-BR')+' km')+'</small><small class="trip-progress">'+(done?'Finalizado':(trip.itens||[]).filter(x=>x===true).length+'/'+itemsFor(typeOf(trip)).length+' itens conferidos')+'</small></span></button><button type="button" class="trip-delete" data-trip-delete="'+esc(trip.id)+'" aria-label="Excluir '+esc(trip.nome)+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/></svg></button></div><button type="button" class="trip-finish'+(done?' is-done':'')+'" data-trip-finish="'+esc(trip.id)+'" aria-label="'+(done?'Checklist finalizado': 'Finalizar checklist')+'" '+(done?'disabled':'')+'>'+tick+'<span>'+(done?'Pronto':'Finalizar')+'</span></button></div>';
   }).join(''):'<p class="tools-note">'+(list.length?'Nenhum checklist neste ano.':'Nenhum checklist salvo. Adicione sua próxima viagem.')+'</p>';
   $('tripList').querySelectorAll('[data-trip]').forEach(b=>b.onclick=()=>open(b.dataset.trip));
   $('tripList').querySelectorAll('[data-trip-delete]').forEach(b=>b.onclick=()=>{const generation=version;api.confirm('Excluir checklist','Deseja excluir este checklist de viagem?',async()=>{if(generation!==version)return;try{if(!await api.saveTools('viagens',(api.state().viagens||[]).filter(x=>x.id!==b.dataset.tripDelete)))throw Error('Não foi possível salvar. Tente novamente.');if(generation===version)render('viagens');}catch(e){if(generation===version)api.notify(e.message);}})});
   $('tripList').querySelectorAll('[data-trip-finish]').forEach(b=>b.onclick=()=>{
    const id=b.dataset.tripFinish,trip=(api.state().viagens||[]).find(x=>x.id===id),generation=version;
    if(!trip||!complete(trip)){api.notify('Confira e marque todos os itens antes de finalizar.');return;}
    api.confirm('Finalizar checklist','Todos os itens foram conferidos? Confirme para finalizar o checklist.',async()=>{
     if(generation!==version||b.disabled)return;b.disabled=true;
     try{const current=api.state().viagens||[],target=current.find(x=>x.id===id);if(!target||!complete(target))return;
      if(!await api.saveTools('viagens',current.map(x=>x.id===id?{...x,finalizado:true}:x)))throw Error('Não foi possível salvar. Tente novamente.');
      if(generation===version)render('viagens');
     }catch(e){if(generation===version)api.notify(e.message);}finally{if(generation===version&&b.isConnected)b.disabled=false;}
    },'Finalizar');
   });
  }
  $('tripYear').onchange=()=>{year=$('tripYear').value;render('viagens');};
  $('tripAdd').onclick=()=>open(null);
  $('tripKm').oninput=()=>{const d=$('tripKm').value.replace(/\D/g,'').slice(0,6);$('tripKm').value=d?Number(d).toLocaleString('pt-BR'):'';};
  $('tripForm').onsubmit=async event=>{event.preventDefault();const button=$('tripForm').querySelector('[type=submit]');if(button.disabled)return;const generation=version;button.disabled=true;$('tripError').textContent='';try{
   const nome=$('tripName').value.trim(),data=$('tripDate').value,raw=$('tripKm').value.replace(/\D/g,'');
   if(!nome)throw Error('Informe o nome da viagem.');if(!root.TMyGastos.dataValida(data))throw Error('Informe uma data válida.');
   const list=api.state().viagens||[];if(!editing&&list.length>=100)throw Error('Limite de 100 checklists. Exclua um antigo para continuar.');if(editing&&!list.some(x=>x.id===editing))throw Error('Checklist não encontrado. Abra novamente.');
   const trip={id:editing||crypto.randomUUID(),nome,data,km:raw?Number(raw):null,tipo:$('tripType').value,itens:itemsFor($('tripType').value).map((_,i)=>$('tripItem'+i).checked)};
   const previous=list.find(x=>x.id===editing);
   trip.finalizado=previous?.finalizado===true&&typeOf(previous)===trip.tipo&&complete(trip);
   const next=editing?list.map(x=>x.id===editing?trip:x):[trip,...list];if(!await api.saveTools('viagens',next))throw Error('Não foi possível salvar. Tente novamente.');if(generation!==version)return;api.go('viagens');
  }catch(e){if(generation===version)$('tripError').textContent=e.message;}finally{if(generation===version)button.disabled=false;}};
  return {reset,render};
 };
})(window);
