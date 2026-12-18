import {useLayoutEffect,useRef} from 'react';import {gsap,reduced} from '../animations/gsap.js';
export default function Petals({n=12,fixed}){const r=useRef();
useLayoutEffect(()=>{if(reduced())return;const c=gsap.context(()=>{gsap.utils.toArray('.petal').forEach(p=>{gsap.set(p,{x:gsap.utils.random(0,100)+'vw',y:-40});
gsap.to(p,{y:'110vh',x:'+='+gsap.utils.random(-120,120),rotation:gsap.utils.random(-300,300),duration:gsap.utils.random(14,24),repeat:-1,delay:gsap.utils.random(0,12),ease:'none'});});},r);return()=>c.revert();},[]);
return <div className={"petals"+(fixed?" fx":"")} ref={r} aria-hidden="true">{Array.from({length:n},(_,i)=><span className="petal" key={i} style={{background:['#e8b4bd','#f3e3b0','#d9c6ee'][i%3]}}/>)}</div>;}
