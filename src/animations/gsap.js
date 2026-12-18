import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export {gsap,ScrollTrigger};
if(typeof window!=='undefined')window.__gsap=gsap;
