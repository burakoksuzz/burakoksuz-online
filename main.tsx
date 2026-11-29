import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {motion, useReducedMotion, useScroll, useTransform} from 'framer-motion';
import {ArrowDownLeft, ArrowRight, ArrowUpRight, Instagram} from 'lucide-react';
import entries from './archive.json';
import BurakPortrait from './BurakPortrait';
import './style.css';

const Cinematic = React.lazy(()=>import('./Cinematic'));
const archive = 'https://burak-oksuz-arsiv.belovedzinnia8.chatgpt.site/';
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
    </div><motion.div className="portrait-scene" style={{scale:reduced?1:scale}}><BurakPortrait/><a className="cinema-link" href="/?portre=sinematik">Oyun sinematiğini aç <ArrowUpRight size={15}/></a></motion.div></div>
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
createRoot(document.getElementById('root')!).render(
  new URLSearchParams(location.search).get('portre')==='sinematik'
    ? <React.Suspense fallback={<p role="status">Sahne açılıyor…</p>}><Cinematic/></React.Suspense>
    : <App/>
);
