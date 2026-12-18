import {createContext,useCallback,useContext,useRef} from 'react';import {Link,useLocation,useNavigate} from 'react-router-dom';import {gsap,reduced} from '../animations/gsap.js';
const Ctx=createContext(()=>{});export const useGo=()=>useContext(Ctx);
export function TLink({to,children,onClick,...p}){const go=useGo();return <Link to={to} {...p} onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();onClick&&onClick(e);go(to)}}>{children}</Link>;}
// Quiet page change: current page fades out, a thin gold line sweeps the top, the next page fades in.
export default function Transitions({children}){const nav=useNavigate(),loc=useLocation(),bar=useRef(),busy=useRef(false);
const go=useCallback(to=>{if(busy.current)return;if(to===loc.pathname+loc.search||to===loc.pathname){scrollTo({top:0,behavior:'smooth'});return}
if(reduced()){nav(to);scrollTo({top:0,behavior:'instant'});return}busy.current=true;const pg=document.querySelector('main.page');
gsap.timeline({onComplete:()=>{busy.current=false}}).set(bar.current,{opacity:1,scaleX:0}).to(bar.current,{scaleX:1,duration:.7,ease:'power2.inOut'},0)
.to(pg,{opacity:0,duration:.3,ease:'power1.in'},0).add(()=>{nav(to);scrollTo({top:0,behavior:'instant'})}).to(bar.current,{opacity:0,duration:.4},'+=.1');},[loc,nav]);
return <Ctx.Provider value={go}>{children}<div className="route-bar" ref={bar} aria-hidden="true"/></Ctx.Provider>;}
