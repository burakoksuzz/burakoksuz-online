import {useEffect, useRef, useState} from 'react';
import * as T from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {ArrowLeft, MoveHorizontal, RotateCcw} from 'lucide-react';
import './cinematic.css';

const initialAngle = -.23;
type Frame = 'bust'|'face';

export default function Cinematic(){
  const canvas = useRef<HTMLCanvasElement>(null);
  const framing = useRef<Frame>('bust');
  const rotation = useRef({yaw:initialAngle,pitch:0});
  const refresh = useRef<()=>void>(()=>{});
  const [frame,setFrame] = useState<Frame>('bust');
  const [status,setStatus] = useState<'loading'|'ready'|'failed'>('loading');
  function select(value:Frame){
    framing.current=value;setFrame(value);refresh.current();
  }
  function reset(){
    rotation.current={yaw:initialAngle,pitch:0};select('bust');
  }
  useEffect(()=>{
    document.title='Burak Öksüz — Oyun sinematiği';
    const el=canvas.current;
    if(!el)return;
    let renderer:T.WebGLRenderer;
    try{renderer=new T.WebGLRenderer({canvas:el,alpha:true,antialias:true,powerPreference:'low-power'});}
    catch{setStatus('failed');return;}
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));
    renderer.setClearColor(0x0,0);
    renderer.outputColorSpace=T.SRGBColorSpace;
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.05;
    const scene=new T.Scene(),rig=new T.Group();
    scene.add(rig);
    scene.add(new T.HemisphereLight(0xf3ede4,0x627388,1.06));
    const key=(color:number,power:number,pos:[number,number,number])=>{
      const l=new T.DirectionalLight(color,power);l.position.set(...pos);scene.add(l);
    };
    key(0xffdcbb,2.15,[-4,3,4]);
    key(0x86b8df,.85,[3,1,2]);
    key(0x91d9ff,3.9,[3,2,-3]);
    key(0xffa26c,2.1,[-3,1,-2]);
    const camera=new T.OrthographicCamera(-2,2,2,-2,.1,40);
    let half=3.24,center=-1.28,ticket=0,disposed=false,loaded=false;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    let aspect=1,prev=0;
    rig.rotation.y=motion.matches?initialAngle:initialAngle-.36;
    function draw(ms:number){
      ticket=0;if(!loaded||disposed||document.hidden)return;
      const {yaw,pitch}=rotation.current,close=framing.current==='face';
      const goalHalf=close?1.85:2.98,goalCenter=close?.08:-1.08;
      const blend=motion.matches?1:1-Math.exp(-Math.min((ms-prev)/1000,.09)*14);
      prev=ms;
      half=T.MathUtils.lerp(half,goalHalf,blend);center=T.MathUtils.lerp(center,goalCenter,blend);
      rig.rotation.y=T.MathUtils.lerp(rig.rotation.y,yaw,blend);rig.rotation.x=T.MathUtils.lerp(rig.rotation.x,pitch,blend);
      camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;
      camera.position.set(0,center,10);camera.lookAt(0,center,0);camera.updateProjectionMatrix();
      renderer.render(scene,camera);
      if(Math.abs(rig.rotation.y-yaw)+Math.abs(rig.rotation.x-pitch)+Math.abs(half-goalHalf)+Math.abs(center-goalCenter)>.001)wake();
    }
    function wake(){if(!ticket&&!disposed&&!document.hidden)ticket=requestAnimationFrame(draw);}
    refresh.current=wake;
    function resize(){
      if(!el)return;
      const {clientWidth:w,clientHeight:h}=el;if(!w||!h)return;
      aspect=w/h;renderer.setSize(w,h,false);wake();
    }
    function disposeModel(model:T.Object3D){
      model.traverse(node=>{
        if(!(node instanceof T.Mesh))return;
        node.geometry.dispose();
        for(const mat of [node.material].flat()){mat.map?.dispose();mat.dispose();}
      });
    }
    const load=new GLTFLoader();
    load.load('/models/burak.glb',g=>{
      if(disposed){disposeModel(g.scene);return;}
      rig.add(g.scene);loaded=true;setStatus('ready');resize();
    },undefined,()=>{if(!disposed)setStatus('failed');});
    let grab:{x:number,y:number,startYaw:number,startPitch:number,id:number}|null=null;
    function down(e:PointerEvent){
      if(!el||e.button!==0||grab)return;
      grab={x:e.clientX,y:e.clientY,startYaw:rotation.current.yaw,startPitch:rotation.current.pitch,id:e.pointerId};
      el.setPointerCapture(e.pointerId);
    }
    function move(e:PointerEvent){
      if(!grab||e.pointerId!==grab.id)return;
      rotation.current={yaw:grab.startYaw+(e.clientX-grab.x)*.009,pitch:T.MathUtils.clamp(grab.startPitch+(e.clientY-grab.y)*.004,-.27,.28)};
      wake();
    }
    function up(e:PointerEvent){if(grab?.id===e.pointerId)grab=null;}
    function keydown(e:KeyboardEvent){
      if(e.key==='ArrowLeft')rotation.current.yaw-=.18;
      else if(e.key==='ArrowRight')rotation.current.yaw+=.18;
      else if(e.key==='Home')reset();
      else return;
      e.preventDefault();wake();
    }
    const size=new ResizeObserver(resize);size.observe(el);resize();
    el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('lostpointercapture',up);
    el.addEventListener('keydown',keydown);document.addEventListener('visibilitychange',wake);
    return ()=>{
      disposed=true;size.disconnect();cancelAnimationFrame(ticket);refresh.current=()=>{};
      el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);el.removeEventListener('lostpointercapture',up);
      el.removeEventListener('keydown',keydown);document.removeEventListener('visibilitychange',wake);
      disposeModel(rig);renderer.dispose();
    };
  },[]);
  return <main className="cine">
    <div className="cine-top"><a href="/"><ArrowLeft size={16}/> Ana sayfa</a><span>3D karakter önizlemesi</span></div>
    <section className="cine-stage" aria-label="Etkileşimli karakter sahnesi">
      <div className="cine-title"><p>Oyun sinematiği</p><h1>Burak <em>Öksüz</em></h1></div>
      <div className="cine-view"><canvas ref={canvas} tabIndex={0} aria-label="Burak Öksüz büstü. Sürükleyerek veya sağ ve sol ok tuşlarıyla döndür. Home ile başlangıç açısına dön."/>
      {status!=='ready'&&<p role="status">{status==='loading'?'Model yükleniyor…':'3D sahne açılamadı. WebGL destekleyen bir tarayıcıda tekrar deneyebilirsin.'}</p>}</div>
    </section>
    <div className="cine-tools"><span className="cine-hint"><MoveHorizontal size={19}/> Sürükleyerek döndür</span><div role="group" aria-label="Kamera kadrajı">
    <button aria-pressed={frame==='bust'} onClick={()=>select('bust')}>Büst</button><button aria-pressed={frame==='face'} onClick={()=>select('face')}>Yakın plan</button></div>
    <button className="cine-reset" onClick={reset} aria-label="Başlangıç açısına ve kadrajına dön" title="Görünümü sıfırla"><RotateCcw size={18}/></button></div>
  </main>;
}
