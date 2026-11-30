import {RoundedBoxGeometry} from './pet-rounded-box.js';
import * as T from '../vendor/three/package/build/three.module.js';
import {painted} from './pet-art.js?v=reference16';

// All props are real scene geometry; the reference is never used as a backdrop.
export function addReferenceProps(scene,desk,cabinet,wardrobe,onAction){
  const wood=painted('#bd9468','wood'),sage=painted('#87916b','fabric'),ivory=painted('#efe3c7'),clay=painted('#b9825b'),leaf=painted('#7c9160'),ink=painted('#4d4b41');
  const box=new RoundedBoxGeometry(1,1,1,3,.025),sphere=new T.SphereGeometry(1,32,20);
  const mesh=(g,m,p,s=[1,1,1],parent=scene)=>{const o=new T.Mesh(g,m);o.position.set(...p);o.scale.set(...s);o.castShadow=o.receiveShadow=true;parent.add(o);return o;};
  const cylinder=(r,h,m,p,parent=scene)=>mesh(new T.CylinderGeometry(r,r,h,32),m,p,[1,1,1],parent);
  const targets=[];
  const cushion=mesh(sphere,sage,[2.2,.23,4.2],[.93,.23,.77]);
  const seam=mesh(new T.TorusGeometry(1,.018,8,64),sage,[2.2,.22,4.2],[.92,.76,1]);seam.rotation.x=Math.PI/2;
  mesh(sphere,sage,[2.2,.445,4.2],[.055,.02,.055]);cushion.userData.activate=()=>onAction('sleep');targets.push(cushion);
  const shadow=mesh(new T.CircleGeometry(.95,64),new T.MeshBasicMaterial({color:'#7a654a',transparent:true,opacity:.13,depthWrite:false}),[2.2,.012,4.2]);shadow.rotation.x=-Math.PI/2;
  // Local axes follow the left wall, matching the desk model's orientation.
  const props=new T.Group();scene.add(props);props.position.copy(desk.position);props.rotation.copy(desk.rotation);
  mesh(box,wood,[-.55,1.19,0],[.47,.3,.2],props);
  mesh(new T.CircleGeometry(.095,32),ink,[-.62,1.2,.111],[1,1,1],props);
  mesh(sphere,ivory,[-.39,1.2,.12],[.03,.03,.018],props);
  cylinder(.12,.025,wood,[-1.15,1.12,0],props);cylinder(.12,.025,wood,[-1.15,1.51,0],props);
  mesh(new T.CylinderGeometry(.045,.10,.18,24),ivory,[-1.15,1.23,0],[1,1,1],props);
  mesh(new T.CylinderGeometry(.10,.045,.18,24),ivory,[-1.15,1.41,0],[1,1,1],props);
  for(const x of [-1.24,-1.06])cylinder(.012,.39,wood,[x,1.31,0],props);
  const clock=cylinder(.17,.06,wood,[.01,1.3,0],props);clock.rotation.x=Math.PI/2;
  const face=mesh(new T.CircleGeometry(.15,40),ivory,[.01,1.3,.04],[1,1,1],props);
  mesh(box,ink,[.01,1.35,.045],[.01,.1,.01],props);
  const hand=mesh(box,ink,[.055,1.3,.045],[.1,.009,.01],props);hand.rotation.z=.15;
  mesh(box,ivory,[-.58,1.14,.28],[.56,.035,.32],props).rotation.y=.08;
  for(let i=0;i<5;i++)mesh(box,ink,[-.58,1.16,.2+i*.035],[.4,.002,.003],props);
  const board=mesh(box,wood,[-.93,1.31,-.12],[.25,.42,.03],props);board.rotation.x=-.12;
  mesh(box,ivory,[-.93,1.32,-.095],[.19,.34,.008],props).rotation.x=-.12;
  // A seedling, a flower and a glass-like cookie jar on the sideboard.
  const top=1.25;
  cylinder(.15,.06,clay,[-.65,top+.06,0],cabinet);
  for(const sign of [-1,1])mesh(sphere,leaf,[-.65+sign*.08,top+.19,0],[.14,.035,.055],cabinet).rotation.z=sign*.35;
  mesh(new T.CylinderGeometry(.07,.11,.22,32),ivory,[0,top+.15,0],[1,1,1],cabinet);
  cylinder(.01,.25,leaf,[0,top+.36,0],cabinet);
  for(let i=0;i<5;i++){const a=i*Math.PI*2/5;mesh(sphere,ivory,[Math.cos(a)*.06,top+.49+Math.sin(a)*.06,0],[.045,.045,.024],cabinet);}
  mesh(sphere,clay,[0,top+.49,.028],[.035,.035,.025],cabinet);
  const glass=new T.MeshStandardMaterial({color:'#e1d9bb',transparent:true,opacity:.22,roughness:.18,depthWrite:false});
  cylinder(.12,.30,glass,[.61,top+.18,0],cabinet);cylinder(.13,.035,wood,[.61,top+.35,0],cabinet);
  for(let i=0;i<9;i++)mesh(sphere,clay,[.61+Math.sin(i*2.4)*.066,top+.05+(i%4)*.06,Math.cos(i*2.4)*.055],[.037,.034,.025],cabinet);
  const mat=mesh(box,sage,[.8,.015,-1.82],[1.85,.025,.66]);
  // Framed wall art is painted locally, without external assets or fonts.
  function picture(x,y,size,flowers){
    const c=document.createElement('canvas');c.width=256;c.height=320;const ctx=c.getContext('2d');
    ctx.fillStyle='#b9c1a4';ctx.fillRect(0,0,256,320);ctx.fillStyle='#819978';ctx.beginPath();ctx.ellipse(120,250,160,130,0,0,7);ctx.fill();
    if(flowers){for(let i=0;i<20;i++){const px=(i*71)%250,py=55+(i*37)%180;ctx.fillStyle='#e8c9a8';ctx.beginPath();ctx.arc(px,py,7,0,7);ctx.fill();}}
    ctx.fillStyle='#353735';ctx.beginPath();ctx.ellipse(160,222,54,59,0,0,7);ctx.fill();ctx.fillStyle='#f8edd6';for(const px of [145,169]){ctx.beginPath();ctx.ellipse(px,208,7,10,0,0,7);ctx.fill();}
    if(!flowers){ctx.fillStyle='#cfac78';ctx.beginPath();ctx.ellipse(70,225,28,44,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(57,172,9,35,-.15,0,7);ctx.ellipse(82,174,9,35,.15,0,7);ctx.fill();}
    mesh(box,wood,[x,y,-2.69],[size,size*1.25,.075]);const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
    mesh(new T.PlaneGeometry(size*.83,size*1.05),new T.MeshStandardMaterial({map:tex,roughness:1}),[x,y,-2.642]);
    const wire=new T.BufferGeometry().setFromPoints([new T.Vector3(x-size*.4,y+size*.625,-2.68),new T.Vector3(x,y+size*.83,-2.68),new T.Vector3(x+size*.4,y+size*.625,-2.68)]);scene.add(new T.Line(wire,new T.LineBasicMaterial({color:'#987a56'})));
  }
  picture(3.35,3.1,.68,false);picture(4.65,2.92,.64,true);
  // Draped garments retain depth and cast shadows inside the open wardrobe.
  for(const [i,color] of ['#b88672','#d4c2a0','#944b4c'].entries()){
    const hanger=new T.BufferGeometry().setFromPoints([new T.Vector3(-.34+i*.34,2.18,.42),new T.Vector3(-.49+i*.34,2.01,.42),new T.Vector3(-.19+i*.34,2.01,.42),new T.Vector3(-.34+i*.34,2.18,.42)]);wardrobe.add(new T.Line(hanger,new T.LineBasicMaterial({color:'#795b42'})));
    const g=new T.PlaneGeometry(.29,.93,12,18),p=g.attributes.position;for(let j=0;j<p.count;j++)p.setZ(j,Math.sin(p.getX(j)*38)*.022);g.computeVertexNormals();
    const cloth=painted(color,'fabric');cloth.side=T.DoubleSide;mesh(g,cloth,[-.34+i*.34,1.5,.45],[1,1,1],wardrobe);
  }
  cylinder(.20,.32,ivory,[.3,.22,.42],wardrobe);cylinder(.21,.035,wood,[.3,.40,.42],wardrobe);
  return targets;
}
