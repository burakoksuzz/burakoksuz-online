import {useEffect,useRef,useState} from 'react';
import * as T from 'three';
import {makeBurak} from './burak-model';

export default function BurakPortrait(){
  const canvas=useRef<HTMLCanvasElement>(null);
  const [failed,fail]=useState(false);
  useEffect(()=>{
    const el=canvas.current;
    if(!el)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let renderer:T.WebGLRenderer;
    try{renderer=new T.WebGLRenderer({canvas:el,antialias:true,alpha:true,powerPreference:'low-power'});}
    catch{fail(true);return;}
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setClearColor(0x0,0);
    renderer.outputColorSpace=T.SRGBColorSpace;
    const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.1,24);
    camera.position.set(0,.065,6.5);camera.lookAt(0,.065,0);
    scene.add(new T.HemisphereLight(0xfff3e7,0xf3ccbd,1.62));
    function light(color:number,intensity:number,position:[number,number,number]){
      const lamp=new T.DirectionalLight(color,intensity);lamp.position.set(...position);scene.add(lamp);
    }
    light(0xfff0dd,2.05,[-3,4,5]);light(0xdce6ff,.69,[4,1,3]);light(0xffdeac,2.3,[2,3,-4]);
    const {head,eyes}=makeBurak();scene.add(head);
    const gaze=new T.Vector2(),start=new T.Vector2();
    let dragAngle=-.16,dragPitch=0,grabX=0,grabY=0,dragging=false,dragMoved=false;
    let winkTime=-10,raf=0,visible=true,previous=0;
    let nextBlink=performance.now()/1000+2.8;
    head.rotation.y=dragAngle;
    function resize(){
      if(!el)return;
      const {width,height}=el.getBoundingClientRect();
      if(!width||!height)return;
      renderer.setSize(el.clientWidth,el.clientHeight,false);camera.aspect=width/height;camera.updateProjectionMatrix();
    }
    function move(e:PointerEvent){
      if(!el||!visible)return;
      if(dragging && el.hasPointerCapture(e.pointerId)){
        const dx=e.clientX-start.x,dy=e.clientY-start.y;
        dragMoved ||= Math.abs(dx)+Math.abs(dy)>5;
        dragAngle=grabX+dx*.009;
        dragPitch=T.MathUtils.clamp(grabY+dy*.005,-.50,.50);
      }
      const rect=el.getBoundingClientRect();
      gaze.set(T.MathUtils.clamp((e.clientX-rect.left-rect.width*.5)/(rect.width*.7),-1,1),
               T.MathUtils.clamp((rect.top+rect.height*.5-e.clientY)/(rect.height*.72),-1,1));
    }
    function down(e:PointerEvent){
      if(!el||e.button!==0||dragging)return;
      dragging=true;dragMoved=false;start.set(e.clientX,e.clientY);grabX=dragAngle;grabY=dragPitch;
      el.setPointerCapture(e.pointerId);
    }
    function release(e:PointerEvent){
      if(!dragging||!el?.hasPointerCapture(e.pointerId))return;
      if(!dragMoved&&e.type==='pointerup')winkTime=performance.now()/1000;
      dragging=false;el.releasePointerCapture(e.pointerId);
    }
    function keys(e:KeyboardEvent){
      switch(e.key){
        case 'ArrowLeft':dragAngle-=.22;break;case 'ArrowRight':dragAngle+=.22;break;
        case 'Home':dragPitch=0;dragAngle=-.16;break;
        case ' ':case 'Enter':winkTime=performance.now()/1000;break;
        default:return;
      }
      e.preventDefault();
    }
    function draw(ms:number){
      raf=0;
      if(document.hidden||!visible)return;
      const t=ms/1000,dt=Math.min(.06,(ms-previous)/1000);previous=ms;
      const ease=reduced.matches?1:1-Math.exp(-dt*12);
      head.rotation.y+=(dragAngle+(reduced.matches?0:gaze.x*.17)-head.rotation.y)*ease;
      head.rotation.x+=(dragPitch-(reduced.matches?0:gaze.y*.085)-head.rotation.x)*ease;
      head.rotation.z=reduced.matches?0:.018*Math.sin(t*.83);
      head.position.y=reduced.matches?0:.022*Math.sin(t*1.2);
      if(t>nextBlink+.24)nextBlink=t+3+Math.random()*2.6;
      const closure=(elapsed:number,duration:number)=>elapsed>=0&&elapsed<duration?Math.sin(elapsed/duration*Math.PI)**1.18:0;
      for(let i=0;i<eyes.length;i++){
        const eye=eyes[i];
        const blink=Math.max(reduced.matches?0:closure(t-nextBlink,.22),i===1?closure(t-winkTime,.5):0);
        eye.group.scale.y=1-.96*blink;eye.movingLid.visible=blink>.89;
        eye.gaze.x+=(gaze.x*.052-eye.gaze.x)*ease;
        eye.gaze.y+=(gaze.y*.029-eye.gaze.y)*ease;
      }
      renderer.render(scene,camera);
      raf=requestAnimationFrame(draw);
    }
    function resume(){
      if(raf)cancelAnimationFrame(raf);
      raf=0;if(!visible||document.hidden)return;
      previous=performance.now();raf=requestAnimationFrame(draw);
    }
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()});
    const size=new ResizeObserver(resize);size.observe(el);resize();observer.observe(el);
    window.addEventListener('pointermove',move,{passive:true});
    el.addEventListener('pointerdown',down);el.addEventListener('pointerup',release);el.addEventListener('pointercancel',release);
    el.addEventListener('keydown',keys);document.addEventListener('visibilitychange',resume);resume();
    return ()=>{
      cancelAnimationFrame(raf);observer.disconnect();size.disconnect();
      window.removeEventListener('pointermove',move);el.removeEventListener('pointerdown',down);el.removeEventListener('pointerup',release);
      el.removeEventListener('pointercancel',release);el.removeEventListener('keydown',keys);document.removeEventListener('visibilitychange',resume);
      const materials=new Set<T.Material>();
      head.traverse(obj=>{if(obj instanceof T.Mesh){obj.geometry.dispose();for(const mat of [obj.material].flat())materials.add(mat)}});
      materials.forEach(m=>m.dispose());renderer.dispose();
    };
  },[]);
  return <figure className="live-head">
    {failed?<p className="head-unavailable">3D portreyi görmek için WebGL destekleyen bir tarayıcı kullan.</p>:
    <canvas ref={canvas} tabIndex={0} aria-label="Burak Öksüz’ün üç boyutlu avatarı. Ok tuşlarıyla döndür, Enter ile göz kırptır, Home ile öne döndür."/>}
    {!failed&&<figcaption>Sürükle ve döndür <span aria-hidden="true">·</span> Dokun, göz kırpsın</figcaption>}
  </figure>;
}
