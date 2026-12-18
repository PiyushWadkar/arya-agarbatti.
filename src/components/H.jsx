export default function H({t,tag:T='h2',...p}){return <T data-split {...p}>{t.split(' ').map((w,i)=><span className="w" key={i}><span>{w}</span></span>)}</T>;}
