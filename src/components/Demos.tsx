import { useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';

const students=['Aarav','Diya','Ishaan','Meera','Ravi','Zoya'];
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
const samples = [
  { id: '01', course: 'BCA', issue: 'Late arrival', step: 0 },
  { id: '02', course: 'BBA', issue: 'ID card', step: 1 },
  { id: '03', course: 'BCom', issue: 'Uniform', step: 2 },
];
const stages = ['Pending', 'Under review', 'Confirmed', 'Resolved'];
const actions = ['Review', 'Confirm', 'Resolve'];

function CaseReview() {
  const [cases, setCases] = useState(samples);
  const resolved = cases.filter(item => item.step === actions.length).length;
  return <>
    <div className="demo-line">
      <strong aria-live="polite">{resolved} of {cases.length} resolved</strong>
      <span>{cases.length - resolved} open</span>
    </div>
    <progress aria-label="Resolved cases" value={resolved} max={cases.length} />
    <ul className="case-list">
      {cases.map(({id, issue, course, step}) => (
        <li key={id}>
          <div>
            <strong>{issue}</strong>
            <small aria-live="polite">{course} · {stages[step]}</small>
          </div>
          {step < actions.length ? (
            <button type="button" aria-label={actions[step] + ' ' + issue + ' case'}
              onClick={() => setCases(items => items.map(item =>
                item.id === id ? { ...item, step: step + 1 } : item
              ))}>
              {actions[step]}
            </button>
          ) : <Check aria-hidden="true" />}
        </li>
      ))}
    </ul>
  </>;
}

export default function Demo({attendance}:{attendance:boolean}){
  const [round,reset]=useState(0);
  return <div className="live-demo">
    <div className="demo-line"><div className="eyebrow">Interactive demo</div><button aria-label="Reset demo" onClick={()=>reset(i=>i+1)}><RotateCcw/> Reset</button></div>
    <p>{attendance?'Tap a student to change attendance.':'Review, confirm and resolve incidents.'} Fictional data only.</p>
    {attendance?<Register key={round}/>:<CaseReview key={round}/>}
  </div>
}
