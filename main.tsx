import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform} from 'framer-motion';
import {ArrowDownLeft, ArrowRight, ArrowUpRight, Instagram, RotateCw} from 'lucide-react';
import entries from './archive.json';
import './style.css';

const archive = 'https://burak-oksuz-arsiv.belovedzinnia8.chatgpt.site/';
const poses = [
  {id: 'selam', name: 'Selam'},
  {id: 'dusun', name: 'Düşünürken'},
  {id: 'robot', name: 'Robotla'},
  {id: 'goz', name: 'Göz kırparken'},
];
const reels = [
  ['context-window','context'], ['token','token'], ['7-claude-skilli','skill'],
  ['50-claude-animasyonu','animasyon'], ['yapay-zeka-rolleri','rol'], ['30-claude-eklentisi','eklenti'],
];

function Socials(){
  return <div className="socials">
    <a href="https://www.instagram.com/burakoksuz.ai/" target="_blank" rel="noopener noreferrer" aria-label="Burak Öksüz Instagram profili"><Instagram size={19}/></a>
    <a href="https://www.tiktok.com/@burakoksuz.ai" target="_blank" rel="noopener noreferrer" aria-label="Burak Öksüz TikTok profili"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M16.6 1c.4 3.1 2.3 5.1 5.4 5.4v3.8a10.1 10.1 0 0 1-5.4-1.8v7.8a7 7 0 1 1-6.1-6.9v4a3.1 3.1 0 1 0 2.2 3V1z"/></svg></a>
  </div>;
}

function Portrait(){
  const [index,setIndex] = useState(0);
  const reduced = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const rotateY = useSpring(x,{stiffness:150,damping:20});
  const rotateX = useSpring(y,{stiffness:150,damping:20});
  function tilt(event:React.PointerEvent<HTMLDivElement>){
    if(reduced || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX-rect.left)/rect.width-.5)*10);
    y.set((.5-(event.clientY-rect.top)/rect.height)*8);
  }
  return <div className="portrait-area" onPointerMove={tilt} onPointerLeave={()=>{x.set(0);y.set(0)}}>
    <motion.div className="portrait-card" style={{rotateX,rotateY}}>
      <div className="portrait-art">
        <div className="orb" aria-hidden="true"/>
        <button className="pose-next" onClick={()=>setIndex(value=>(value+1)%poses.length)} aria-label="Sonraki avatar pozunu göster">
          <img src={'/avatar/'+poses[index].id+'.webp'} alt={'Burak Öksüz avatarı — '+poses[index].name} fetchPriority="high"/>
          <span className="rotate-icon" aria-hidden="true"><RotateCw size={18}/></span>
        </button>
      </div>
      <div className="portrait-caption">
        <div><small>AVATAR</small><strong aria-live="polite">{poses[index].name}</strong></div>
        <div className="pose-options" role="group" aria-label="Avatar pozu seç">{poses.map((pose,i)=><button key={pose.id} aria-label={pose.name} aria-pressed={i===index} onClick={()=>setIndex(i)}><img src={'/avatar/'+pose.id+'-mini.webp'} alt=""/></button>)}</div>
      </div>
    </motion.div>
  </div>;
}

function Hero(){
  const ref=useRef<HTMLElement>(null);
  const {scrollYProgress}=useScroll({target:ref,offset:['start start','end start']});
  const scale=useTransform(scrollYProgress,[0,1],[1,1.12]);
  const reduced=useReducedMotion();
  return <section ref={ref} className="hero" id="bas">
    <header><a className="wordmark" href="#bas"><span className="monogram">BÖ</span>Burak Öksüz</a>
      <nav aria-label="Ana menü"><a href="#kesitler">Videolar</a><a href="#projects">Arşiv</a></nav><Socials/>
    </header>
    <div className="spread"><div className="intro">
      <h1 lang="en">Hi I'm <em>Burak</em></h1>
      <p>Yapay zekâyla denediklerimi, kullandığım promptları ve üretirken aldığım notları burada paylaşıyorum.</p>
      <a className="primary" href="#projects">Arşivi keşfet <ArrowUpRight size={21}/></a>
    </div><motion.div className="portrait-scene" style={{scale:reduced?1:scale}}><Portrait/></motion.div></div>
    <div className="hero-foot"><a href="#kesitler"><ArrowDownLeft size={17}/> Video kesitlerine in</a><span>@burakoksuz.ai</span></div>
  </section>;
}

function Preview({file,active}:{file:string,active:boolean}){
  const ref=useRef<HTMLVideoElement>(null);
  useEffect(()=>{
    const v=ref.current;
    if(!v || !active) return;
    v.currentTime=0;
    void v.play().catch(()=>{});
    return ()=>v.pause();
  },[active]);
  return <video ref={ref} muted playsInline loop preload="none" src={active?'/video/'+file+'.mp4':undefined} aria-hidden="true"/>;
}

function Videos(){
  const [selected,select]=useState<number|null>(null);
  const [lastViewed,setLastViewed]=useState<number|null>(null);
  function show(i:number){ select(i); setLastViewed(i); }
  return <section className="videos section" id="kesitler"><h2>Video kesitleri</h2>
    <div className="deck" role="group" aria-label="Video önizlemeleri" onPointerLeave={()=>select(null)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))select(null)}}>
      {reels.map(([slug,file],i)=>{const entry=entries.find(item=>item.slug===slug)!;return <button key={slug} className={selected===i?'reel active':'reel'} aria-label={entry.title+' önizlemesi'} aria-pressed={selected===i} onFocus={()=>show(i)} onPointerEnter={e=>{if(e.pointerType==='mouse') show(i)}} onClick={()=>show(i)}>
        <img loading="lazy" src={'/kapaklar/'+slug+'.jpg'} alt=""/><Preview file={file} active={selected===i}/></button>})}
    </div>
    <div className="reel-info" aria-live="polite">{lastViewed===null?'Bir kesit seç.':<a href={archive+'icerik/'+reels[lastViewed][0]+'/index.html'}>{entries.find(item=>item.slug===reels[lastViewed][0])?.title} <ArrowUpRight size={16}/></a>}</div>
  </section>;
}

function Library(){
  return <section id="projects" className="library section"><div className="library-head"><h2>İçerik arşivi</h2><span>{entries.length} içerik</span></div>
    <div className="rows">{entries.map(entry=><a href={archive+entry.url} className="entry" key={entry.slug}>
      <img src={'/kapaklar/'+entry.slug+'.jpg'} loading="lazy" alt=""/><div><small>{entry.kind}</small><h3>{entry.title}</h3></div><span>{entry.info}</span><ArrowUpRight size={24}/></a>)}</div>
  </section>;
}

function App(){
  useEffect(()=>{
    const old:Record<string,string>={'#services':'projects','#about':'bas','#contact':'iletisim'};
    const target=old[window.location.hash];
    if(target) history.replaceState(null,'','#'+target);
    if(location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  },[]);
  return <main><Hero/><Videos/><Library/><footer id="iletisim"><strong>Burak Öksüz</strong><Socials/><a href="#bas">Başa dön <ArrowRight size={16}/></a></footer></main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
