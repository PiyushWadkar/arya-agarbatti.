import {useLayoutEffect} from 'react';import {gsap,reduced,ScrollTrigger} from './gsap.js';
export default function useReveal(ref){useLayoutEffect(()=>{if(reduced())return;const off=[];
const ctx=gsap.context(()=>{const q=s=>gsap.utils.toArray(s);const on=(el,e,f)=>{el.addEventListener(e,f);off.push(()=>el.removeEventListener(e,f))};
q('[data-split]').forEach(h=>gsap.from(h.querySelectorAll('.w>span'),{yPercent:115,rotate:4,duration:1.1,stagger:.07,ease:'power4.out',scrollTrigger:{trigger:h,start:'top 88%'}}));
q('[data-reveal]').forEach(el=>gsap.from(el,{y:40,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
q('[data-stagger]').forEach(p=>gsap.from(p.children,{y:80,opacity:0,duration:1,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:p,start:'top 86%'}}));
q('[data-clip]').forEach(el=>gsap.fromTo(el,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.4,ease:'power3.inOut',scrollTrigger:{trigger:el,start:'top 86%'}}));
q('[data-zoom]').forEach(el=>gsap.fromTo(el,{scale:1.3},{scale:1,ease:'none',scrollTrigger:{trigger:el.parentNode,scrub:true,start:'top bottom',end:'bottom 40%'}}));
q('[data-parallax]').forEach(el=>gsap.to(el,{yPercent:-14,ease:'none',scrollTrigger:{trigger:el.parentNode,scrub:true,start:'top bottom',end:'bottom top'}}));
q('[data-count]').forEach(el=>{const o={v:0},t=+el.dataset.count;gsap.to(o,{v:t,duration:2,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%'},onUpdate:()=>el.textContent=Math.round(o.v)});});
q('[data-tilt]').forEach(el=>{const rx=gsap.quickTo(el,'rotationX',{duration:.5}),ry=gsap.quickTo(el,'rotationY',{duration:.5});gsap.set(el,{transformPerspective:800});
on(el,'mousemove',e=>{const b=el.getBoundingClientRect();ry(((e.clientX-b.left)/b.width-.5)*14);rx(-((e.clientY-b.top)/b.height-.5)*14)});on(el,'mouseleave',()=>{rx(0);ry(0)});});
q('[data-magnet]').forEach(el=>{const x=gsap.quickTo(el,'x',{duration:.4}),y=gsap.quickTo(el,'y',{duration:.4});
on(el,'mousemove',e=>{const b=el.getBoundingClientRect();x((e.clientX-b.left-b.width/2)*.3);y((e.clientY-b.top-b.height/2)*.4)});on(el,'mouseleave',()=>{x(0);y(0)});});
const st=document.querySelector('.story');
if(st){st.classList.add('js');off.push(()=>st.classList.remove('js'));const be=q('.beat'),bg=q('.sbg');gsap.set([...be,...bg],{autoAlpha:0});gsap.set([be[0],bg[0]],{autoAlpha:1});
const tl=gsap.timeline({scrollTrigger:{trigger:st,pin:true,scrub:.8,start:'top top',end:'+=1500',refreshPriority:1}});
be.forEach((b,i)=>{if(i)tl.to(be[i-1],{autoAlpha:0,y:-50,duration:.5}).to(bg[i-1],{autoAlpha:0,duration:.5},'<').fromTo(b,{autoAlpha:0,y:60},{autoAlpha:1,y:0,duration:.5}).to(bg[i],{autoAlpha:1,duration:.5},'<');tl.to({},{duration:.9});});
tl.fromTo('.s-bar i',{scaleX:0},{scaleX:1,ease:'none',duration:tl.duration()},0);}

const mm=gsap.matchMedia();off.push(()=>mm.revert());
mm.add('(min-width:901px)',()=>{const hs=document.querySelector('.hs');if(hs){const tr=hs.querySelector('.hs-track'),ps=q('.hs-p');
const tw=gsap.to(tr,{x:()=>-(tr.scrollWidth-innerWidth),ease:'none',scrollTrigger:{trigger:hs,pin:true,scrub:.7,end:()=>'+='+(tr.scrollWidth-innerWidth),invalidateOnRefresh:true,refreshPriority:2}});
ps.forEach(p=>{const st={trigger:p,containerAnimation:tw,scrub:true,start:'left right',end:'right left'};
gsap.fromTo(p.querySelector('.hs-img'),{xPercent:-18,rotate:-7,scale:.85},{xPercent:18,rotate:7,scale:1.05,ease:'none',scrollTrigger:st});
gsap.fromTo(p.querySelector('.hs-bg'),{xPercent:35},{xPercent:-35,ease:'none',scrollTrigger:st});
gsap.fromTo(p.querySelector('.hs-txt'),{y:60,opacity:0},{y:0,opacity:1,ease:'none',scrollTrigger:{trigger:p,containerAnimation:tw,scrub:true,start:'left 70%',end:'left 20%'}});});}
const rows=q('#featured .row');rows.forEach((r,i)=>{if(rows[i+1])gsap.to(r,{scale:.92,opacity:.55,transformOrigin:'center top',ease:'none',scrollTrigger:{trigger:rows[i+1],start:'top 75%',end:'top 14%',scrub:true}});});
});
const trk=document.querySelector('.track');if(trk){trk.style.animation='none';const lp=gsap.to(trk,{xPercent:-50,duration:28,ease:'none',repeat:-1});
ScrollTrigger.create({onUpdate:s=>{const v=s.getVelocity();lp.timeScale(1+Math.min(Math.abs(v)/180,9)*(v<0?-1:1));gsap.to(lp,{timeScale:1,duration:1.2,overwrite:true});gsap.to(trk,{skewX:gsap.utils.clamp(-12,12,-v/160),duration:.3,overwrite:'auto'});}});}
},ref);return()=>{ctx.revert();off.forEach(f=>f())};},[]);}
