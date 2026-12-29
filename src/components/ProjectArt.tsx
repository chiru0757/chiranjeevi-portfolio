// Vector covers stay sharp at every width. The UI shown here uses the demos' sample data.
function Register() {
  return (
    <g className="art-subject">
      <defs>
        <linearGradient id="ledger" x2=".5" y2="1">
          <stop stopColor="#549fff"/><stop offset=".45" stopColor="#244fb8"/><stop offset="1" stopColor="#101d57"/>
        </linearGradient>
        <linearGradient id="ice" x2=".7" y2="1">
          <stop stopColor="white"/><stop offset=".48" stopColor="#64eeff"/><stop offset="1" stopColor="#1198df"/>
        </linearGradient>
        <rect id="sheet" width="276" height="212" rx="24"/>
      </defs>
      <g transform="translate(158 99) rotate(-10) skewX(3)">
        {[26,13,0].map(d => (
          <use key={d} href="#sheet" y={d} fill={d ? '#142e81' : 'url(#ledger)'}
            fillOpacity={d ? .72 : 1} stroke="url(#ice)" strokeWidth="1.5" strokeOpacity={d ? .55 : .92}/>
        ))}
        <path d="M1 53H275" stroke="#ccf8ff" opacity=".45"/>
        {[35,65,211,241].map(x=><g key={x}>
          <circle cx={x} cy="22" r="9" fill="#122765"/>
          <rect x={x-5} y="-14" width="10" height="40" rx="5" fill="url(#ice)"/>
        </g>)}
        {Array.from({length:28},(_,i)=>{
          const on = ![3,6,7,12,13,16,21].includes(i);
          return <g key={i} transform={`translate(${21+i%7*34} ${67+Math.floor(i/7)*34})`}>
            <rect width="26" height="26" rx="6" fill={on?'#9af5ff':'#0a1c56'} fillOpacity={on ? .25 : .56}/>
            {on && <path d="m7 13 4 4 8-9" fill="none" stroke="#b8fbff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>}
          </g>;
        })}
      </g>
      <g className="art-badge" transform="translate(444 240)">
        <circle r="62" cy="7" fill="#0461a2" stroke="#37bfff"/>
        <circle r="62" fill="url(#ice)" stroke="#e0fdff" strokeWidth="2"/>
        <circle r="53" fill="none" stroke="#edffff" strokeOpacity=".6" strokeDasharray="1 4"/>
        <path d="m-25 1 17 17 34-37" fill="none" stroke="#082e68" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
    </g>
  );
}

function Pulse() {
  return (
    <>
      <defs>
        <radialGradient id="ruby" cx=".34" cy=".32" r=".75">
          <stop stopColor="#ff9395"/><stop offset=".37" stopColor="#ff385e"/>
          <stop offset=".78" stopColor="#980431"/><stop offset="1" stopColor="#ff547a"/>
        </radialGradient>
        <linearGradient id="rim" x2=".2" y2="1">
          <stop stopColor="#fff9e9"/><stop offset=".5" stopColor="#ff617a"/><stop offset="1" stopColor="#ffd1b4"/>
        </linearGradient>
        <linearGradient id="signal">
          <stop stopColor="#ff4074" stopOpacity="0"/><stop offset=".38" stopColor="#fff"/>
          <stop offset=".62" stopColor="#fff"/><stop offset="1" stopColor="#ff4074" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {[0,1,2,3].map(i=><ellipse key={i} cx="320" cy="301" rx={83+i*i*17} ry={10+i*i*3}
        fill="none" stroke="#ff7591" strokeOpacity={.55-i*.11}/>)}
      <ellipse cx="320" cy="300" rx="80" ry="5" fill="#ff567e" filter="url(#haze-red)"/>
      <g className="art-subject">
        <path d="M320 43 C303 84 231 145 231 193 A89 89 0 0 0 409 193 C409 145 337 84 320 43Z"
          fill="url(#ruby)" stroke="url(#rim)" strokeWidth="2"/>
        <path d="M317 68Q301 108 250 172Q251 142 317 68" fill="#ffeddf" opacity=".8"/>
        <path d="M249 222Q299 304 390 229Q327 319 249 222" fill="#ff94b4" opacity=".62"/>
        <path d="M348 101Q390 164 392 191" stroke="#ffbfbb" fill="none" strokeWidth="4" opacity=".55"/>
      </g>
      <g fill="none" stroke="url(#signal)" strokeWidth="4" strokeLinejoin="round">
        <path id="heartbeat" d="M24 191H123L137 178L152 202L165 191H268L285 172L303 215L327 133L347 229L365 191H465L483 177L502 199L513 191H616"/>
        <use href="#heartbeat" strokeWidth="9" filter="url(#haze-red)"/>
        <use href="#heartbeat" className="signal-trace" stroke="white" strokeDasharray="55 825"/>
      </g>
    </>
  );
}

export default function ProjectArt({attendance}:{attendance:boolean}) {
  const tone = attendance ? 'blue' : 'red';
  const accent = attendance ? '#8cefff' : '#ff8499';
  return (
    <svg className={`project-art ${tone}`} viewBox="0 0 640 360" aria-hidden="true" focusable="false">
      <defs>
        <filter id={`haze-${tone}`} x="-50%" y="-200%" width="200%" height="500%">
          <feGaussianBlur stdDeviation="6"/>
        </filter>
        <pattern id={`stars-${tone}`} width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="14" cy="14" r="1" fill={accent} opacity=".28"/>
        </pattern>
      </defs>
      <rect width="640" height="360" fill={`url(#stars-${tone})`}/>
      <g transform={attendance?'rotate(-18 320 180)':'rotate(21 320 180)'} fill="none" stroke={accent}>
        <ellipse cx="320" cy="180" rx="284" ry="112" opacity=".28"/>
        <ellipse cx="320" cy="180" rx="327" ry="133" opacity=".46" strokeDasharray="2 8"/>
        <circle cx="36" cy="180" r="5" fill={accent}/>
        <circle cx="604" cy="180" r="4" fill={accent}/>
      </g>
      {[[103,86,1],[506,79,.68],[565,249,.84],[127,279,.52]].map(([x,y,k])=>
        <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
          <circle r="10" fill={accent} filter={`url(#haze-${tone})`}/>
          <path d="M0 -13Q1 -1 12 0Q1 1 0 13Q-1 1 -12 0Q-1 -1 0 -13" fill="white"/>
        </g>
      )}
      {attendance ? <Register/> : <Pulse/>}
    </svg>
  );
}
