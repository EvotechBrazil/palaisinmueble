export function montarPagina(data, stops, { initial, planView }) {
  const $ = id => document.getElementById(id);
  let selected = 0;
  const pins = [], list = [];
  let kitchenPhoto=false;
  function pick(i) {
   selected = i;
   const finished=Boolean(data.kitchen) && i===1 && kitchenPhoto;
   $('still').src=finished?data.kitchen:data[stops[i][0]];
   $('compare').hidden=!data.kitchen || i!==1;$('compare').textContent=finished?'Comparar com o modelo':'Ver referência original';
   $('viewlabel').textContent=finished?'Referência de acabamento':'Perspectiva do modelo';
   $('still').alt='Perspectiva do ambiente '+stops[i][1];
   $('place').textContent=stops[i][1]; $('caption').textContent=stops[i][2];
   $('counter').textContent=String(i+1).padStart(2,'0')+' / '+String(stops.length).padStart(2,'0');
   pins.forEach((p,j)=>p.setAttribute('aria-pressed',String(i===j)));
   list.forEach((p,j)=>p.setAttribute('aria-pressed',String(i===j)));
   $('back').disabled=i===0; $('next').disabled=i===stops.length-1;
  }
  stops.forEach(([key,title,copy,x,y],i)=>{
   const pin=document.createElement('button');pin.className='pin';
   pin.style.left=x+'%';pin.style.top=y+'%';
   pin.textContent=i+1;pin.setAttribute('aria-label',title);pin.onclick=()=>{
     pick(i);
     if (matchMedia('(max-width: 760px)').matches) $('perspectivas').scrollIntoView({block:'start'});
   };
   $('plan').append(pin);pins.push(pin);
   const row=document.createElement('button');row.textContent=title;row.onclick=()=>pick(i);
   $('locations').append(row);list.push(row);
  });
  function setView(view){
   const map=view==='map', cut=view==='cut';
   $('planimg').src=map?data.planta:cut?data.corte:data.concept;
   $('planimg').alt=map?'Planta mobiliada com pontos de visita':cut?'Vista em corte do modelo navegável':'Estudo ilustrativo de luz, mobiliário e materiais';
   pins.forEach(p=>p.hidden=!map);
   for(const key of ['concept','cut','map'])$(key).setAttribute('aria-pressed',String(key===view));
   $('planlabel').textContent=map?'Planta mobiliada':cut?'Corte do modelo 3D':'Acabamento proposto';
   if(data.exterior && (map || cut)) {
    $('planlabel').textContent=map?'Elevação da fachada':'Perspectiva do modelo';
    $('planimg').alt=map?'Elevação frontal com os quatro pontos da visita':'Perspectiva externa do modelo da torre';
   }
   $('planhelp').textContent=map?'Selecione um ponto da visita.':cut?'Geometria da visita interativa.':'Perspectiva ilustrativa.';
  }
  for(const key of ['concept','cut','map'])$(key).onclick=()=>setView(key);
  $('compare').onclick=()=>{kitchenPhoto=!kitchenPhoto;pick(selected);};setView(planView);
  $('back').onclick=()=>pick(selected-1);$('next').onclick=()=>pick(selected+1);pick(initial);


  const dialog = $('walk');
  let preparar;
  $('exit').onclick = () => dialog.close();
  let opener;
  dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
  async function openWalk(event) {
    opener = event.currentTarget;
    const stage = $('stage');
    stage.style.backgroundImage = 'url(' + JSON.stringify(data[stops[selected][0]]) + ')';
    dialog.showModal();
    $('current').textContent = stops[selected][1];
    if (!preparar) {
      $('loading').hidden = false;
      $('loading').textContent = 'Abrindo a visita…';
    }
    try {
      preparar ??= import('./caminhada.js').then(mod => mod.prepararVisita(data, stops, pick));
      const abrir = await preparar;
      if (dialog.open) await abrir(selected);
    } catch {
      preparar = null;
      $('loading').hidden = false;
      $('loading').textContent = 'O 3D ficou indisponível. Feche o percurso para visitar os ambientes pelas imagens.';
    }
  }
  $('go').onclick = openWalk;
  $('go-compact').onclick = openWalk;
}
