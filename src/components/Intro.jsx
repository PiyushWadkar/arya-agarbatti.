import {useEffect,useRef,useState} from 'react';import {startIntro} from '../animations/introCanvas.js';
export default function Intro({onReveal,onDone}){const c=useRef(),stop=useRef(),fin=useRef(false);const [out,setOut]=useState(false);
const finish=()=>{if(fin.current)return;fin.current=true;onReveal();setOut(true);setTimeout(onDone,1200);};
useEffect(()=>{stop.current=startIntro(c.current,finish);const t=setTimeout(finish,4800);return()=>{stop.current&&stop.current();clearTimeout(t)};},[]);
return <div className={'intro'+(out?' out':'')}><canvas ref={c} width="1920" height="1080"/><button className="skip" onClick={()=>{stop.current&&stop.current();finish()}}>Skip intro</button></div>;}
