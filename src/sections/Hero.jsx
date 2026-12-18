import {useLayoutEffect,useRef} from 'react';import {gsap,reduced} from '../animations/gsap.js';import vid from '../assets/videos/arya-hero.mp4';import poster from '../assets/images/hero-poster.jpg';
export default function Hero({ready}){const r=useRef(),v=useRef();
useLayoutEffect(()=>{if(!ready)return;const rm=reduced();if(!rm){const p=v.current.play();p&&p.catch(()=>{});}
const c=gsap.context(()=>{if(rm)return;
gsap.from('.hv',{scale:1.12,duration:1.8,ease:'power3.out'});
gsap.from('.h-cta a',{y:30,opacity:0,duration:.9,stagger:.12,delay:.5,ease:'power3.out'});
gsap.from('.scroll',{opacity:0,delay:1.4,duration:1});
gsap.to('.scroll i',{y:10,duration:1.1,repeat:-1,yoyo:true,ease:'sine.inOut'});
},r);return()=>c.revert();},[ready]);
return <section className="hero" id="top" ref={r}><div className="hv"><video ref={v} muted loop playsInline preload="auto" poster={poster} aria-label="ARYA Agarbatti brand film"><source src={vid} type="video/mp4"/></video></div>
<div className="h-cta"><a className="btn" href="#collection">Explore collection</a><a className="btn ghost" href="#experience">Our story</a></div>
<a className="scroll" href="#collection" aria-label="Scroll to collection"><i/></a></section>;}
