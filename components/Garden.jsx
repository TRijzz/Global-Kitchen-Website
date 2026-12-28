export function Sprig({ x = 0, y = 0, scale = 1, color = '#558760', flower = '#e69068' }) {
  return <g transform={'translate(' + x + ' ' + y + ') scale(' + scale + ')'}>
    <path d="M0 0 Q-12 -36 2 -79 M-5 -23 Q-30 -43 -36 -54 M-3 -40 Q17 -52 26 -65" fill="none" stroke={color} strokeWidth="3" />
    <path d="M-7 -20 Q-38 -19 -40 -43 Q-18 -43 -7 -20 M-4 -36 Q18 -39 25 -57 Q4 -57 -4 -36 M-10 -44 Q-36 -45 -36 -65 Q-15 -61 -10 -44 M0 -60 Q-18 -67 -12 -82 Q3 -78 0 -60" fill={color}/>
    <g transform="translate(3 -82)" fill={flower}>{[0,60,120,180,240,300].map(a => <ellipse key={a} cy="-8" rx="5" ry="9" transform={'rotate('+a+')'} />)}<circle r="4" fill="#f9ce6d"/></g>
  </g>;
}

export default function Garden({ compact = false }) {
  return <svg className={'garden-art ' + (compact ? 'compact' : '')} viewBox="0 0 1440 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id={compact ? 'warm2' : 'warm'} x2="0" y2="1"><stop stopColor="#f8d9a8"/><stop offset="1" stopColor="#f4b78b"/></linearGradient>
      <linearGradient id={compact ? 'wall2' : 'wall'} x2="0" y2="1"><stop stopColor="#e9aa80"/><stop offset="1" stopColor="#c67b56"/></linearGradient>
    </defs>
    <rect width="1440" height="600" fill={'url(#'+(compact ? 'warm2' : 'warm')+')'}/>
    <circle cx="1110" cy="100" r="62" fill="#ffe6a1"/>
    <g fill="#fff0d3" opacity=".8"><ellipse cx="210" cy="94" rx="100" ry="14"/><ellipse cx="245" cy="85" rx="51" ry="19"/><ellipse cx="780" cy="65" rx="78" ry="12"/></g>
    <path d="M0 300 Q160 170 300 262 T590 225 Q700 155 860 243 T1160 218 Q1310 180 1440 251 V460 H0Z" fill="#c7b68a"/>
    <path d="M0 340 Q150 260 330 314 T650 291 Q790 230 950 302 T1230 270 Q1350 250 1440 308 V480 H0Z" fill="#a7ad79"/>
    <path d="M0 377 Q280 320 480 369 T900 341 Q1130 300 1440 350 V490 H0Z" fill="#78976e"/>
    <g fill="#d89b72"><path d="M0 409 L1440 374 V600 H0Z"/></g>
    <g stroke="#b87854" strokeWidth="2" opacity=".55">{Array.from({length:8},(_,i)=><path key={i} d={'M'+(i*250-300)+' 405 L'+(i*350-500)+' 600'}/>)}<path d="M0 479 L1440 444 M0 551 L1440 518"/></g>
    <g transform="translate(0 0)">{[80,210,1190,1330].map((x,i)=><g key={x} transform={'translate('+x+' '+(400-i*4)+')'}>
      <ellipse cy="10" rx="65" ry="13" fill="#9c684c" opacity=".3"/>
      <path d="M-49 -49 L-36 5 Q0 19 36 5 L49 -49Z" fill={['#bd6547','#e8d0a5','#b66b4b','#e0ae76'][i]}/>
      <ellipse cy="-49" rx="49" ry="12" fill="#76503b"/><path d="M-52 -52 Q0 -37 52 -52 L51 -40 Q0 -25 -51 -40Z" fill={['#d98158','#f0d9b8','#d9845e','#edbd8c'][i]}/>
      {[-30,-10,12,32].map((dx,j)=><Sprig key={dx} x={dx*.6} y={-53} scale={.85+(j%2)*.3} flower={['#ed8a60','#f3c75f','#df765c'][j%3]}/>)}
    </g>)}</g>
    <g opacity=".9">{[18,55,1390,1425].map((x,i)=><Sprig key={x} x={x} y={590} scale={1.2+(i%2)*.4} color="#427858"/>)}</g>
  </svg>;
}

export function Bloom({ className = '' }) {
  return <svg className={className} viewBox="0 0 250 170" aria-hidden="true">
    <g fill="#83a77c"><path d="M110 145 Q25 127 12 69 Q81 74 110 145"/><path d="M142 145 Q202 76 244 82 Q223 138 142 145"/><path d="M107 138 Q53 85 60 34 Q108 67 107 138"/><path d="M149 138 Q168 65 207 44 Q204 106 149 138"/></g>
    {[ [50,58],[191,57],[28,105],[218,108] ].map(([x,y],i)=><g key={x} transform={'translate('+x+' '+y+')'} fill={i%2?'#eaa471':'#e8896a'}>{[0,60,120,180,240,300].map(a=><ellipse key={a} cy="-8" rx="5" ry="9" transform={'rotate('+a+')'}/>)}<circle r="4" fill="#f7d17a"/></g>)}
  </svg>;
}
