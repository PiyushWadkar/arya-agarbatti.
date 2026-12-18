import {useEffect,useLayoutEffect,useRef} from 'react';import useReveal from '../animations/useReveal.js';import {gsap,reduced,ScrollTrigger} from '../animations/gsap.js';import H from './H.jsx';import {TLink} from './Transitions.jsx';
export default function Page({title,children,cls=''}){const r=useRef();useReveal(r);
useLayoutEffect(()=>{if(reduced())return;const el=r.current;gsap.fromTo(el,{opacity:0},{opacity:1,duration:.55,ease:'power1.out',clearProps:'opacity'});const f=setTimeout(()=>{el.style.opacity=''},1500);return()=>clearTimeout(f)},[]);
useEffect(()=>{document.title=title+' — ARYA AGARBATTI';const t=[400,1500].map(d=>setTimeout(()=>ScrollTrigger.refresh(),d));return()=>t.forEach(clearTimeout)},[]);
return <main ref={r} className={'page '+cls}>{children}</main>;}

// Inner-page hero: breadcrumb, headline, intro, tags, framed photo with a rotating seal, drifting smoke and a faint page-name watermark.
export function PageHero({kicker,title,lead,img,accent='#b8974a',tags=[],word}){
return <section className="ph-hero" style={{'--c':accent}}>
<div className="ph-bg" aria-hidden="true"><span className="ph-word">{word||kicker}</span><div className="wisps"><i/><i/><i/></div></div>
<div className="ph-t"><nav className="crumb" data-reveal aria-label="Breadcrumb"><TLink to="/">Home</TLink><span aria-hidden="true">/</span><b>{kicker}</b></nav>
<H t={title} tag="h1"/><p data-reveal>{lead}</p>
{tags.length>0&&<ul className="ph-tags" data-reveal>{tags.map(t=>{const [l,c]=Array.isArray(t)?t:[t];return <li key={l} style={c?{'--c':c}:undefined}>{l}</li>})}</ul>}</div>
{img&&<div className="ph-art"><div className="ph-img" data-clip><img data-zoom src={img} alt="" loading="eager"/></div>
<svg className="ph-seal" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="seal-c" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><circle cx="60" cy="60" r="58" className="s-bg"/><text className="s-tx"><textPath href="#seal-c" textLength="284" lengthAdjust="spacing">ARYA AGARBATTI ✦ THE FRAGRANCE OF PEACE ✦</textPath></text><path className="s-st" d="M60 44l4.5 11.5L76 60l-11.5 4.5L60 76l-4.5-11.5L44 60l11.5-4.5z"/></svg></div>}
</section>;}
