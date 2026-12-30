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

function CaseShield() {
  return (
    <g className="art-subject">
      <defs>
        <linearGradient id="case-glass" x2=".78" y2="1">
          <stop stopColor="#91ffe0"/><stop offset=".45" stopColor="#13b597"/><stop offset="1" stopColor="#075464"/>
        </linearGradient>
        <linearGradient id="case-rim" x2=".55" y2="1">
          <stop stopColor="white"/><stop offset=".48" stopColor="#56fbd1"/><stop offset=".73" stopColor="#128f92"/><stop offset="1" stopColor="#cefffb"/>
        </linearGradient>
        <path id="case-shield" d="M320 42Q370 78 425 84V155Q425 248 320 305Q215 248 215 155V84Q270 78 320 42Z"/>
      </defs>
      <ellipse cx="320" cy="316" rx="77" ry="5" fill="#4bffd3" filter="url(#haze-mint)" opacity=".5"/>
      <use href="#case-shield" y="8" fill="#064a56" stroke="#46ceb6" strokeWidth="2"/>
      <use href="#case-shield" fill="url(#case-glass)" stroke="url(#case-rim)" strokeWidth="5"/>
      <use href="#case-shield" transform="translate(45 24) scale(.86)" fill="#033143" fillOpacity=".8" stroke="#a3ffed" strokeWidth="2"/>
      <path d="M320 63Q366 94 410 97V158Q410 233 320 284Z" fill="#9affed" opacity=".13"/>
      <path d="m273 170 32 31 63-71" stroke="#3dffca" strokeWidth="24" fill="none" filter="url(#haze-mint)"/>
      <path d="m273 170 32 31 63-71" stroke="#eafffa" strokeWidth="16" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      {[[116,112,-8],[387,202,8]].map(([x,y,angle],i)=>(
        <g key={x} transform={`translate(${x} ${y}) rotate(${angle} 68 28)`}>
          <rect width="138" height="57" rx="15" fill="#082c3e" fillOpacity=".94" stroke="url(#case-rim)" strokeWidth="1.5"/>
          <circle cx="28" cy="28" r="14" fill={i?'#60f0c6':'#ffd68e'}/>
          <path d={i?'M21 28l5 5 9-10':'M28 20v8l6 4'} stroke="#05343c" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <path d="M54 22h64M54 35h39" stroke="#cdfff6" strokeWidth="5" strokeLinecap="round" opacity=".84"/>
        </g>
      ))}
    </g>
  );
}

export default function ProjectArt({attendance}:{attendance:boolean}) {
  const tone = attendance ? 'blue' : 'mint';
  const accent = attendance ? '#8cefff' : '#88ffdd';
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
      {attendance ? <Register/> : <CaseShield/>}
    </svg>
  );
}
