import {useEffect,useRef} from 'react';import {reduced} from '../animations/gsap.js';
// Soft incense-smoke trail that follows the cursor.
export default function Smoke(){const r=useRef();useEffect(()=>{if(reduced()||!matchMedia('(pointer:fine)').matches)return;
const c=r.current,x=c.getContext('2d');let P=[],raf,lx=0,ly=0,t0=performance.now();
const rs=()=>{c.width=innerWidth;c.height=innerHeight};rs();addEventListener('resize',rs);
const mv=e=>{const d=Math.hypot(e.clientX-lx,e.clientY-ly);lx=e.clientX;ly=e.clientY;for(let i=0;i<Math.min(4,1+d/14);i++)P.push({x:lx+(Math.random()-.5)*8,y:ly,vx:(Math.random()-.5)*.5,vy:-.35-Math.random()*.5,a:0,s:Math.random()*6,r:5})};
addEventListener('mousemove',mv);
const f=now=>{const dt=Math.min(40,now-t0)/16.7;t0=now;x.clearRect(0,0,c.width,c.height);if(P.length>170)P.splice(0,P.length-170);
P=P.filter(p=>p.a<1);for(const p of P){p.a+=.011*dt;p.s+=.04*dt;p.x+=(p.vx+Math.sin(p.s)*.45)*dt;p.y+=p.vy*dt;p.r+=.55*dt;const al=Math.sin(p.a*Math.PI)*.11;
const g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);g.addColorStop(0,`rgba(140,115,95,${al})`);g.addColorStop(1,'rgba(140,115,95,0)');x.fillStyle=g;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill();}
raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f);
return()=>{cancelAnimationFrame(raf);removeEventListener('mousemove',mv);removeEventListener('resize',rs)};},[]);
return <canvas ref={r} className="smoke" aria-hidden="true"/>;}
