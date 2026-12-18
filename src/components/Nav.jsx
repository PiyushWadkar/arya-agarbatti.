import {useEffect,useLayoutEffect,useRef,useState} from 'react';import {useLocation} from 'react-router-dom';import {gsap} from '../animations/gsap.js';import {TLink} from './Transitions.jsx';import {NAV,CONTACT} from '../content.js';
export function Logo(){return <span className="logo"><b>ARYA</b><i>AGARBATTI</i></span>;}
export default function Nav({ready}){const {pathname}=useLocation();const [open,setOpen]=useState(false),[sc,setSc]=useState(false);const ul=useRef(),ind=useRef(),first=useRef(true);
useEffect(()=>{const f=()=>setSc(scrollY>40);f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
// gold indicator glides to the active page link
useLayoutEffect(()=>{const mv=d=>{const a=ul.current.querySelector('a.on');if(!a){gsap.to(ind.current,{opacity:0,duration:.3});return}gsap.to(ind.current,{x:a.offsetLeft,width:a.offsetWidth,opacity:1,duration:d,ease:'power3.out'})};mv(first.current?0:.6);first.current=false;const r=()=>mv(0);addEventListener('resize',r);document.fonts&&document.fonts.ready.then(r);return()=>removeEventListener('resize',r)},[pathname]);
useEffect(()=>{setOpen(false)},[pathname]);
useEffect(()=>{document.body.style.overflow=open?'hidden':'';return()=>{document.body.style.overflow=''}},[open]);
return <><header className={'nav'+(ready?' rdy':'')+(sc?' sc':'')+(open?' open':'')}>
<TLink to="/" className="nav-logo" aria-label="ARYA AGARBATTI home"><Logo/></TLink>
<nav className="nav-links" ref={ul} aria-label="Main">{NAV.map(([t,p],i)=><TLink key={p} to={p} style={{'--i':i}} className={pathname===p?'on':''}>{t}</TLink>)}<i className="nav-ind" ref={ind}/></nav>
<TLink to="/contact" className="nav-cta">Enquire</TLink>
<button className={'burger'+(open?' x':'')} onClick={()=>setOpen(!open)} aria-label={open?'Close menu':'Open menu'} aria-expanded={open}><span/><span/><span/></button></header>
<div className={'menu'+(open?' open':'')} aria-hidden={!open}><nav>{NAV.map(([t,p],i)=><TLink key={p} to={p} style={{'--i':i}} tabIndex={open?0:-1} className={pathname===p?'on':''}><em>0{i+1}</em>{t}</TLink>)}</nav>
<div className="m-foot" style={{'--i':6}}><a href={'tel:'+CONTACT.phone.replace(/\s/g,'')} tabIndex={open?0:-1}>{CONTACT.phone}</a><a href={'mailto:'+CONTACT.email} tabIndex={open?0:-1}>{CONTACT.email}</a></div></div></>;}
