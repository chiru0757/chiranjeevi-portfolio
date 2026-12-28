import {useEffect} from 'react';
import {useFinePointer,useReducedMotionPref} from '../hooks/useMedia';

export default function Lighting(){
  const fine=useFinePointer();
  const reduced=useReducedMotionPref();
  useEffect(()=>{
    if(!fine||reduced)return;
    let lit:HTMLElement|null=null,button:HTMLElement|null=null;
    const clear=()=>{
      lit?.style.removeProperty('--shine-x');
      lit?.style.removeProperty('--shine-y');
      button?.style.removeProperty('translate');
      button=null;
      lit=null;
    };
    function move(e:PointerEvent){
      const target=e.target instanceof Element?e.target:null;
      const surface=target?.closest<HTMLElement>('main .frost')||null;
      const next=target?.closest<HTMLElement>('.hero .pill, .mast .pill, .socials a, .desk button, .dial-trigger')||null;
      if(surface!==lit||button!==next)clear();
      lit=surface;
      button=next;
      if(lit){
        const r=lit.getBoundingClientRect();
        lit.style.setProperty('--shine-x',e.clientX-r.left+'px');
        lit.style.setProperty('--shine-y',e.clientY-r.top+'px');
      }
      if(button){
        const r=button.getBoundingClientRect();
        button.style.translate=(e.clientX-r.x-r.width/2)*.075+'px '+(e.clientY-r.y-r.height/2)*.12+'px';
      }
    }
    document.addEventListener('pointermove',move);
    document.addEventListener('pointerleave',clear);
    return ()=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',clear);clear()};
  },[fine,reduced]);
  return null;
}
