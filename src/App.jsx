import {useState} from 'react';
import {Routes,Route,Navigate,useLocation} from 'react-router-dom';
import Intro from './components/Intro.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Smoke from './components/Smoke.jsx';import Petals from './components/Petals.jsx';import {ScrollTrigger} from './animations/gsap.js';
import Home from './pages/Home.jsx';import About from './pages/About.jsx';import CollectionPage from './pages/CollectionPage.jsx';import ExperiencePage from './pages/ExperiencePage.jsx';import Gallery from './pages/Gallery.jsx';import Contact from './pages/Contact.jsx';
export default function App(){const {pathname}=useLocation();
const seen=(()=>{try{return sessionStorage.getItem('intro')}catch{return null}})();
const skip=!!seen||pathname!=='/'||matchMedia('(prefers-reduced-motion: reduce)').matches;
const [intro,setIntro]=useState(!skip);const [ready,setReady]=useState(skip);
const done=()=>{try{sessionStorage.setItem('intro','1')}catch{}setIntro(false);setTimeout(()=>ScrollTrigger.refresh(),50)};
return <>{intro&&<Intro onReveal={()=>setReady(true)} onDone={done}/>}<Nav ready={ready}/><Smoke/><Petals n={10} fixed/>
<Routes><Route path="/" element={<Home ready={ready}/>}/><Route path="/about" element={<About/>}/><Route path="/collection" element={<CollectionPage/>}/><Route path="/experience" element={<ExperiencePage/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes><Footer/></>;}
