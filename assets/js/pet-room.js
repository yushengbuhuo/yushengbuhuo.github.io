import {addReferenceProps} from './pet-reference-props.js?v=reference16';
import {RoundedBoxGeometry} from './pet-rounded-box.js';
import * as T from '../vendor/three/package/build/three.module.js';
import {painted,paintTexture,archGeometry,softShadow,batchStatic} from './pet-art.js?v=reference16';

export function createPetRoom(onExit,onAction,onRoomChoice=()=>{},livingState={},assetKit){
  const scene=new T.Scene();scene.background=new T.Color('#e4dbca');
  scene.userData.manorRoom=true;scene.userData.referenceRebuild=true;const modelTargets=[];
  const camera=new T.OrthographicCamera(-6,6,4,-4,.1,100);
  const plaster=painted('#efe1c9'),sage=painted('#91a997'),timber=painted('#c4a27d','wood'),cream=painted('#fff0d4'),dark=painted('#8f6b4c','wood');
  const terracotta=painted('#c78b73'),linen=painted('#e2c4a7','fabric'),leafMat=painted('#809a6d');
  const cube=new RoundedBoxGeometry(1,1,1,3,.025),ball=new T.SphereGeometry(1,24,16);
  function put(geo,mat,p,s=[1,1,1],parent=scene){const m=new T.Mesh(geo,mat);m.position.set(...p);m.scale.set(...s);m.receiveShadow=true;m.castShadow=true;parent.add(m);return m;}
  const ambient=new T.HemisphereLight('#fff1dc','#8c9d91',1.8);scene.add(ambient);
  const sun=new T.DirectionalLight('#ffe0ae',3.2);sun.position.set(-3.8,6,4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=4;
  Object.assign(sun.shadow.camera,{left:-12,right:16,top:14,bottom:-12,near:.1,far:50});sun.shadow.normalBias=.022;scene.add(sun);
  const fill=new T.DirectionalLight('#cfddd7',.7);fill.position.set(4,3,1);scene.add(fill);
  put(cube,plaster,[4.05,2.55,-3],[10.5,5.1,.15]);
  put(cube,sage,[4.05,.57,-2.87],[10.5,1.14,.12]);
  put(cube,cream,[4.05,1.16,-2.75],[10.5,.07,.18]);
  put(cube,dark,[4.05,.075,-2.75],[10.5,.15,.18]);
  for(let x=-1.1;x<9.3;x+=.62)put(cube,sage,[x,.57,-2.78],[.035,1.05,.07]);
  const floorMat=painted('#d0af88','wood');floorMat.map=paintTexture('wood').clone();floorMat.map.repeat.set(25,18);floorMat.map.needsUpdate=true;
  put(cube,floorMat,[0,-.13,1],[100,.25,100]);
  // Visible joinery and ceiling beams frame the room without crowding the pet.
  put(cube,dark,[4.05,5.02,-2.65],[10.5,.16,.3]);for(const x of [-1.12,9.15])put(cube,timber,[x,2.55,-2.7],[.15,5.1,.23]);
  const rugMaterials={
    peach:painted('#e9cdb1','rug'),
    sage:painted('#aebca2','rug'),
    moon:painted('#8f9caa','rug')
  };
  const rug=put(new T.CircleGeometry(1,96),rugMaterials.peach,[6.3,.019,4.35],[4.3,3.25,1]);rug.rotation.x=-Math.PI/2;rug.castShadow=false;
  const fringe=new T.InstancedMesh(cube,linen,100),dummy=new T.Object3D();
  for(let i=0;i<100;i++){const a=i/100*Math.PI*2;dummy.position.set( 6.3+Math.cos(a)*4.32,.019,4.35+Math.sin(a)*3.27);dummy.rotation.set(0,-a,0);dummy.scale.set(.09,.009,.014);dummy.updateMatrix();fringe.setMatrixAt(i,dummy.matrix);}scene.add(fringe);
  const contact=softShadow(4.5,.28);contact.position.set(0,.031,.26);contact.scale.y=.73;scene.add(contact);
  const windowStart=scene.children.length;
  // Arched painted view: layered hills, framed by real curved geometry.
  put(archGeometry(2.3,2.45,.12),timber,[-2.65,1.35,-2.72]);
  const sky=new T.MeshBasicMaterial({color:'#d8e5d8'});
  put(archGeometry(2.08,2.24,.025),sky,[-2.65,1.43,-2.56]).castShadow=false;
  const skyOrb=new T.MeshBasicMaterial({color:'#fff0bd'});put(ball,skyOrb,[-3.02,2.95,-2.49],[.22,.22,.035]).castShadow=false;
  const hills=[];for(const [x,y,sx,sy,color] of [[-3,1.75,.6,.32,'#afc7ad'],[-2.25,1.75,.57,.42,'#9ab99f'],[-2.63,1.55,.85,.25,'#84a891']]){const material=new T.MeshBasicMaterial({color});hills.push({material,base:material.color.clone()});put(ball,material,[x,y,-2.48],[sx,sy,.018]).castShadow=false;}
  put(cube,cream,[-2.65,2.46,-2.39],[.065,1.96,.08]);put(cube,cream,[-2.65,2.35,-2.39],[2.09,.065,.08]);
  put(cube,timber,[-2.65,1.31,-2.35],[2.52,.13,.6]);
  // Curved, hemmed linen folds rather than flat curtain blocks.
  for(const side of [-1,1]){
    const g=new T.PlaneGeometry(.58,2.46,20,26),p=g.attributes.position;
    for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),f=(y+1.23)/2.46;p.setXYZ(i,x+side*Math.sin(f*Math.PI)*.12,y,Math.sin((x+.29)*Math.PI*12)*.055);}
    g.computeVertexNormals();const cloth=linen.clone();cloth.side=T.DoubleSide;
    put(g,cloth,[-2.65+side*1.16,2.45,-2.25]);
  }
  put(cube,dark,[-2.65,3.74,-2.26],[2.92,.045,.045]);
  const windowGroup=new T.Group();
  for(const o of scene.children.slice(windowStart)){o.position.x+=2.65;o.position.z+=2.72;windowGroup.add(o);}
  windowGroup.position.set(-1.05,0,1.7);windowGroup.rotation.y=Math.PI/2;windowGroup.scale.set(1.7,1.2,1);scene.add(windowGroup);
  put(cube,plaster,[-1.22,2.55,2],[.15,5.1,10]);put(cube,sage,[-1.12,.57,2],[.12,1.14,10]);put(cube,cream,[-1.01,1.16,2],[.18,.07,10]);
  put(cube,dark,[-1.01,.075,2],[.18,.15,10]);
  put(cube,timber,[-1.03,2.55,-2.69],[.25,5.1,.3]);
  put(cube,dark,[-1.03,5.02,2],[.3,.16,10]);
  // Broad translucent painted light pools are inexpensive and deliberately soft.
  const patchGeo=new T.PlaneGeometry(2.2,2.7),patchMat=new T.MeshBasicMaterial({color:'#ffdfa0',transparent:true,opacity:.12,depthWrite:false});
  const patch=put(patchGeo,patchMat,[-2.05,.012,.2]);patch.rotation.set(-Math.PI/2,0,-.38);patch.castShadow=false;
  for(const x of [-.52,.52]){const p=put(new T.PlaneGeometry(.92,1.18),patchMat,[-2.05+x,.014,.2]);p.rotation.set(-Math.PI/2,0,-.38);p.castShadow=false;}
  const exit=new T.Group();scene.add(exit);
  const frame=put(archGeometry(1.4,2.87,.16),cream,[0,0,0],[1,1,1],exit);
  const door=put(archGeometry(1.17,2.66,.1),timber,[0,.06,.17],[1,1,1],exit);door.userData.activate=onExit;
  const panel=put(archGeometry(.94,2.35,.025),sage,[0,.17,.295],[1,1,1],exit);panel.userData.activate=onExit;
  for(const x of [-.31,0,.31])put(cube,sage,[x,1.17,.34],[.016,1.78,.018],exit);
  const knob=put(ball,painted('#dab377'),[-.36,1.24,.41],[.065,.065,.065],exit);knob.userData.activate=onExit;
  function label(text,width,parent=scene){
    const c=document.createElement('canvas');c.width=768;c.height=192;const ctx=c.getContext('2d');ctx.fillStyle='#ecdec3';ctx.fillRect(0,0,768,192);ctx.strokeStyle='#bea783';ctx.lineWidth=7;ctx.strokeRect(13,13,742,166);ctx.fillStyle='#6c6755';ctx.textBaseline='middle';ctx.textAlign='center';ctx.font='54px sans-serif';ctx.fillText(text,384,96,710);
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
    const m=new T.Mesh(new T.PlaneGeometry(width,width/4),new T.MeshStandardMaterial({map:t,roughness:1}));parent.add(m);return m;
  }
  const exitLabel=label('去庄园 →',.99,exit);exitLabel.position.set(0,2.16,.365);exitLabel.userData.activate=onExit;
  const title=label('有你在，就是好天气',2.05);title.position.set(.05,3.35,-2.71);scene.remove(title);title.geometry.dispose();title.material.map.dispose();title.material.dispose();
  const shelfStart=scene.children.length;
  // A small picture rail with a sun print, books and a hand-thrown vase.
  put(cube,timber,[.1,2.65,-2.54],[2.1,.095,.38]);
  const bookColors=['#bfc2a7','#a7b5a0','#d4c8aa'];
  for(let i=0;i<5;i++){const b=put(cube,painted(bookColors[i%3],'fabric'),[-.75+i*.13,2.87,-2.51],[.1,.34+(i%2)*.09,.2]);b.rotation.z=i===4?-.13:0;}
  put(new T.CylinderGeometry(.11,.16,.29,20),terracotta,[.78,2.83,-2.5]);put(ball,leafMat,[.78,3.09,-2.5],[.16,.2,.1]);
  const shelfGroup=new T.Group();for(const o of scene.children.slice(shelfStart))shelfGroup.add(o);shelfGroup.position.set(4,.35,0);shelfGroup.visible=false;scene.add(shelfGroup);
  // Reuse the room's timber and box geometry for the reference layout's storage zones.
  const bookcase=new T.Group();scene.add(bookcase);bookcase.position.set(-.6,0,1.7);bookcase.rotation.y=Math.PI/2;bookcase.scale.set(1.8,1.45,1);
  put(cube,timber,[0,.67,-.22],[1.25,1.34,.05],bookcase);
  for(const x of [-.62,.62])put(cube,timber,[x,.67,0],[.09,1.34,.46],bookcase);
  for(const y of [.08,.69,1.34])put(cube,timber,[0,y,0],[1.32,.08,.46],bookcase);
  for(let i=0;i<7;i++)put(cube,painted(bookColors[i%3],'fabric'),[-.48+i*.14,.38,.02],[.1,.49,.28],bookcase);
  for(let i=0;i<4;i++)put(cube,painted(bookColors[i%3],'fabric'),[-.44+i*.16,1.02,.02],[.12,.51,.28],bookcase);
  const sideboard=new T.Group();scene.add(sideboard);sideboard.position.set(4.5,0,-2.3);sideboard.scale.set(1.25,1.45,1);
  put(cube,timber,[0,.59,0],[1.95,1.18,.66],sideboard);
  for(const x of [-.47,.47]){put(cube,cream,[x,.58,.35],[.91,1.03,.045],sideboard);put(ball,dark,[x*.24,.61,.405],[.035,.035,.035],sideboard);}
  put(cube,timber,[0,1.2,0],[2.09,.08,.76],sideboard);
  const plants=[];
  for(const side of [-1,1]){
    const plant=new T.Group();scene.add(plant);plants.push(plant);
    put(new T.CylinderGeometry(.25,.17,.42,24),side<0?terracotta:cream,[0,.21,0],[1,1,1],plant);
    put(new T.TorusGeometry(.235,.035,8,24),side<0?terracotta:cream,[0,.42,0],[1,1,1],plant).rotation.x=-Math.PI/2;
    put(new T.CylinderGeometry(.014,.024,1.06,8),leafMat,[0,.94,0],[1,1,1],plant);
    for(let i=0;i<9;i++){
      const a=i*2.4,leaf=put(ball,leafMat,[Math.cos(a)*.18,.56+i*.11,Math.sin(a)*.1],[.24,.035,.1],plant);leaf.rotation.set(.15, -a,Math.cos(a)*.48);
    }
    const shadow=softShadow(.9,.18);shadow.position.y=.012;plant.add(shadow);
  }
  // A tiny dining corner. The food itself is the menu, so the room stays fully diegetic.
  const table=new T.Group();scene.add(table);table.position.set(8.22,0,3.37);table.scale.set(1.35,.92,1.35);
  put(cube,timber,[0,.72,0],[1.65,.13,.86],table);
  for(const x of [-.65,.65])for(const z of [-.31,.31])put(cube,dark,[x,.35,z],[.09,.7,.09],table);
  const chair=new T.Group();scene.add(chair);chair.position.set(.75,0,4.7);chair.scale.setScalar(1.2);chair.rotation.y=Math.PI/2;
  put(cube,timber,[0,.42,0],[.72,.12,.65],chair);
  put(cube,timber,[0,.92,-.27],[.72,.92,.1],chair);
  for(const x of [-.27,.27])for(const z of [-.23,.23])put(cube,dark,[x,.2,z],[.07,.4,.07],chair);
  const plate=put(new T.CylinderGeometry(.28,.31,.055,28),cream,[0,.82,0],[1,1,1],table);
  const foodTargets=[];
  const cakeBase=put(new T.CylinderGeometry(.26,.28,.035,32),cream,[-.1,.84,0],[1,1,1],table);
  for(let i=0;i<5;i++)put(ball,painted('#b7814d'),[-.1+Math.cos(i*2.4)*.12,.9,Math.sin(i*2.4)*.1],[.065,.065,.065],table);
  cakeBase.userData.lifeChoice='food:cake';cakeBase.userData.activate=()=>onRoomChoice({kind:'food',value:'cake',spot:[6.5,.025,3.5]});foodTargets.push(cakeBase);
  const milk=put(new T.CylinderGeometry(.13,.16,.35,20),cream,[-.57,1,0],[1,1,1],table);
  put(new T.TorusGeometry(.095,.025,8,16),cream,[-.4,1.02,0],[1,1,1],table).rotation.y=Math.PI/2;
  milk.userData.lifeChoice='food:milk';milk.userData.activate=()=>onRoomChoice({kind:'food',value:'milk',spot:[6.5,.025,3.5]});foodTargets.push(milk);
  const fruit=put(new T.CylinderGeometry(.19,.13,.14,32),terracotta,[.48,.88,0],[1,1,1],table);
  fruit.userData.lifeChoice='food:berries';fruit.userData.activate=()=>onRoomChoice({kind:'food',value:'berries',spot:[6.5,.025,3.5]});foodTargets.push(fruit);
  for(let i=0;i<6;i++)put(ball,painted('#52637d'),[.48+Math.cos(i*2.4)*.11,.99+(i%2)*.02,Math.sin(i*2.4)*.08],[.065,.065,.065],table);
  const tableLabel=label('点心桌',.72,table);tableLabel.position.set(0,1.42,-.12);tableLabel.visible=false;

  // Open wardrobe with three deliberately simple accessories.
  const wardrobe=new T.Group();scene.add(wardrobe);wardrobe.position.set(7.4,0,-2.1);wardrobe.scale.set(1.5,1.46,1.1);
  put(cube,dark,[0,1.35,0],[1.45,2.7,.55],wardrobe);
  put(cube,cream,[0,1.35,.31],[1.18,2.38,.08],wardrobe);
  put(cube,timber,[-.76,1.35,.5],[.26,2.65,.08],wardrobe).rotation.y=-.48;
  put(cube,timber,[.76,1.35,.5],[.26,2.65,.08],wardrobe).rotation.y=.48;
  put(new T.CylinderGeometry(.025,.025,1.03,10),dark,[0,2.15,.48],[1,1,1],wardrobe).rotation.z=Math.PI/2;
  const outfitTargets=[];
  const scarfMaterial=painted('#bd756d','fabric');
  put(new T.TorusGeometry(.22,.055,8,28),scarfMaterial,[-.36,1.78,.5],[1,1,1],wardrobe);
  const scarf=put(ball,scarfMaterial,[-.36,1.78,.5],[.12,.12,.07],wardrobe);
  scarf.visible=false;scarf.userData.lifeChoice='outfit:scarf';scarf.userData.activate=()=>onRoomChoice({kind:'outfit',value:'scarf'});outfitTargets.push(scarf);
  const bow=new T.Group();bow.visible=false;wardrobe.add(bow);bow.position.set(0,1.55,.51);
  const bowHit=put(ball,painted('#d8b56f','fabric'),[0,0,0],[.13,.1,.07],bow);
  put(ball,bowHit.material,[-.14,0,0],[.18,.11,.07],bow);put(ball,bowHit.material,[.14,0,0],[.18,.11,.07],bow);
  bowHit.userData.lifeChoice='outfit:bow';bowHit.userData.activate=()=>onRoomChoice({kind:'outfit',value:'bow'});outfitTargets.push(bowHit);
  const cape=put(new T.PlaneGeometry(.46,.62,4,5),painted('#7e9b89','fabric'),[.37,1.45,.5],[1,1,1],wardrobe);
  cape.visible=false;cape.material.side=T.DoubleSide;cape.userData.lifeChoice='outfit:cape';cape.userData.activate=()=>onRoomChoice({kind:'outfit',value:'cape'});outfitTargets.push(cape);
  const wardrobeLabel=label('小衣橱',.78,wardrobe);wardrobeLabel.position.set(0,2.55,.48);wardrobeLabel.visible=false;

  // Rolled rug samples sit beside the wardrobe and change the central rug immediately.
  const rugTargets=[];const rugColors={peach:'#d8a58e',sage:'#91aa92',moon:'#75859a'};
  for(const [i,key] of ['peach','sage','moon'].entries()){
    const roll=put(new T.CylinderGeometry(.11,.11,.42,20),painted(rugColors[key],'rug'),[-.37+i*.37,.48,.5],[1,1,1],wardrobe);
    roll.userData.lifeChoice='rug:'+key;roll.userData.activate=()=>onRoomChoice({kind:'rug',value:key});rugTargets.push(roll);
  }
  rugTargets.forEach(o=>o.visible=false);
  const rugLabel=label('地毯',.5,wardrobe);rugLabel.position.set(0,.86,.5);rugLabel.visible=false;
  const bowl=put(new T.TorusGeometry(.27,.05,10,32),cream,[7.97,.105,4.22]);bowl.rotation.x=-Math.PI/2;bowl.userData.activate=()=>onAction('feed');
  put(new T.CylinderGeometry(.27,.2,.1,24),terracotta,[7.97,.05,4.22]);
  const berries=new T.InstancedMesh(ball,painted('#bb7e56'),7);
  for(let i=0;i<7;i++){dummy.position.set(7.97+Math.cos(i*2)*.12,.11,4.22+Math.sin(i*2)*.12);dummy.scale.setScalar(.065);dummy.rotation.set(0,0,0);dummy.updateMatrix();berries.setMatrixAt(i,dummy.matrix);}scene.add(berries);
  const lampStart=scene.children.length;
  put(cube,timber,[-3.95,1.05,-1.1],[.9,.12,.65]);for(const x of [-4.28,-3.62])put(cube,dark,[x,.5,-1.1],[.065,.95,.065]);
  const shade=painted('#f3d9a6','fabric');shade.emissive.set('#efb666');shade.emissiveIntensity=.16;
  put(new T.CylinderGeometry(.24,.38,.46,32),shade,[-3.95,1.87,-1.1]);put(new T.CylinderGeometry(.025,.025,.62,12),dark,[-3.95,1.44,-1.1]);put(ball,dark,[-3.95,1.14,-1.1],[.19,.045,.19]);
  const lamp=new T.PointLight('#ffd394',2.5,4,2);lamp.position.set(-3.95,1.7,-.85);scene.add(lamp);
  const lampGroup=new T.Group();for(const o of scene.children.slice(lampStart)){o.position.x+=3.95;o.position.z+=1.1;lampGroup.add(o);}lampGroup.position.set(-.55,0,4.7);lampGroup.scale.set(3.5,1,1.8);lampGroup.rotation.y=Math.PI/2;lampGroup.traverse(o=>{if(o.isMesh&&['CylinderGeometry','SphereGeometry'].includes(o.geometry.type)){o.scale.x/=3.5;o.scale.z/=1.8;}});scene.add(lampGroup);
  const referenceTargets=addReferenceProps(scene,lampGroup,sideboard,wardrobe,onAction);
  const targets=[door,panel,knob,exitLabel,bowl,...referenceTargets,...modelTargets,...foodTargets,...outfitTargets,...rugTargets];
  batchStatic(scene,targets);
  const spots={dine:new T.Vector3(6.5,.025,3.5),rug:new T.Vector3(4.34,.025,4.24),cushion:new T.Vector3(2.2,.025,4.2),window:new T.Vector3(.25,.025,.6)};
  function setLivingState(state={}){
    const key=state.room?.rug in rugMaterials?state.room.rug:'peach';
    if(rug.material!==rugMaterials[key])rug.material=rugMaterials[key];
    rugTargets.forEach(o=>o.scale.y=o.userData.activate&&key===['peach','sage','moon'][rugTargets.indexOf(o)]?1.12:1);
  }
  setLivingState(livingState);
  let roomAspect=1,viewBlend=0;
  const focus=new T.Vector3(),offset=new T.Vector3();
  function updateCamera(blend=0,pet){
    viewBlend=blend;const h=T.MathUtils.lerp(Math.max(7.5,13.5/roomAspect),Math.max(2.8,2.65/roomAspect),blend);
    camera.left=-h*roomAspect/2;camera.right=h*roomAspect/2;camera.top=h/2;camera.bottom=-h/2;
    focus.set(2.06,.68,.1);if(pet)focus.lerp(new T.Vector3(pet.position.x,pet.position.y+.82,pet.position.z),blend);
    offset.set(10,4.6,12.5).lerp(new T.Vector3(0,1.3,10),blend);offset.multiplyScalar(Math.max(1,h/7.5));camera.position.copy(focus).add(offset);camera.lookAt(focus);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
  }
  function resize(width,height){roomAspect=width/height;exit.position.set(.8,0,-2.66);exit.scale.set(1.6,1.1,1);plants[0].position.set(-.85,1.94,1.7);plants[0].scale.setScalar(.35);plants[1].position.set(8.65,0,-1.2);updateCamera(viewBlend);}
  return {scene,camera,targets,updateCamera,resize,exit,door,spots,setLivingState,lighting:{ambient,sun,fill,sky,skyOrb,hills,shade,lamp,patchMat}};
}
