import * as T from 'three';

type Point = [number, number, number];
const pi = Math.PI;
const clamp = T.MathUtils.clamp;
const smooth = (a:number,b:number,v:number) => {const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const bump = (x:number,y:number,cx:number,cy:number,rx:number,ry:number) =>
  Math.exp(-(((x-cx)/rx)**2) - ((y-cy)/ry)**2);
const material = (color:string,roughness=.68) => new T.MeshStandardMaterial({color,roughness});
const skin = '#e2a581';
const profile = [
  [-1.35,.015,.04,.02],[-1.29,.32,.40,.07],[-1.12,.57,.63,.055],
  [-.85,.78,.76,.015],[-.48,.91,.84,.005],[-.1,1.015,.92,0],
  [.20,1.045,.96,-.02],[.62,1.03,.97,-.045],[.94,.97,.92,-.07],
  [1.22,.80,.79,-.09],[1.42,.51,.53,-.10],[1.54,.012,.02,-.10]
];
function section(y:number){
  const end=profile.length-1;
  let i=0;
  while(i<end-1 && y>profile[i+1][0])i++;
  const a=profile[i],b=profile[i+1],before=profile[Math.max(0,i-1)],after=profile[Math.min(end,i+2)];
  const dy=b[0]-a[0],t=clamp((y-a[0])/dy,0,1), t2=t*t,t3=t2*t;
  const get=(k:number)=>(2*t3-3*t2+1)*a[k]+(t3-2*t2+t)*dy*(b[k]-before[k])/(b[0]-before[0])+(-2*t3+3*t2)*b[k]+(t3-t2)*dy*(after[k]-a[k])/(after[0]-a[0]);
  return [get(1),get(2),get(3)];
}
function sculpt(x:number,y:number){
  const ax=Math.abs(x);
  return .275*bump(x,y,0,.06,.137,.47) + .305*bump(x,y,0,-.195,.18,.157)
    + .164*bump(ax,y,.154,-.25,.098,.090) - .045*bump(ax,y,.126,-.273,.046,.029)
    - .10*bump(ax,y,.426,.27,.32,.175) + .075*bump(ax,y,.42,.52,.35,.155)
    + .085*bump(ax,y,.59,-.12,.31,.23) + .083*bump(x,y,0,-.60,.5,.25)
    + .115*bump(x,y,0,-1.07,.40,.185) + .016*bump(ax,y,.068,-.41,.035,.09);
}
function surfaceZ(x:number,y:number){
  const [w,d,o]=section(y);
  const cos=Math.sqrt(Math.max(0,1-(x/w)**2));
  return o+d*cos**.79+sculpt(x,y)*smooth(.05,.55,cos);
}
function surface(u:number,y:number):Point{
  const [w,d,o]=section(y),c=Math.cos(u),x=w*Math.sin(u);
  return [x,y,o+d*Math.sign(c)*Math.abs(c)**.79+sculpt(x,y)*smooth(.05,.55,c)];
}
function patch(nx:number,ny:number,sample:(u:number,v:number)=>Point,paint?:(p:Point,u:number,v:number)=>T.Color){
  const coords:number[]=[],uv:number[]=[],colors:number[]=[],indices:number[]=[];
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
    const u=i/nx,v=j/ny,p=sample(u,v);
    coords.push(...p);uv.push(u,v);
    if(paint){const c=paint(p,u,v);colors.push(c.r,c.g,c.b)}
    if(i<nx&&j<ny){const a=j*(nx+1)+i,b=a+nx+1;indices.push(a,a+1,b,a+1,b+1,b)}
  }
  const geo=new T.BufferGeometry();geo.setIndex(indices);geo.setAttribute('position',new T.Float32BufferAttribute(coords,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(paint)geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geo.computeVertexNormals();return geo;
}
function ellipsoid(parent:T.Group,mat:T.Material,pos:Point,radii:Point){
  const m=new T.Mesh(new T.SphereGeometry(1,36,24),mat);
  m.position.set(...pos);m.scale.set(...radii);parent.add(m);return m;
}
function faceRibbon(parent:T.Group,mat:T.Material,curve:(t:number)=>[number,number],height:(t:number)=>number,depth:number,lift=.012){
  const geo=patch(64,14,(u,v)=>{
    const [x,mid]=curve(u),arc=Math.sin(pi*v),y=mid+(2*v-1)*height(u);
    return [x,y,surfaceZ(x,y)+lift+depth*arc*(.26+.74*Math.sin(pi*u))];
  });
  mat.side=T.DoubleSide;parent.add(new T.Mesh(geo,mat));
}
const skinBase=new T.Color(skin),blush=new T.Color('#d98f78'),beard=new T.Color('#352921');
function complexion(p:Point,u:number){
  const [x,y]=p,ax=Math.abs(x),theta=(u-.5)*2*pi,c=Math.cos(theta);
  const color=skinBase.clone().lerp(blush,.48*bump(ax,y,.65,-.085,.24,.21)+.28*bump(x,y,0,-.21,.16,.12));
  // The cheek line falls towards the chin, leaving bare skin beneath the mouth.
  const cheekEdge=-.91+.70*ax**1.9 + .53*smooth(.87,1,ax);
  const jaw=smooth(-.046,.053,cheekEdge-y);
  const soul=(1-smooth(.72,1.06,(x/.102)**2+((y+.825)/.064)**2+.52*(y+.825)/.064))*.95;
  const goatee=.49*bump(x,y,0,-1.035,.30,.19);
  const pigment=clamp(Math.max(jaw,goatee,soul),0,1)*smooth(-.68,.12,c);
  const grain=.5+.5*Math.sin(146*x+10*Math.sin(21*y))*Math.sin(177*y+5*Math.sin(37*x));
  return color.lerp(beard,pigment*(.895+.085*grain));
}
function hairline(theta:number){
  const a=Math.abs(theta),f=Math.cos(theta);
  return -.15+.98*smooth(-.10,.74,f)-.032*Math.cos(theta*4+.5)
    -.20*Math.exp(-(((a-1.13)/.14)**2))+.055*Math.sin(2.5*theta)*smooth(0,.7,f);
}
function haircut(head:T.Group){
  const hairMat=material('#30251f',.7);hairMat.vertexColors=true;
  const shell=patch(240,86,(u,v)=>{
    const theta=(u-.5)*2*pi,base=hairline(theta);
    const y=base+(1.538-base)*Math.sin(v*pi/2);
    const [x,,z]=surface(theta,y);
    const sweep=theta+v*.93+.18*Math.sin(v*pi);
    const ridges=(.5+.5*Math.cos(31*sweep+1.3*Math.sin(sweep*3)))**2;
    const fade=Math.sin(pi*v)**.65,front=smooth(-.38,.75,Math.cos(theta));
    const body=.019*smooth(0,.04,v)+fade*(.034+.020*ridges);
    return [x*(1+body)-.09*v*v,y+.085*v+.075*front*fade+.012*ridges*fade,z+(z+.12)*body];
  },(_,u,v)=>{
    const theta=(u-.5)*2*pi,sweep=theta+v*.93+.18*Math.sin(v*pi);
    const k=.71+.29*(.5+.5*Math.cos(31*sweep+1.3*Math.sin(sweep*3)));
    return new T.Color(k,k,k);
  });
  head.add(new T.Mesh(shell,hairMat));
}
function eye(head:T.Group,side:number){
  const cx=side*.414,cy=.225,cz=surfaceZ(cx,cy);
  const group=new T.Group();group.position.set(cx,cy,cz);head.add(group);
  const gaze=new T.Vector2();
  const white=material('#ffefdf',.31);
  white.onBeforeCompile=shader=>{
    shader.uniforms.gaze={value:gaze};
    shader.vertexShader='varying vec2 eyePoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n eyePoint=position.xy;');
    shader.fragmentShader='varying vec2 eyePoint;uniform vec2 gaze;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 p=eyePoint-gaze;float r=length(p);float a=atan(p.y,p.x);
      float spokes=.5+.5*sin(43.*a+31.*r)*sin(17.*a);
      vec3 iris=mix(vec3(.105,.044,.019),vec3(.33,.14,.048),spokes*(1.-smoothstep(.065,.122,r))+.22);
      iris=mix(iris,vec3(.032,.021,.017),smoothstep(.091,.117,r));
      vec3 pigment=mix(iris,vec3(.009,.007,.006),1.-smoothstep(.053,.060,r));
      diffuseColor.rgb=mix(diffuseColor.rgb,pigment,1.-smoothstep(.122,.128,r));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),.94*(1.-smoothstep(.012,.023,length(p-vec2(-.038,.052)))));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9),.73*(1.-smoothstep(.004,.011,length(p-vec2(.034,-.034)))));
    `);
  };
  function contours(u:number){
    const x=(u-.5)*.558,arc=Math.sin(pi*u)**.74,tilt=side*x*.10;
    return {x,arc,high:tilt+.137*arc,low:tilt-.093*arc};
  }
  const mesh=patch(70,24,(u,v)=>{
    const {x,arc,high,low}=contours(u),y=low+(high-low)*v;
    return [x,y,surfaceZ(cx+x,cy+y)-cz+.018+.076*arc*Math.sin(pi*v)];
  });
  group.add(new T.Mesh(mesh,white));
  const lash=material('#52382c');
  // Flush lids bridge the sclera into the sculpted eye sockets.
  for(const upper of [true,false]){
    const lidGeo=patch(68,14,(u,v)=>{
      const {x,arc,high,low}=contours(u);
      const edge=upper?high:low;
      const away=upper?v:1-v;
      const y=edge+(upper?1:-1)*away*arc*(upper?.079:.054);
      const fold=.016*Math.sin(pi*away)*arc+.02*(1-away);
      return [cx+x,cy+y,surfaceZ(cx+x,cy+y)+fold+.001];
    });
    head.add(new T.Mesh(lidGeo,material(upper?'#dca07e':'#dfa07f')));
  }
  const rimGeo=patch(70,8,(u,v)=>{
    const {x,high,arc}=contours(u),y=high+(v-.5)*.020*arc;
    return [x,y,surfaceZ(cx+x,cy+y)-cz+.022+.007*Math.sin(pi*v)];
  });
  group.add(new T.Mesh(rimGeo,lash));
  const movingLid=new T.Group();head.add(movingLid);
  faceRibbon(movingLid,lash,u=>{const {x}=contours(u);return [cx+x,cy+.010+side*x*.10]},u=>.016*Math.sin(pi*u),.012,.035);
  movingLid.visible=false;
  return {group,gaze,movingLid};
}
export function makeBurak(){
  const head=new T.Group();
  const complexionMat=material('#ffffff',.65);complexionMat.vertexColors=true;
  head.add(new T.Mesh(patch(208,150,(u,v)=>surface((u-.5)*2*pi,-1.35+2.89*v),complexion),complexionMat));
  const skinMat=material(skin),innerEar=material('#c98266'),hairMat=material('#392b22',.72);
  haircut(head);
  for(const s of [-1,1]){
    const ear=new T.Group();ear.position.set(s*1.008,-.035,-.02);ear.rotation.z=-s*.17;head.add(ear);
    ellipsoid(ear,skinMat,[s*.022,0,0],[.184,.290,.143]);
    ellipsoid(ear,innerEar,[s*.055,.022,.11],[.089,.165,.037]);
    ellipsoid(ear,skinMat,[s*.015,-.047,.145],[.052,.083,.026]);
    faceRibbon(head,hairMat,u=>[s*(.118+.63*u),.502+.121*Math.sin(pi*(u*.93))+.004*u],
      u=>.064*Math.sin(pi*u)**.51*(1.22-.56*u),.047,.026);
    faceRibbon(head,hairMat,u=>[s*(.006+.421*u),-.451+.036*Math.sin(pi*u)-.09*u*u],
      u=>.052*Math.sin(pi*u)**.44*(1.22-.44*u),.022,.008);
    faceRibbon(head,material('#925d4b'),u=>[s*(.098+.090*u),-.282+.014*Math.sin(pi*u)],
      u=>.012*Math.sin(pi*u),.001,.003);
  }
  const eyes=[eye(head,-1),eye(head,1)];
  // Build a recessed smiling opening, a continuous tooth band and two softly rolled lip edges.
  const mouth=new T.Group();head.add(mouth);
  const mouthCurve=(u:number)=>-.601+.079*(2*u-1)**2;
  const mouthArc=(u:number)=>Math.sin(pi*u)**.8;
  function mouthBand(mat:T.Material,start:(u:number)=>number,end:(u:number)=>number,offset:number,roll:number){
    const geo=patch(72,12,(u,v)=>{
      const x=(u-.5)*.764,y=T.MathUtils.lerp(start(u),end(u),v);
      return [x,y,surfaceZ(x,y)+offset+roll*Math.sin(v*pi)*mouthArc(u)];
    });mouth.add(new T.Mesh(geo,mat));
  }
  const top=(u:number)=>mouthCurve(u)+.026*mouthArc(u),bottom=(u:number)=>mouthCurve(u)-.076*mouthArc(u);
  mouthBand(material('#713b36'),bottom,top,.019,.005);
  mouthBand(material('#fff3e4',.4),u=>top(u)-.048*mouthArc(u),top,.028,.005);
  mouthBand(material('#bf7867'),top,u=>top(u)+(.027+.012*Math.sin(2*pi*u)**2)*mouthArc(u),.020,.027);
  mouthBand(material('#d78877'),u=>bottom(u)-.055*mouthArc(u),bottom,.020,.038);
  ellipsoid(head,material('#78513e'),[-.666,-.106,surfaceZ(-.666,-.106)+.006],[.019,.017,.009]);
  return {head,eyes};
}
