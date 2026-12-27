import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const canvas = document.querySelector('#world');
const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#b7d992');
scene.fog = new THREE.Fog('#b7d992', 27, 62);
const camera = new THREE.PerspectiveCamera(42, 1, .1, 100);
const ambient = new THREE.HemisphereLight(0xfff7db, 0x577442, 2.05); scene.add(ambient);
const sun = new THREE.DirectionalLight(0xfff2d2, 3.0); sun.position.set(-8,16,9); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.camera.left=-22;sun.shadow.camera.right=22;sun.shadow.camera.top=22;sun.shadow.camera.bottom=-22;scene.add(sun);
const mat=(color,roughness=.85)=>new THREE.MeshStandardMaterial({color,roughness});
const materials={grass:mat('#81b765'),grass2:mat('#91c36e'),soil:mat('#77553d'),soil2:mat('#886444'),path:mat('#d4c192'),wood:mat('#9e7149'),darkWood:mat('#714e38'),leaf:mat('#4d9253'),leaf2:mat('#72aa56'),cream:mat('#fff3d6'),red:mat('#e9694c'),blue:mat('#77b9c0'),gold:mat('#f5c94e'),white:mat('#fffaf0'),pink:mat('#ed9db2')};
function box(parent,x,y,z,w,h,d,material,r=.06){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function sphere(parent,x,y,z,r,material, sx=1,sy=1,sz=1){const m=new THREE.Mesh(new THREE.SphereGeometry(r,14,12),material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function cylinder(parent,x,y,z,rt,rb,h,material,n=12){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function group(parent,x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);return g}
function groundPatch(x,z,sx,sz,color,rotation=0){const m=new THREE.Mesh(new THREE.CircleGeometry(1,40),mat(color));m.rotation.x=-Math.PI/2;m.rotation.z=rotation;m.scale.set(sx,sz,1);m.position.set(x,.018,z);m.receiveShadow=true;scene.add(m);return m}
// Lush island meadow
const floor=new THREE.Mesh(new THREE.PlaneGeometry(100,100),materials.grass);floor.rotation.x=-Math.PI/2;floor.position.y=-.08;floor.receiveShadow=true;scene.add(floor);
// soft rolling mounds at the horizon
for(let i=0;i<17;i++){const x=-23+i*3.1,z=-21-(i%3)*2;const hill=sphere(scene,x,.3,z,5,mat(i%2?'#9acb78':'#a8cf7f'),1,.24,.7);hill.castShadow=false}
// winding pale garden path
const path=groundPatch(1,-3,4.6,1.15,'#d9c99b',-.13);path.scale.set(6.8,1,1);
groundPatch(-7,2,2.8,.68,'#d9c99b',-.45);groundPatch(8,-3,3,.75,'#d9c99b',.3);
// garden beds
const plotTiles=[], tileRoot=group(scene);
const tileSpacing=1.46, tileStart=-2.92;
const bedBase=box(tileRoot,0,-.01,0,7.8,.18,7.8,materials.wood,.16);bedBase.position.z=0;
for(let r=0;r<5;r++)for(let c=0;c<5;c++){
 const x=tileStart+c*tileSpacing,z=tileStart+r*tileSpacing;
 const tile=box(tileRoot,x,.13,z,1.3,.11,1.3,((r+c)%2?materials.soil:materials.soil2),.1);tile.userData={type:'plot',index:r*5+c};
 // fine ridges across soil
 for(let j=-1;j<=1;j++)box(tileRoot,x+j*.29,.198,z,.025,.018,1.06,mat('#a47a50'),.01);
 plotTiles.push({mesh:tile,x,z,crop:null,watered:0});
}
// little garden border and pickets
for(let i=0;i<6;i++){
 const a=-3.92+i*1.56;
 for(const [x,z] of [[a,-4.06],[a,4.06]]){cylinder(scene,x,.39,z,.07,.06,.55,materials.cream,8);box(scene,x,.56,z,.12,.1,.12,materials.leaf2,.035)}
 for(const [x,z] of [[-4.06,a],[4.06,a]]){cylinder(scene,x,.39,z,.07,.06,.55,materials.cream,8);box(scene,x,.56,z,.12,.1,.12,materials.leaf2,.035)}
}
for(let i=0;i<5;i++){const v=-3.25+i*1.62;box(scene,v,.34,-4.06,.055,.06,1.5,materials.cream,.02);box(scene,v,.34,4.06,.055,.06,1.5,materials.cream,.02);box(scene,-4.06,.34,v,1.5,.06,.055,materials.cream,.02);box(scene,4.06,.34,v,1.5,.06,.055,materials.cream,.02)}
// flower clusters and trees
function makeFlower(x,z){const g=group(scene,x,0,z);cylinder(g,0,.22,0,.025,.035,.44,materials.leaf,7);sphere(g,0,.46,0,.11,materials.gold,.65,.55,.65);for(let i=0;i<5;i++){const a=i*Math.PI*2/5;sphere(g,Math.cos(a)*.12,.46+Math.sin(a)*.045,Math.sin(a)*.12,.08,materials.pink,.8,.8,.8)}}
for(let i=0;i<48;i++){const x=(Math.random()-.5)*28,z=(Math.random()-.5)*22;if(Math.abs(x)<5&&Math.abs(z)<5)continue;if(z>4&&Math.abs(x)<6)continue;makeFlower(x,z)}
function makeTree(x,z,s=1){const g=group(scene,x,0,z);cylinder(g,0,.85*s,0,.25*s,.33*s,1.7*s,mat('#8b6843'),10);sphere(g,0,2.15*s,0,1.08*s,materials.leaf,1,1.05,.9);sphere(g,-.65*s,1.95*s,.05,.68*s,materials.leaf2,1,1,.95);sphere(g,.63*s,2*s,.03,.67*s,mat('#5b9d56'),1,1,.9);g.traverse(o=>{if(o.isMesh)o.castShadow=true})}
[[-10,-5,1.3],[11,-8,1.5],[-12,6,1.35],[12,5,1.35],[-8,12,1.2],[8,13,1.2]].forEach(v=>makeTree(...v));
// market huts
function makeHut(x,z,roofColor,sign,stall=false){const g=group(scene,x,0,z);box(g,0,.8,0,3,.12,2,materials.wood,.06);for(const sx of [-1.3,1.3])for(const sz of [-.75,.75])box(g,sx,1.48,sz,.13,1.35,.13,materials.darkWood,.03);box(g,0,2.15,0,3.15,.18,2.15,materials.darkWood,.05);const roof=new THREE.Mesh(new THREE.ConeGeometry(2.1,1.25,4),mat(roofColor));roof.position.set(0,2.82,0);roof.rotation.y=Math.PI/4;roof.castShadow=true;g.add(roof);box(g,0,1.35,1.04,2.55,.46,.12,materials.cream,.06);box(g,0,2.03,1.15,1.4,.37,.08,mat('#fff4da'),.06);const canvas2=document.createElement('canvas');canvas2.width=256;canvas2.height=64;const ctx=canvas2.getContext('2d');ctx.fillStyle='#36583a';ctx.font='bold 28px sans-serif';ctx.textAlign='center';ctx.fillText(sign,128,42);const texture=new THREE.CanvasTexture(canvas2);const signMesh=new THREE.Mesh(new THREE.PlaneGeometry(1.32,.33),new THREE.MeshBasicMaterial({map:texture,transparent:true}));signMesh.position.set(0,2.03,1.2);g.add(signMesh);return g}
makeHut(-8,-4,'#e8b85a','SEED SHOP');makeHut(8,-4,'#d98866','HAROLD\'S PETS');makeHut(0,-10,'#81a9a0','MR BOBS');
// NPCs with adorable, simple stylized bodies
function makePerson(x,z,shirt,hat,kind='farmer'){const g=group(scene,x,0,z);const skin=mat('#f2c69b'),top=mat(shirt),pants=mat('#546c56');cylinder(g,0,.38,0,.26,.31,.68,pants);sphere(g,0,1.05,0,.34,top,1,.95,.75);sphere(g,0,1.62,0,.32,skin,1,.95,.95);sphere(g,-.115,1.66,.277,.036,mat('#263b32'));sphere(g,.115,1.66,.277,.036,mat('#263b32'));box(g,0,1.49,.3,.14,.035,.04,mat('#a65e4e'),.02);const h=cylinder(g,1.87,0,.0,.38,.38,.12,mat(hat),12);h.rotation.z=Math.PI/2; // adjust geometry cylinder is vertical: reposition below
h.position.set(0,1.9,0);cylinder(g,0,1.79,0,.25,.25,.19,mat(hat),12);sphere(g,-.4,1.05,0,.12,top,.8,1,1);sphere(g,.4,1.05,0,.12,top,.8,1,1);return g}
const harold=makePerson(6.8,-2.4,'#a4bd72','#d8894d');harold.rotation.y=-.35;
const bobs=makePerson(-.7,-8,'#7797a2','#d8b85b');bobs.scale.set(.9,.9,.9);
const player=group(scene,0,0,6.2);makePerson(0,0,'#74a85f','#eac667');
// Make a tiny bouncing companion
const pet=group(scene,.65,0,6.65);sphere(pet,0,.3,0,.3,mat('#e9a95b'),1,.85,1);sphere(pet,-.1,.37,.23,.045,mat('#27352b'));sphere(pet,.1,.37,.23,.045,mat('#27352b'));sphere(pet,-.13,.23,.22,.07,mat('#fff3d6'),.6,.6,.6);sphere(pet,.13,.23,.22,.07,mat('#fff3d6'),.6,.6,.6);sphere(pet,0,.06,0,.08,mat('#8b623d'),1,.6,1);
// Decorative sign + butterflies
function signpost(x,z,label){const g=group(scene,x,0,z);cylinder(g,0,.62,0,.065,.08,1.2,materials.wood,8);box(g,.25,1.03,0,.74,.33,.09,materials.cream,.05);const c=document.createElement('canvas');c.width=256;c.height=64;const ct=c.getContext('2d');ct.fillStyle='#567446';ct.font='bold 24px sans-serif';ct.textAlign='center';ct.fillText(label,128,42);const m=new THREE.Mesh(new THREE.PlaneGeometry(.67,.17),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true}));m.position.set(.25,1.03,.052);g.add(m)}
signpost(-5.1,1.1,'MY GARDEN');
// seed/crop gameplay
const seedTypes=[
 {id:'carrot',name:'Carrot',emoji:'🥕',price:12,value:24,time:18,color:'#f28a41',leaf:'#5baf60',rarity:'Common'},
 {id:'berry',name:'Berry',emoji:'🍓',price:24,value:48,time:25,color:'#e94f5c',leaf:'#4f9848',rarity:'Uncommon'},
 {id:'moonmelon',name:'Moon melon',emoji:'🍈',price:55,value:115,time:38,color:'#9cdbb6',leaf:'#46925a',rarity:'Rare'},
 {id:'sunflower',name:'Sunflower',emoji:'🌻',price:38,value:82,time:30,color:'#f4c443',leaf:'#589d4e',rarity:'Uncommon'},
 {id:'golden',name:'Mystery seed',emoji:'✨',price:0,value:850,time:75,color:'#ffdc66',leaf:'#72b955',rarity:'Mythical'}
];
const defaultSeedInventory={carrot:3,berry:2,moonmelon:1,sunflower:0,golden:0};const SAVE_KEY='garden-life-save-v1';let seedInventory={...defaultSeedInventory},selectedSeed='carrot',coins=250,bag=[],plantedCount=0,harvestCount=0,level=1,xp=0,toolMode='plant';let weather='Sunny',rainBoost=1;
const cropMeshes=new Set();
function buildCrop(def,stage,mutation=''){
 const root=group(scene);const scale=stage===1?.48:stage===2?.78:1;root.scale.setScalar(scale);root.userData.stage=stage;
 const leafmat=mat(def.leaf);const stem=mat('#43844a');
 // leaves, with a visible stem and crop-specific silhouette
 cylinder(root,0,.3,0,.055,.08,.6,stem,8);
 for(let i=0;i<5;i++){const a=i*2.4;const l=sphere(root,Math.cos(a)*.24,.23+(i%2)*.12,Math.sin(a)*.22,.22,leafmat,1.25,.35,.65);l.rotation.y=-a}
 if(stage>=2){if(def.id==='carrot'){const c=new THREE.Mesh(new THREE.ConeGeometry(.24,.72,12),mat(def.color));c.position.set(0,.56,0);c.rotation.x=Math.PI; c.castShadow=true;root.add(c);sphere(root,0,.9,0,.18,leafmat,.75,.4,.75)}
 else if(def.id==='sunflower'){cylinder(root,0,.9,0,.035,.05,1.15,stem,8);sphere(root,0,1.56,0,.34,mat(def.color),.8,1,.3);sphere(root,0,1.56,.13,.12,mat('#744f35'),.9,1,.4);for(let i=0;i<8;i++){const a=i*Math.PI/4;sphere(root,Math.cos(a)*.32,1.56+Math.sin(a)*.32,.1,.12,mat(def.color),.85,1,.6)}}
 else{sphere(root,0,.83,0,def.id==='moonmelon'?.42:.32,mat(def.color),1,.9,.9);if(def.id==='berry'){for(let i=0;i<3;i++)sphere(root,(i-1)*.2,1.03,.1,.17,mat(def.color),.85,1,.85)}else for(let i=0;i<5;i++){const a=i*Math.PI*2/5;sphere(root,Math.cos(a)*.17,1.18,Math.sin(a)*.17,.11,leafmat,.8,.35,.8)}}
 }
 if(stage===3){const sparkle=new THREE.PointLight(mutation==='Golden'?'#ffe591':'#fff4cb',.65,2.2);sparkle.position.y=1;root.add(sparkle)}
 root.userData.animOffset=Math.random()*6;root.userData.mutation=mutation;return root;
}
function refreshPlot(crop){if(crop.mesh){scene.remove(crop.mesh);cropMeshes.delete(crop.mesh)}crop.mesh=buildCrop(crop.def,crop.stage,crop.mutation);crop.mesh.position.set(crop.tile.x,.2,crop.tile.z);crop.mesh.userData.crop=crop;cropMeshes.add(crop.mesh);}
function plant(tile){if(tile.crop){notify(tile.crop.stage>=3?'That crop is ready to harvest!':'Something is already growing here.','🌱');return}const def=seedTypes.find(s=>s.id===selectedSeed);if(!def||seedInventory[def.id]<=0){openModal('Seed shop');return}seedInventory[def.id]--;const crop={def,tile,progress:0,stage:1,mutation:'',water:0,mesh:null};tile.crop=crop;plantedCount++;refreshPlot(crop);updateHUD();notify(`${def.emoji} ${def.name} planted. Give it a little time!`,'🌱');}
function harvest(tile){const crop=tile.crop;if(!crop){notify('This bed is ready for a seed.','🪴');return}if(crop.stage<3){notify('Still growing! A little more sunshine.','☀️');return}let mult=crop.mutation==='Golden'?5:crop.mutation==='Rainbow'?4:crop.mutation==='Giant'?3:crop.mutation==='Frozen'?2.5:crop.mutation==='Electric'?3:1;const worth=Math.round(crop.def.value*mult);bag.push({name:crop.def.name,emoji:crop.def.emoji,value:worth,mutation:crop.mutation});harvestCount++;xp+=10;if(xp>=40){xp-=40;level++;notify(`Level up! You're now level ${level}!`,'🎉')}scene.remove(crop.mesh);cropMeshes.delete(crop.mesh);tile.crop=null;updateHUD();notify(`Harvested ${crop.mutation?crop.mutation+' ':''}${crop.def.name}! Sell it for ${worth} coins.`,'✨');particleBurst(tile.x,tile.z,crop.mutation==='Rainbow'?'#f2b9dd':'#ffe16b');}
function water(tile){if(!tile.crop){notify('No crop to water in this bed.','💧');return}tile.crop.water=Date.now()+12000;tile.crop.progress+=.2;updateGrowth(tile.crop);notify(`${tile.crop.def.name} watered — growing faster!`,'💦');}
function updateGrowth(crop){const next=crop.progress>=1?3:crop.progress>=.53?2:1;if(next!==crop.stage){crop.stage=next;if(next===3){const r=Math.random();crop.mutation=r<.025?'Golden':r<.07?'Rainbow':r<.13?(weather==='Snow'?'Frozen':'Giant'):r<.19?(weather==='Thunderstorm'?'Electric':''):'';notify(`${crop.mutation?crop.mutation+' ':''}${crop.def.name} is ready to harvest!`,'🌾')}refreshPlot(crop)}}
function particleBurst(x,z,color){for(let i=0;i<14;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.06,8,8),new THREE.MeshBasicMaterial({color}));p.position.set(x,.7,z);scene.add(p);const d=new THREE.Vector3((Math.random()-.5)*2,Math.random()*1.3+.4,(Math.random()-.5)*2);let life=0;const tick=()=>{life+=.035;p.position.addScaledVector(d,.035);d.y-=.025;if(life<1)requestAnimationFrame(tick);else scene.remove(p)};tick()}}
// Selection & controls
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let hovered=null;
canvas.addEventListener('pointermove',e=>{const rect=canvas.getBoundingClientRect();pointer.x=(e.clientX-rect.left)/rect.width*2-1;pointer.y=-(e.clientY-rect.top)/rect.height*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(plotTiles.map(t=>t.mesh));hovered=hits.length?plotTiles[hits[0].object.userData.index]:null;document.querySelector('#interaction-tip').classList.toggle('show',!!hovered);if(hovered){const crop=hovered.crop;document.querySelector('#interaction-tip').innerHTML=crop?(crop.stage>=3?'✨ Harvest '+crop.def.name:'🌱 Growing '+crop.def.name+' · '+Math.floor(crop.progress*100)+'%'):'👆 Click a plot to plant'}});
canvas.addEventListener('pointerdown',e=>{if(e.button!==0)return;const rect=canvas.getBoundingClientRect();pointer.x=(e.clientX-rect.left)/rect.width*2-1;pointer.y=-(e.clientY-rect.top)/rect.height*2+1;raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(plotTiles.map(t=>t.mesh));if(!hits.length)return;const tile=plotTiles[hits[0].object.userData.index];if(toolMode==='water')water(tile);else if(toolMode==='harvest')harvest(tile);else if(tile.crop)harvest(tile);else plant(tile)});
const keys={};window.addEventListener('keydown',e=>{if(['w','a','s','d','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){keys[e.key.toLowerCase()]=true;e.preventDefault()}if(e.key==='Escape')closeModal()});window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
document.querySelectorAll('[data-move]').forEach(b=>{const key={forward:'w',back:'s',left:'a',right:'d'}[b.dataset.move];b.addEventListener('pointerdown',e=>{e.preventDefault();keys[key]=true});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>keys[key]=false))});
let moveX=0,moveZ=0,clock=new THREE.Clock();
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}window.addEventListener('resize',resize);resize();
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04),t=clock.elapsedTime;
 let dx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0),dz=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);const len=Math.hypot(dx,dz);if(len){dx/=len;dz/=len;moveX=THREE.MathUtils.clamp(moveX+dx*dt*4,-13,13);moveZ=THREE.MathUtils.clamp(moveZ+dz*dt*4,-13,11);player.position.x=moveX;player.position.z=moveZ;player.rotation.y=Math.atan2(dx,dz);player.position.y=Math.abs(Math.sin(t*11))*.035}
 pet.position.set(player.position.x+.65+Math.sin(t*3)*.08,.05+Math.abs(Math.sin(t*5))*.09,player.position.z+.5+Math.cos(t*3)*.12);
 const target=new THREE.Vector3(moveX*.18,0,moveZ*.16);camera.position.lerp(new THREE.Vector3(target.x+9.8,11.3,target.z+15.7),.045);camera.lookAt(target.x,0,target.z-1);
 cropMeshes.forEach(m=>{m.rotation.y=Math.sin(t*.7+m.userData.animOffset)*.035;if(m.userData.stage===3)m.position.y=.2+Math.sin(t*2+m.userData.animOffset)*.035});
 renderer.render(scene,camera)}animate();

// Local save & restore
function saveGame(){
 const crops=plotTiles.map((tile)=>tile.crop?{index:tile.mesh.userData.index,defId:tile.crop.def.id,progress:tile.crop.progress,wateredUntil:tile.crop.water,mutation:tile.crop.mutation}:null);
 const save={coins,bag,seedInventory:{...seedInventory},plantedCount,harvestCount,level,xp,crops,sprinkler:!!window.sprinkler,worker:!!window.worker,goldenTrowel:!!window.goldenTrowel};
 try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){}
}
function restoreGame(){
 let save;try{save=JSON.parse(localStorage.getItem(SAVE_KEY))}catch(e){return false}
 if(!save||typeof save.coins!=='number')return false;
 coins=save.coins;bag=Array.isArray(save.bag)?save.bag:[];
 seedInventory={...defaultSeedInventory,...(save.seedInventory||{})};
 plantedCount=save.plantedCount||0;harvestCount=save.harvestCount||0;level=save.level||1;xp=save.xp||0;
 window.sprinkler=!!save.sprinkler;window.worker=!!save.worker;window.goldenTrowel=!!save.goldenTrowel;
 plotTiles.forEach(tile=>{if(tile.crop){scene.remove(tile.crop.mesh);tile.crop=null}});
 if(Array.isArray(save.crops))save.crops.forEach((c,i)=>{if(!c||typeof c.index!=='number')return;const def=seedTypes.find(s=>s.id===c.defId);const tile=plotTiles[c.index];if(!def||!tile)return;const progress=Math.max(0,Math.min(1,c.progress||0));const crop={def,tile,progress,stage:progress>=1?3:progress>=.53?2:1,mutation:c.mutation||'',water:c.wateredUntil||0,mesh:null};tile.crop=crop;refreshPlot(crop)});
 return true;
}
setInterval(saveGame,5000);
window.addEventListener('beforeunload',saveGame);

// UI, shops and progression
let toastTimer;
function notify(text,icon='🌿'){const el=document.querySelector('#toast');el.innerHTML=`<span>${icon}</span><span>${text}</span>`;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
function updateHUD(){document.querySelector('#coins').textContent=coins.toLocaleString();document.querySelector('#level').textContent=level;document.querySelector('#bag-count').textContent=bag.length;document.querySelector('#plant-progress').textContent=`${Math.min(plantedCount,3)} / 3 planted`;document.querySelector('#quest-progress').style.width=`${Math.min(100,plantedCount/3*100)}%`;document.querySelector('#seed-slots').innerHTML=seedTypes.slice(0,4).map(s=>`<button class="seed-slot ${selectedSeed===s.id?'selected':''} ${seedInventory[s.id]===0?'locked':''}" data-seed="${s.id}" title="${s.name} · ${seedInventory[s.id]} in bag"><span class="seed-emoji">${s.emoji}</span><b>${s.name}</b><small>×${seedInventory[s.id]}</small></button>`).join('');document.querySelectorAll('[data-seed]').forEach(b=>b.onclick=()=>{selectedSeed=b.dataset.seed;toolMode='plant';document.querySelectorAll('.tool-button').forEach(x=>x.classList.remove('active-tool'));updateHUD();notify(`Selected ${seedTypes.find(s=>s.id===selectedSeed).name} seeds`,'🌱')});}
function closeModal(){document.querySelector('#modal-root').innerHTML=''}
function modal(icon,title,subtitle,body){document.querySelector('#modal-root').innerHTML=`<div class="modal-backdrop"><section class="modal"><div class="modal-head"><span class="modal-icon">${icon}</span><div><h2>${title}</h2><p>${subtitle}</p></div><button class="close-modal" aria-label="Close">×</button></div>${body}</section></div>`;document.querySelector('.close-modal').onclick=closeModal;document.querySelector('.modal-backdrop').addEventListener('pointerdown',e=>{if(e.target.classList.contains('modal-backdrop'))closeModal()})}
function openModal(which){
 if(which==='Seed shop'||which==='shops'){
  const seedRows=seedTypes.slice(0,4).map(s=>`<div class="shop-item"><span class="item-emoji">${s.emoji}</span><span class="item-info"><b>${s.name} seeds</b><small>${s.time}s grow · sells for ${s.value} coins</small><small class="rarity">${s.rarity} · in bag: ${seedInventory[s.id]}</small></span><button class="buy-button" data-buy-seed="${s.id}">Buy · ${s.price} ◉</button></div>`).join('');
  modal('🌱','Seed Shop','A little magic for your garden',`<div class="shop-list">${seedRows}<div class="shop-item"><span class="item-emoji">✨</span><span class="item-info"><b>Golden mystery seed</b><small>A legendary surprise. Grows into something priceless.</small><small class="rarity" style="color:#c59b3b!important">MYTHICAL · extremely rare</small></span><button class="buy-button" data-buy-seed="golden">Ask Harold</button></div></div><div class="info-panel">Tip: Mature crops can mutate in special weather. Keep an eye on the sky! <b>Golden</b> and <b>Rainbow</b> crops are worth a fortune.</div>`);
  document.querySelectorAll('[data-buy-seed]').forEach(b=>b.onclick=()=>{const id=b.dataset.buySeed,s=seedTypes.find(x=>x.id===id);if(id==='golden'){notify('Harold: “A golden seed? I only trade those for a truly wild tale!”','🪤');return}if(coins<s.price){notify('Not quite enough coins yet. Harvest and sell some crops!','🪙');return}coins-=s.price;seedInventory[id]++;updateHUD();notify(`Bought ${s.name} seeds!`,'🛍️');openModal('Seed shop')});return;
 }
 if(which==='Garden Centre'||which==='gear'){
  modal('🧰','Garden Centre','Tools that make good things grow',`<div class="shop-list"><div class="shop-item"><span class="item-emoji">💦</span><span class="item-info"><b>Brightwater sprinkler</b><small>All crops grow 20% faster</small><small class="rarity">UPGRADE · PERMANENT</small></span><button class="buy-button" data-gear="sprinkler">${window.sprinkler?'Owned':'180 ◉'}</button></div><div class="shop-item"><span class="item-emoji">🧪</span><span class="item-info"><b>Wonder compost</b><small>Instantly grow a crop by 35%</small></span><button class="buy-button" data-gear="compost">25 ◉</button></div><div class="shop-item"><span class="item-emoji">🪏</span><span class="item-info"><b>Golden trowel</b><small>More chance of a special mutation</small></span><button class="buy-button" data-gear="trowel">220 ◉</button></div></div><div class="info-panel">Watering a crop by hand also gives it a little growth boost. The sprinkler upgrade helps every bed.</div>`);
  document.querySelectorAll('[data-gear]').forEach(b=>b.onclick=()=>{let type=b.dataset.gear;if(type==='sprinkler'&&window.sprinkler){notify('Your sprinkler is already installed!','💦');return}let price=type==='sprinkler'?180:type==='compost'?25:220;if(coins<price){notify('Keep tending your garden to earn more coins.','🪙');return}coins-=price;if(type==='sprinkler'){window.sprinkler=true;notify('Sprinkler installed! All crops grow faster.','💦')}else if(type==='compost'){const c=plotTiles.find(t=>t.crop&&t.crop.stage<3)?.crop;if(c){c.progress=Math.min(1,c.progress+.35);updateGrowth(c);notify('Wonder compost fed to a crop!','🧪')}else notify('Plant a seed first, then use compost.','🧪')}else{window.goldenTrowel=true;notify('Golden trowel acquired! Mutations are more likely.','🪏')}updateHUD();openModal('Garden Centre')});return;
 }
 if(which==='Harold'||which==='pets'){
  modal('🪤','Harold’s Pet Shop','“I catch friends, not trouble. Usually.”',`<div class="pet-card"><span>🐿️</span><div><b>Hazel the garden squirrel</b><small>Level 1 · your loyal little helper</small></div><span class="pet-bonus">+10% growth</span></div><div class="info-panel"><b>Harold:</b> “Found Hazel in a very polite watering can. She’s excellent at finding the good stuff. Mr Bobs says she was his first customer. Honestly!”<br><br>Hazel gives all your crops a small growth boost. Keep harvesting to help her level up!</div><div class="shop-item"><span class="item-emoji">🐝</span><span class="item-info"><b>Busy bee buddy</b><small>Boosts pollination & mutation chance</small><small class="rarity">RARE PET</small></span><button class="buy-button" data-pet="bee">Adopt · 300 ◉</button></div><div class="shop-item"><span class="item-emoji">🦊</span><span class="item-info"><b>Moonlight fox</b><small>Visits your garden at night</small><small class="rarity">EPIC PET</small></span><button class="buy-button" data-pet="fox">Find · 800 ◉</button></div>`);
  document.querySelectorAll('[data-pet]').forEach(b=>b.onclick=()=>notify('Harold: “Come back when your purse is a little plumper, friend!”','🪤'));return;
 }
 if(which==='Mr Bobs'||which==='trader'){
  modal('🎩','Mr Bobs’ Travelling Shop','Here for a moment. Gone in a blink.',`<div class="info-panel"><b>Mr Bobs:</b> “I have travelled exactly 17 miles to bring you these very ordinary wares. Harold says I’m mysterious. I say I’m just good at directions.”</div><div class="shop-list"><div class="shop-item"><span class="item-emoji">🌈</span><span class="item-info"><b>Rainbow dew</b><small>Boost a crop’s mutation chance</small><small class="rarity">LIMITED STOCK · 2 LEFT</small></span><button class="buy-button" data-trade="dew">35 ◉</button></div><div class="shop-item"><span class="item-emoji">🪙</span><span class="item-info"><b>Lucky seed pouch</b><small>3 random seeds, picked by fate</small></span><button class="buy-button" data-trade="pouch">45 ◉</button></div></div><div class="toastline">🕰️ Mr Bobs will wander off in <b>02:14</b></div>`);
  document.querySelectorAll('[data-trade]').forEach(b=>b.onclick=()=>{const price=35;if(coins<price){notify('Mr Bobs: “Cash first, mysteries second.”','🎩');return}coins-=price;if(b.dataset.trade==='pouch'){seedInventory.carrot+=2;seedInventory.berry++;notify('Mr Bobs gave you a pouch of seeds!','🎁')}else{const c=plotTiles.find(t=>t.crop);if(c){c.crop.progress=Math.min(1,c.crop.progress+.35);c.crop.mutation='Rainbow';updateGrowth(c.crop);notify('Rainbow dew shimmered over a crop!','🌈')}else notify('Save Rainbow Dew until you have a growing crop.','💧')}updateHUD();openModal('Mr Bobs')});return;
 }
 if(which==='Market'||which==='market'){
  const berryCount=bag.filter(i=>i.name==='Berry').length,carrotCount=bag.filter(i=>i.name==='Carrot').length;
  modal('🧺','Farmers Market','Fresh requests from around the valley',`<div class="info-panel">Customers have arrived! Fill an order to earn a bonus on top of the usual crop value.</div><div class="market-request"><span>🍓 <b>Berry lover</b><br><small>Wants 2 Berries · ${berryCount}/2 in bag</small></span><button data-order="berry">Deliver · 120 ◉</button></div><div class="market-request"><span>🥕 <b>Soup kitchen</b><br><small>Wants 3 Carrots · ${carrotCount}/3 in bag</small></span><button data-order="carrot">Deliver · 90 ◉</button></div>`);
  document.querySelectorAll('[data-order]').forEach(b=>b.onclick=()=>{const n=b.dataset.order==='berry'?'Berry':'Carrot',amount=n==='Berry'?2:3,count=bag.filter(i=>i.name===n).length;if(count<amount){notify(`The customer is still waiting for ${amount-count} ${n.toLowerCase()}(s).`,'🧺');return}let removed=0;bag=bag.filter(i=>{if(i.name===n&&removed<amount){removed++;return false}return true});coins+=n==='Berry'?120:90;updateHUD();notify('Order delivered! The customers loved your harvest.','🧺');openModal('Market')});return;
 }
 if(which==='Journal'||which==='journal'){
  modal('📖','Garden Journal','Your little book of discoveries',`<div class="info-panel"><b>SEEDS & CROPS · 4 / 18</b><br><br>🥕 Carrot — discovered<br>🍓 Berry — discovered<br>🍈 Moon melon — discovered<br>🌻 Sunflower — discovered<br>🔒 Golden mystery seed — still waiting to be found<br><br><b>MUTATIONS · 0 / 5</b><br>✨ Golden · 🌈 Rainbow · ❄️ Frozen · ⚡ Electric · 🌱 Giant</div><div class="toastline">🌿 Every new seed, pet, mutation and treasure is recorded here.</div>`);return;
 }
 if(which==='inventory'||which==='bag'){
  const contents=bag.length?bag.map((item,i)=>`<div class="shop-item"><span class="item-emoji">${item.emoji}</span><span class="item-info"><b>${item.mutation?item.mutation+' ':''}${item.name}</b><small>Fresh harvest · worth ${item.value} coins</small></span><button class="buy-button" data-sell="${i}">Sell · ${item.value} ◉</button></div>`).join(''):'<div class="info-panel">Your bag is empty. Harvest ripe crops to fill it up!</div>';
  modal('🎒','Harvest bag',`${bag.length} fresh crop${bag.length===1?'':'s'} ready to sell`,`${contents}<button class="buy-button" id="sell-bag" style="width:100%;margin-top:12px;padding:12px">Sell everything · ${bag.reduce((a,b)=>a+b.value,0)} ◉</button>`);
  document.querySelectorAll('[data-sell]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.sell),item=bag.splice(i,1)[0];coins+=item.value;updateHUD();notify(`Sold ${item.name} for ${item.value} coins!`,'🪙');openModal('inventory')});document.querySelector('#sell-bag').onclick=()=>sellAll();return;
 }
 if(which==='bus'||which==='workers'){
  modal('🚌','Worker Bus Stop','A friendly crew is passing through',`<div class="info-panel"><b>Next bus arrives in 04:32</b><br>Workers can help plant, water and harvest while you explore. Hire a helper for 250 coins.</div><div class="shop-item"><span class="item-emoji">🧑‍🌾</span><span class="item-info"><b>Pip, junior gardener</b><small>Waters one crop every 18 seconds</small><small class="rarity">HARD WORKER · LEVEL 1</small></span><button class="buy-button" id="hire-worker">Hire · 250 ◉</button></div>`);document.querySelector('#hire-worker').onclick=()=>{if(coins<250){notify('Pip: “I’ll wait for the next bus, no worries!”','🚌');return}coins-=250;window.worker=true;updateHUD();notify('Pip joined your garden crew!','🧑‍🌾');closeModal()};return;
 }
 if(which==='expand'){
  modal('🌱','Grow your garden','There’s always room to grow',`<div class="info-panel">Your plot is a generous <b>5 × 5</b> garden with 25 growing beds.<br><br>Next expansion: add a new garden patch and 9 extra beds for <b>1,200 coins</b>.</div><button class="buy-button" id="expand-buy" style="width:100%;padding:12px">Unlock new patch · 1,200 ◉</button>`);document.querySelector('#expand-buy').onclick=()=>{if(coins<1200){notify('A bigger garden takes a big harvest. Keep growing!','🌱');return}coins-=1200;notify('Your new garden expansion is on the way!','🎉');updateHUD();closeModal()};return;
 }
 if(which==='settings')modal('⚙️','Settings','Make yourself at home',`<div class="info-panel">🌼 Garden Life saves your progress in this session.<br><br>Move with <b>W A S D</b> or the on-screen arrows. Click a garden bed to plant, water or harvest.</div><button class="buy-button" style="width:100%;padding:11px" onclick="this.textContent='Sounds are already off'">♪ Sound: off</button>`);
}
function sellAll(){if(!bag.length){notify('Your harvest bag is empty.','🎒');return}const total=bag.reduce((a,b)=>a+b.value,0);coins+=total;bag=[];updateHUD();closeModal();notify(`Lovely harvest! Sold everything for ${total} coins.`,'🪙')}
window.sprinkler=false;window.worker=false;window.goldenTrowel=false;
document.querySelector('#sell-all').onclick=()=>sellAll();document.querySelector('#inventory-button').onclick=()=>openModal('inventory');document.querySelector('#settings-button').onclick=()=>openModal('settings');document.querySelector('#expand-button').onclick=()=>openModal('expand');
document.querySelector('#watering-button').onclick=()=>{toolMode=toolMode==='water'?'plant':'water';document.querySelectorAll('.tool-button').forEach(x=>x.classList.remove('active-tool'));if(toolMode==='water')document.querySelector('#watering-button').classList.add('active-tool');notify(toolMode==='water'?'Watering can ready — choose a crop!':'Seed planting selected.','💧')};
document.querySelector('#shovel-button').onclick=()=>{toolMode=toolMode==='harvest'?'plant':'harvest';document.querySelectorAll('.tool-button').forEach(x=>x.classList.remove('active-tool'));if(toolMode==='harvest')document.querySelector('#shovel-button').classList.add('active-tool');notify(toolMode==='harvest'?'Harvest tool ready — pick a ripe crop!':'Seed planting selected.','🪏')};
document.querySelectorAll('.rail-button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.rail-button').forEach(x=>x.classList.remove('active'));b.classList.add('active');const tab=b.dataset.tab;if(tab==='farm')notify('Your garden is looking lovely!','🌿');else if(tab==='shops')openModal('shops');else if(tab==='pets')openModal('pets');else if(tab==='journal')openModal('journal');else if(tab==='market')openModal('market')});
// Shops in the world and character interactions
canvas.addEventListener('dblclick',e=>{const rect=canvas.getBoundingClientRect();pointer.x=(e.clientX-rect.left)/rect.width*2-1;pointer.y=-(e.clientY-rect.top)/rect.height*2+1;raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(scene.children,true).find(h=>h.object!==floor);if(hit){const p=hit.point;if(Math.hypot(p.x+8,p.z+4)<3)openModal('Seed shop');else if(Math.hypot(p.x-7,p.z+2)<2)openModal('Harold');else if(Math.hypot(p.x,p.z+10)<3)openModal('Mr Bobs')}});
// Shop shortcut keys
window.addEventListener('keydown',e=>{if(e.key==='e'||e.key==='E'){const d=Math.hypot(moveX-6.8,moveZ+2.4);if(d<5)openModal('Harold');else if(Math.hypot(moveX+8,moveZ+4)<5)openModal('Seed shop');else if(Math.hypot(moveX,moveZ+10)<5)openModal('Mr Bobs');else openModal('Garden Centre')}});
// weather and world activity
let weatherTimer=0,workerTimer=0;
setInterval(()=>{weatherTimer++;if(weatherTimer%35===0){const choices=['Sunny','Rain','Snow','Thunderstorm'];weather=choices[Math.floor(Math.random()*choices.length)];rainBoost=weather==='Rain'?1.8:weather==='Snow'?.8:weather==='Thunderstorm'?1.35:1;const display={Sunny:['☀️','Perfect growing weather','+10%'],Rain:['🌧️','A refreshing rain shower','+80%'],Snow:['❄️','A little winter magic','−20%'],Thunderstorm:['⛈️','Stormy mutation weather','+35%']}[weather];document.querySelector('.weather-art').textContent=display[0];document.querySelector('.weather-card b').textContent=display[1];document.querySelector('.weather-card strong').textContent=display[2];notify(`${weather} weather rolled in!`,'🌦️')}} ,1000);
setInterval(()=>{const dt=1;for(const tile of plotTiles){if(!tile.crop||tile.crop.stage>=3)continue;const watered=tile.crop.water>Date.now()?1.7:1;const speed=(dt/(tile.crop.def.time))*rainBoost*watered*(window.sprinkler?1.2:1)*(harvestCount>0?1.08:1);tile.crop.progress=Math.min(1,tile.crop.progress+speed);updateGrowth(tile.crop)}if(window.worker){workerTimer++;if(workerTimer%18===0){const c=plotTiles.find(t=>t.crop&&t.crop.stage<3);if(c){c.crop.progress=Math.min(1,c.crop.progress+.18);updateGrowth(c.crop);notify('Pip watered a crop while you explored!','🧑‍🌾')}}}},1000);
// starter garden: restored save or three ready-to-grow carrot beds
const restored=restoreGame();if(!restored){[6,11,16].forEach(i=>{const t=plotTiles[i];const crop={def:seedTypes[0],tile:t,progress:.16+Math.random()*.13,stage:1,mutation:'',water:0,mesh:null};t.crop=crop;refreshPlot(crop)})}
updateHUD();notify(restored?'Welcome back — your garden was restored!':'Welcome home, gardener! Your first carrots are already growing.','🌱');saveGame();
