import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';

const $ = id => document.getElementById(id);

export function prepararVisita(data, stops, pick) {
  // Posição e alvo em coordenadas do Blender. Os pontos intermediários guardam as passagens livres.
  const nodes=data.nodes ?? [
   [0,[8,-.40,1.58],[8.5,5.3,1.28]],
   [.45,[8,1.45,1.58],[10.5,2.4,1.2]],
   [1,[8.56,3.18,1.57],[12.1,1.64,1.18]],
   [2,[7.30,3.31,1.59],[10.38,5.55,1.24]],
   [2.30,[6.52,4.65,1.58],[5.72,7.74,1.39]],
   [2.55,[5.65,7.59,1.58],[4.45,7.87,1.37]],
   [2.76,[4.85,7.85,1.57],[3.15,8.49,1.17]],
   [3,[4.13,7.62,1.56],[2.65,8.77,.99]],
   [3.28,[4.81,7.86,1.57],[6.57,7.63,1.31]],
   [3.58,[5.86,7.67,1.58],[9.49,7.84,1.21]],
   [4,[7.28,6.78,1.58],[11.32,8.24,1.20]],
   [4.40,[8.20,8.56,1.58],[9.55,10.21,1.28]],
   [4.77,[8.57,10.11,1.57],[10.77,11.07,1.18]],
   [5,[8.57,10.75,1.56],[11.66,10.62,1],]
  ];
  const vec=([x,y,z])=>new THREE.Vector3(x,z,-y);
  const up=new THREE.Vector3(0,1,0);
  const frames=nodes.map(([at,pos,to])=>{
   const p=vec(pos);
   return {at,p,focus:vec(to),q:new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(p,vec(to),up))};
  });
  const last=stops.length-1;
  const lenses=data.lenses ?? [20,23,24,18,22,20];
  const direction=new THREE.Euler(0,0,0,'YXZ');
  const focus=new THREE.Vector3(), offset=new THREE.Vector3(), orbit=new THREE.Spherical();
  let yaw=0, pitch=0;
  let renderer,scene,camera,loaded=false,working,raf=0,value=0,target=0;
  const dialog=$('walk'), stage=$('stage'),slider=$('progress');
  slider.max=String(last);
  stage.tabIndex=0;
  let doorPanels = [];
  function place() {
   let k=1;while(k<frames.length-1 && frames[k].at<value)k++;
   const a=frames[k-1], b=frames[k], t=THREE.MathUtils.clamp((value-a.at)/(b.at-a.at),0,1);
   camera.position.lerpVectors(a.p,b.p,t);
   if (data.exterior) {
     focus.lerpVectors(a.focus,b.focus,t);
     orbit.setFromVector3(offset.subVectors(camera.position,focus));
     orbit.theta-=yaw;
     orbit.phi=THREE.MathUtils.clamp(orbit.phi-pitch,.08,Math.acos(THREE.MathUtils.clamp((.8-focus.y)/orbit.radius,-1,1)));
     camera.position.copy(focus).add(offset.setFromSpherical(orbit));
     camera.lookAt(focus);
   } else {
     camera.quaternion.slerpQuaternions(a.q,b.q,t*t*(3-2*t));
     direction.setFromQuaternion(camera.quaternion,'YXZ');
     direction.y+=yaw;
     direction.x=THREE.MathUtils.clamp(direction.x+pitch,-Math.PI/2+.004,Math.PI/2-.004);
     camera.quaternion.setFromEuler(direction);
   }
   // Conservar a distância focal do enquadramento do Blender em cada parada.
   const room=Math.min(last-1,Math.floor(value));
   const lens=THREE.MathUtils.lerp(lenses[room],lenses[room+1],value-room);
   camera.fov=THREE.MathUtils.radToDeg(2*Math.atan(18/(lens*(data.exterior ? Math.min(1.4,Math.max(1,camera.aspect)) : Math.max(1,camera.aspect)))));
   camera.updateProjectionMatrix();
   if (doorPanels.length) {
     const [x,z]=data.door;
     const distance=Math.hypot(camera.position.x-x,camera.position.z-z);
     const opening=1-THREE.MathUtils.smoothstep(distance,.95,3.25);
     for (const {panel,base,offset} of doorPanels) panel.position.x=base+offset*opening;
   }
   renderer.render(scene,camera);
  }
  function draw(){
   cancelAnimationFrame(raf);
   if(!loaded || !dialog.open)return;
   value+= (target-value)*.14;if(Math.abs(value-target)<.001)value=target;
   place();if(value!==target)raf=requestAnimationFrame(draw);
  }
  function change(v,instant=false){
   target=THREE.MathUtils.clamp(v,0,last);slider.value=String(target);
   const i=Math.round(target);$('current').textContent=stops[i][1];
   slider.setAttribute('aria-valuetext',stops[i][1]);$('prev3').disabled=target<=0;$('next3').disabled=target>=last;
   if(instant || matchMedia('(prefers-reduced-motion: reduce)').matches)value=target;
   draw();
  }
  function size(){
   if(!renderer || !dialog.open)return;
   const w=stage.clientWidth,h=stage.clientHeight;
   renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<h?80:64;camera.updateProjectionMatrix();draw();
  }
  async function init(){
   if(loaded)return;
   const compact=matchMedia('(pointer: coarse), (max-width: 760px)').matches;
   renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'low-power'});stage.prepend(renderer.domElement);
   renderer.setPixelRatio(Math.min(devicePixelRatio,compact ? 1.25 : 1.6));renderer.toneMapping=THREE.ACESFilmicToneMapping;
   scene=new THREE.Scene();scene.background=new THREE.Color(0xd4dde0);
   camera=new THREE.PerspectiveCamera(64,1,data.exterior ? .25 : .045,data.exterior ? 1400 : 160);
   const asset = path => compact ? path.replace(/\.(glb|hdr)$/, '-mobile.$1') : path;
   const hdrLoader=new HDRLoader();
   const sky=hdrLoader.loadAsync(asset(data.sky));
   const [hdr,horizon,interior,result,contact]=await Promise.all([
    sky,data.horizon===data.sky ? sky : hdrLoader.loadAsync(asset(data.horizon)),data.reflexo===data.sky ? sky : hdrLoader.loadAsync(asset(data.reflexo)),
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(asset(data.model), event=>{
     if(event.lengthComputable) $('loading').textContent='Carregando o modelo · '+Math.round(event.loaded/event.total*100)+'%';
    }),
    data.contactShadow ? new THREE.TextureLoader().loadAsync(data.contactShadow) : null
   ]);
   hdr.mapping=THREE.EquirectangularReflectionMapping;horizon.mapping=THREE.EquirectangularReflectionMapping;
   interior.mapping=THREE.EquirectangularReflectionMapping;
   scene.background=horizon;scene.environment=hdr;
   scene.environmentIntensity=data.garage ? 1.05 : data.exterior ? .65 : .48;
   scene.backgroundIntensity=data.exterior ? .78 : .73;
   if (data.exterior) scene.fog=new THREE.FogExp2(0xc0b3a9,.0026);
   if (contact) {
     const floorShadow=new THREE.Mesh(new THREE.PlaneGeometry(10,7),
       new THREE.MeshBasicMaterial({map:contact,transparent:true,depthWrite:false,toneMapped:false}));
     floorShadow.rotation.x=-Math.PI/2;
     floorShadow.position.set(5.5,.016,3.12);
     floorShadow.renderOrder=1;
     scene.add(floorShadow);
   }
   renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
   if (!data.door) {renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;}
   scene.add(new THREE.HemisphereLight(0xfff0d9,0x857763,data.garage ? .14 : data.exterior ? .30 : .65));
   const sun=new THREE.DirectionalLight(0xffe5b6,1.55);sun.position.set(1,13,-23);sun.target.position.fromArray(data.center ?? [7,0,-5]);sun.castShadow=true;
   if (data.exterior) {sun.position.set(42,27,68);sun.target.position.set(0,10,0);sun.color.set(0xffcc99);}
   if (data.garage) {sun.position.set(4,2.8,8);sun.target.position.set(5.5,.3,3.1);sun.intensity=.60;sun.color.set(0xfffaf3);}

   Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:55});if(data.exterior) Object.assign(sun.shadow.camera,{left:-54,right:54,top:58,bottom:-58,far:250});const shadowSize=compact ? 1024 : 2048;sun.shadow.mapSize.set(shadowSize,shadowSize);sun.shadow.normalBias=.015;
   scene.add(sun,sun.target);
   for(const [x,y,p] of (data.lights ?? [[9.6,5,11],[10.8,2.45,13],[3,8,9],[10.2,8,11],[8,1.2,9]])){
    const l=new THREE.PointLight(data.garage ? 0xfff6e9 : 0xffe0b5,data.garage ? p*.42 : p,data.lightHeight ? 16 : 8);l.position.set(x,data.lightHeight ?? 2.53,data.nodes ? y : -y);scene.add(l);
   }

   result.scene.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=!o.material?.transparent;
   if(o.material?.name==='Aço escovado'){o.material.envMap=interior;o.material.envMapIntensity=1.15;o.material.needsUpdate=true;}}});scene.add(result.scene);
   if (data.door) {
     doorPanels=['Porta_E','Porta_D'].flatMap((name,index)=>{
       const panel=result.scene.getObjectByName(name);
       return panel ? [{panel,base:panel.position.x,offset:index===0?-1.1:1.1}] : [];
     });
   }
   loaded=true;$('loading').hidden=true;size();
  }
  async function abrir(selected){
   yaw=0;pitch=0;change(selected,true);
   if(!loaded){$('loading').textContent='Abrindo a visita…';$('loading').hidden=false;}
   try {working??=init();await working;size();}catch{
    working=null;loaded=false;
    if(renderer){renderer.dispose();renderer.domElement.remove();renderer=null;}
    $('loading').hidden=false;$('loading').textContent='O navegador não conseguiu abrir o 3D. Feche o percurso para visitar os ambientes pelas imagens.';
   }
  }

  dialog.addEventListener('close',()=>{cancelAnimationFrame(raf);pick(Math.round(target));});
  slider.oninput=()=>change(Number(slider.value),true);
  $('next3').onclick=()=>change(Math.min(last,Math.floor(target+.001)+1));
  $('prev3').onclick=()=>change(Math.max(0,Math.ceil(target-.001)-1));
  stage.addEventListener('wheel',e=>{e.preventDefault();change(target+e.deltaY*(e.deltaMode===1?.018:.00135));},{passive:false});
  let touch=null;
  function look(horizontal,vertical) {
    yaw=horizontal;
    pitch=THREE.MathUtils.clamp(vertical,-Math.PI/2,Math.PI/2);
    draw();
  }
  stage.addEventListener('keydown',e=>{
    const arrows={ArrowLeft:[.13,0],ArrowRight:[-.13,0],ArrowUp:[0,.13],ArrowDown:[0,-.13]};
    const delta=arrows[e.key];
    if(delta){e.preventDefault();look(yaw+delta[0],pitch+delta[1]);}
    if(e.key==='Home'){e.preventDefault();look(0,0);}
  });
  stage.addEventListener('pointerdown',e=>{touch={x:e.clientX,y:e.clientY,pitch,angle:yaw};stage.setPointerCapture(e.pointerId);});
  stage.addEventListener('pointermove',e=>{if(touch){look(touch.angle+(e.clientX-touch.x)*.006,touch.pitch+(e.clientY-touch.y)*.005);}});
  stage.addEventListener('pointerup',()=>touch=null);stage.addEventListener('pointercancel',()=>touch=null);
  new ResizeObserver(size).observe(stage);
  return abrir;
}
