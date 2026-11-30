import * as T from '../vendor/three/package/build/three.module.js';

export class RoundedBoxGeometry extends T.ExtrudeGeometry {
  constructor(width=1,height=1,depth=1,segments=3,radius=.025){
    const x=width/2-radius,y=height/2-radius,shape=new T.Shape();
    shape.moveTo(-x,-y);shape.lineTo(x,-y);shape.lineTo(x,y);shape.lineTo(-x,y);shape.closePath();
    super(shape,{depth:depth-radius*2,bevelEnabled:true,bevelThickness:radius,bevelSize:radius,bevelSegments:segments,steps:1});
    this.translate(0,0,-depth/2+radius);
    this.computeVertexNormals();
  }
}
