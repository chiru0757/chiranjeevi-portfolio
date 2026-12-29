import { useEffect, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useFinePointer, useReducedMotionPref } from '../hooks/useMedia';

const follow = { stiffness: 120, damping: 25, mass: 0.7 };

export default function Lighting() {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const light = useRef<HTMLDivElement>(null);
  const x = useSpring(0, follow);
  const y = useSpring(0, follow);

  useEffect(() => {
    const glow = light.current;
    if (!fine || reduced || !glow) return;
    let surface: HTMLElement | null = null;
    let button: HTMLElement | null = null;
    let frame = 0;

    function resetTargets() {
      surface?.style.removeProperty('--shine-x');
      surface?.style.removeProperty('--shine-y');
      button?.style.removeProperty('translate');
      surface = button = null;
    }
    const clear = () => {
      cancelAnimationFrame(frame);
      resetTargets();
      glow.removeAttribute('data-lit');
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !(e.target instanceof Element) || e.target.closest('dialog')) {
        clear();
        return;
      }
      const target = e.target;
      const {clientX, clientY} = e;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const card = target.closest<HTMLElement>('main .frost');
        const control = target.closest<HTMLElement>('.hero .pill, .mast .pill, .socials a, .desk button, .dial-trigger');
        if (surface !== card || button !== control) resetTargets();
        surface = card;
        button = control;
        if (!glow.hasAttribute('data-lit')) {
          x.jump(clientX);
          y.jump(clientY);
          glow.setAttribute('data-lit', '');
        }
        x.set(clientX);
        y.set(clientY);
        if (surface) {
          const r = surface.getBoundingClientRect();
          surface.style.setProperty('--shine-x', clientX - r.left + 'px');
          surface.style.setProperty('--shine-y', clientY - r.top + 'px');
        }
        if (button) {
          const r = button.getBoundingClientRect();
          button.style.translate = (clientX-r.x-r.width/2)*.075+'px '+(clientY-r.y-r.height/2)*.12+'px';
        }
      });
    };
    document.addEventListener('pointermove', move, {passive:true});
    document.addEventListener('pointerleave', clear);
    window.addEventListener('blur', clear);
    window.addEventListener('scroll', resetTargets, {passive:true});
    return () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', clear);
      window.removeEventListener('blur', clear);
      window.removeEventListener('scroll', resetTargets);
      clear();
    };
  }, [fine, reduced, x, y]);

  return fine && !reduced ? <motion.div aria-hidden ref={light} className="ambient-light" style={{x,y}}/> : null;
}
