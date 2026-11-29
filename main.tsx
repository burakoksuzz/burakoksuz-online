import React, {useLayoutEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {flushSync} from 'react-dom';
import {motion, useMotionValue, useReducedMotion, useScroll, useTransform} from 'framer-motion';
import type {MotionValue} from 'framer-motion';
import {ArrowUpRight, X} from 'lucide-react';
import content from './content.json';
import portrait from './portrait.html?raw';
import './style.css';
import './portrait.css';

const ease = [.25,.1,.25,1] as const;
function Fade({children,delay=0,x=0,y=30,className=''}:React.PropsWithChildren<{delay?:number,x?:number,y?:number,className?:string}>){
  const reduced=useReducedMotion();
  return <motion.div className={className} initial={reduced?false:{opacity:0,x,y}} whileInView={{opacity:1,x:0,y:0}} viewport={{once:true,margin:'50px'}} transition={{delay,duration:.7,ease}}>{children}</motion.div>
}
function ContactButton(){return <a className="contact-btn" href="mailto:?subject=Project%20inquiry%20for%20Mina">Contact Me <ArrowUpRight size={16}/></a>}
function Hero(){return <section className="hero"><Fade y={-20}><nav>{[['About','#about'],['Price','#services'],['Projects','#projects'],['Contact','#contact']].map(([label,url])=><a key={label} href={url}>{label}</a>)}</nav></Fade><Fade className="title-mask" delay={.15} y={40}><h1 className="hero-heading">Hi, i'm mina</h1></Fade><div dangerouslySetInnerHTML={{__html:portrait}}/><div className="bottom"><Fade delay={.35} y={20}><p>a 3d creator driven by crafting striking and unforgettable projects</p></Fade><Fade delay={.5} y={20}><ContactButton/></Fade></div></section>}
function Marquee(){
  const ref=useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const right = useMotionValue(-200);
  const left = useTransform(right, value => -value);
  useLayoutEffect(() => {
    const section = ref.current;
    if (!section || reduced) return;
    let sectionTop = 0;
    const update = () => right.set((window.scrollY - sectionTop + window.innerHeight) * .3 - 200);
    const measure = () => {
      sectionTop = section.getBoundingClientRect().top + window.scrollY;
      update();
    };
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', update, {passive: true});
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', update);
    };
  }, [right, reduced]);
  return <section ref={ref} className="marquee" aria-label="Motion studies">{[content.gifs.slice(0,11),content.gifs.slice(11)].map((row,i)=><motion.div key={i} style={{x:reduced?0:i?left:right}} className="track">{[...row,...row,...row].map((url,j)=><img key={j} src={url} loading="lazy" alt=""/>)}</motion.div>)}</section>
}
const bio="With more than five years of experience in design, i focus on branding, web design, and user experience, i truly enjoy working with businesses that aim to stand out and present their best image. Let's build something incredible together!";
function Letter({char,i,progress}:{char:string,i:number,progress:MotionValue<number>}){const opacity=useTransform(progress,[i/bio.length,(i+1)/bio.length],[.2,1]);return <motion.span style={{opacity}}>{char}</motion.span>}
function About(){
 const ref=useRef<HTMLParagraphElement>(null);const {scrollYProgress}=useScroll({target:ref,offset:['start 0.8','end 0.2']});
 return <section id="about" className="about">{content.corners.map((url,i)=><Fade key={url} className={'corner c'+i} x={i<2?-80:80} delay={[.1,.25,.15,.3][i]}><img src={url} loading="lazy" alt=""/></Fade>)}<Fade><h2 className="hero-heading">About me</h2></Fade><p ref={ref} aria-label={bio}><span aria-hidden="true">{Array.from(bio,(char,i)=><Letter key={i} char={char} i={i} progress={scrollYProgress}/>)}</span></p><ContactButton/></section>
}
function Services(){return <section id="services" className="services outer"><h2>Services</h2><div className="mx-auto max-w-5xl">{content.services.map(([name,desc],i)=><Fade key={name} delay={i*.1}><article className="service"><strong>0{i+1}</strong><div><h3>{name}</h3><p>{desc}</p></div></article></Fade>)}</div></section>}
const projects=['Nextlevel Studio','Aura Brand Identity','Solaris Digital'];
function ProjectCard({i,progress,open}:{i:number,progress:MotionValue<number>,open:()=>void}){
 const scale=useTransform(progress,[i/3,1],[1,1-(2-i)*.03]);const images=content.images.slice(i*3,i*3+3);
 return <div className="stack" style={{'--step': i*28+'px'} as React.CSSProperties}><motion.article className="project" style={{scale}}><div className="projectbar"><strong>0{i+1}</strong><div><small>{i===1?'Personal':'Client'}</small><h3>{projects[i]}</h3></div><button className="ghost" onClick={open}>Live Project <ArrowUpRight size={16}/></button></div><div className="gallery">{images.map((url,j)=><img key={url} src={url} loading="lazy" alt={projects[i]+' — view '+(j+1)}/>)}</div></motion.article></div>
}
function Projects(){
 const ref=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null);const [index,setIndex]=useState(0);const {scrollYProgress}=useScroll({target:ref,offset:['start start','end end']});
 return <section id="projects" className="projects outer"><h2 className="hero-heading">Project</h2><div className="stacklist" ref={ref}>{projects.map((name,i)=><ProjectCard key={name} i={i} progress={scrollYProgress} open={()=>{setIndex(i);dialog.current?.showModal()}}/>)}</div><dialog ref={dialog} aria-labelledby="detail-heading"><button autoFocus aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button><h3 id="detail-heading">{projects[index]}</h3>{content.images.slice(index*3,index*3+3).map(url=><img src={url} key={url} loading="lazy" alt={projects[index]}/>)}</dialog></section>
}
function App(){return <main><Hero/><Marquee/><About/><Services/><Projects/><footer id="contact"><h2 className="hero-heading">Contact</h2><ContactButton/></footer></main>}
flushSync(()=>createRoot(document.getElementById('root')!).render(<App/>));
const engine=document.createElement('script');engine.src='/portrait.js';document.body.append(engine);
