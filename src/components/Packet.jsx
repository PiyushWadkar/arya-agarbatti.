// Original SVG packet mockup. Replace with real packaging: pass `src` to use a photo.
export default function Packet({name,color,src,className=''}){
if(src)return <img className={'packet '+className} src={src} alt={name+' agarbatti packet'}/>;
return(<svg className={'packet '+className} viewBox="0 0 200 320" role="img" aria-label={name+' agarbatti packet (mockup)'}>
<defs><linearGradient id={'g'+name} x1="0" x2="1"><stop offset="0" stopColor="#fff"/><stop offset=".5" stopColor="#fbf6ec"/><stop offset="1" stopColor="#e9dfcb"/></linearGradient></defs>
{[70,85,100,115,130].map((x,i)=><rect key={i} x={x} y={4+i%2*6} width="2.4" height="70" fill="#8a6a45" transform={`rotate(${(i-2)*3} ${x} 80)`}/>)}
<rect x="25" y="70" width="150" height="240" rx="6" fill={`url(#g${name})`} stroke="#d8c9a8"/>
<rect x="25" y="70" width="150" height="62" rx="6" fill={color}/>
<text x="100" y="108" textAnchor="middle" fontFamily="Cormorant Garamond,serif" fontSize="26" fill="#fff">{'Aarya'}</text>
<line x1="60" x2="140" y1="170" y2="170" stroke="#c4a35a"/>
<text x="100" y="205" textAnchor="middle" fontFamily="Cormorant Garamond,serif" fontSize="25" fill="#5a4026">{name}</text>
<text x="100" y="228" textAnchor="middle" fontFamily="Jost,sans-serif" fontSize="9" fill="#8a7a60">hand-rolled incense</text>
<circle cx="100" cy="272" r="16" fill="none" stroke={color} strokeWidth="1.5"/><circle cx="100" cy="272" r="5" fill={color}/>
</svg>);}
