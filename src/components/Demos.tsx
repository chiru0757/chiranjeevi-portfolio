import { useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';

const students=['Aarav','Diya','Ishaan','Meera','Ravi','Zoya'];
const donors=[
  ['D01','A+','Jayanagar'],['D02','B+','Indiranagar'],['D03','O+','Jayanagar'],
  ['D04','AB+','Indiranagar'],['D05','A-','Jayanagar'],['D06','O-','Indiranagar'],
  ['D07','B-','Jayanagar'],['D08','AB-','Indiranagar'],
];

function Register(){
  const [present,set]=useState([true,true,false,true,false,true]);
  const total=present.filter(Boolean).length;
  return <>
    <div className="demo-line"><strong aria-live="polite">{total} of 6 present · {Math.round(total/6*100)}%</strong>
      <button onClick={()=>set(students.map(()=>true))}>Mark all present</button></div>
    <progress value={total} max={6}/>
    <div className="register">{students.map((s,i)=>
      <button key={s} aria-pressed={present[i]} onClick={()=>set(present.map((x,j)=>i===j?!x:x))}>
        {present[i]?<Check/>:<X/>}{s}<small>{present[i]?'Present':'Absent'}</small>
      </button>)}</div>
  </>;
}
function Donors(){
  const [group,setGroup]=useState('');
  const [place,setPlace]=useState('');
  const results=donors.filter(([,g,p])=>(!group||g===group)&&(!place||p===place));
  return <>
    <div className="demo-line">
      <select aria-label="Blood group" value={group} onChange={e=>setGroup(e.target.value)}>
        <option value="">All groups</option>{donors.map(([,g])=><option key={g}>{g}</option>)}
      </select>
      <select aria-label="Area" value={place} onChange={e=>setPlace(e.target.value)}>
        <option value="">All areas</option><option>Indiranagar</option><option>Jayanagar</option>
      </select>
    </div>
    <div className="donors" aria-live="polite" data-lenis-prevent>
      {results.map(([id,g,p])=><div key={id}><b>{g}</b> Donor {id}<span>{p}</span></div>)}
      {!results.length&&<p>No matches. Try another area.</p>}
    </div>
  </>;
}
export default function Demo({attendance}:{attendance:boolean}){
  const [round,reset]=useState(0);
  return <div className="live-demo">
    <div className="demo-line"><div className="eyebrow">Interactive demo</div><button aria-label="Reset demo" onClick={()=>reset(i=>i+1)}><RotateCcw/> Reset</button></div>
    <p>{attendance?'Tap a student to change attendance.':'Filter the donor directory.'} Fictional data only.</p>
    {attendance?<Register key={round}/>:<Donors key={round}/>}
  </div>
}
