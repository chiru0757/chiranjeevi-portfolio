import {useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, Expand} from 'lucide-react';
import type {Certification} from '../data/portfolio';

export default function Gallery({
  list,
  open,
  label = 'Certificate carousel',
}: {
  list: Certification[];
  open: (i:number) => void;
  label?: string;
}) {
  const [index,set]=useState(0);
  const start=useRef<number|null>(null);
  const swipe=useRef(false);
  const n=list.length;
  const step=(by:number)=>set(i=>(i+by+n)%n);
  return <div className="gallery" role="region" aria-label={label} onKeyDown={e=>{
    if(e.key==='ArrowRight')step(1);
    if(e.key==='ArrowLeft')step(-1);
  }}>
    <div className="coverflow"
      onPointerDown={e=>{start.current=e.clientX;swipe.current=false}}
      onPointerCancel={()=>{start.current=null}}
      onPointerUp={e=>{
        if(start.current!==null&&Math.abs(e.clientX-start.current)>32){swipe.current=true;step(e.clientX<start.current?1:-1)}
        start.current=null;
      }}>
      {(n===1?[0]:n===2?[0,1]:[-1,0,1]).map(delta=>{
        const i=(index+delta+n)%n;
        const c=list[i];
        return <button key={c.name} data-pos={delta} tabIndex={delta===0?0:-1}
          aria-label={delta?'Show '+c.name:(c.link?'Preview ':'Course details for ')+c.name}
          onClick={e=>{if(e.detail&&swipe.current)return; if(delta)step(delta);else open(i)}}>
          {c.link ? <img loading="lazy" draggable={false} alt={c.name} src={c.link.replace('/assets/', '/previews/').replace(/\.pdf$/i,'.webp')}/> :
            <span className="course-summary"><span>Course overview</span><strong>{c.issuer}</strong><span>{c.name}</span></span>}
          {!delta&&<Expand/>}
        </button>;
      })}
    </div>
    <div className="gallery-controls">
      <button className="icon-btn" disabled={n<2} aria-label="Previous in gallery" onClick={()=>step(-1)}><ArrowLeft/></button>
      <div aria-live="polite"><span>{index+1} / {n} · {list[index].issuer}</span><b>{list[index].name}</b></div>
      <button className="icon-btn" disabled={n<2} aria-label="Next in gallery" onClick={()=>step(1)}><ArrowRight/></button>
    </div>
  </div>
}
