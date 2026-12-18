import {TLink} from './Transitions.jsx';import {Logo} from './Nav.jsx';import {CONTACT,NAV} from '../content.js';import {BRAND} from '../data.js';
export default function Footer(){return <footer id="contact"><div className="f-grid"><div><Logo/><p>The fragrance of peace. Incense made to bring calm to everyday moments.</p></div>
<div><h4>Explore</h4>{NAV.map(([t,p])=><TLink key={p} to={p}>{t}</TLink>)}</div>
<div><h4>Contact</h4><a href={'mailto:'+CONTACT.email}>{CONTACT.email}</a><a href={'tel:'+CONTACT.phone.replace(/\s/g,'')}>{CONTACT.phone}</a><span>{CONTACT.address}</span></div>
<div><h4>Follow</h4>{CONTACT.social.map(([t,u])=><a key={t} href={u} target="_blank" rel="noreferrer">{t}</a>)}</div></div>
<div className="f-bot"><small>© 2026 {BRAND}. Contact details and social links are placeholders.</small><a href="#top" onClick={e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})}}>Back to top ↑</a></div></footer>;}
