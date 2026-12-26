import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronsRight } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useReducedMotionPref } from '../hooks/useMedia';
import { Orbit } from './Hero';
import './opening.css';

// Project stars from different depths. A short acceleration carries the camera through the logo.
function StarField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const stars = Array.from({length: 450}, () => {
      const angle = Math.random() * 2 * Math.PI;
      const radius = .08 + Math.random() * .93;
      return { x: radius * Math.cos(angle), y: radius * Math.sin(angle), z: Math.random() };
    });
    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 1.5);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
    };
    resize();
    window.addEventListener('resize', resize);
    const start = performance.now();
    let frame = 0;
    function draw(now: number) {
      const t = (now - start) / 1000;
      const {width:w, height:h} = canvas;
      const speed = Math.exp(-(((t - 1.7) / .23) ** 2));
      const travel = .085*t + .26*(1 + Math.tanh((t-1.7)*5));
      const scale = Math.max(w,h) * .54;
      ctx!.clearRect(0,0,w,h);
      ctx!.strokeStyle = '#badbff';
      for (const s of stars) {
        const depth = 1 - ((s.z + travel) % 1);
        const r = scale/depth;
        const rear = scale/(depth+.002+speed*.11);
        ctx!.globalAlpha = Math.min(.8,(1-depth)*.7 + speed*.3);
        ctx!.lineWidth = Math.min(2.3,.6/depth);
        ctx!.beginPath();
        ctx!.moveTo(w/2+s.x*rear,h/2+s.y*rear);
        ctx!.lineTo(w/2+s.x*r,h/2+s.y*r);
        ctx!.stroke();
      }
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true"/>;
}

export default function OpeningSequence({onDone}: {onDone: () => void}) {
  const reduced = useReducedMotionPref();
  useEffect(() => {
    const timer = window.setTimeout(onDone, reduced ? 800 : 4300);
    const skip = (e:KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onDone();
      }
    };
    window.addEventListener('keydown',skip);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown',skip);
    };
  },[onDone,reduced]);

  return (
    <motion.section className="opening" aria-label="Portfolio introduction"
      exit={{opacity:0}} transition={{duration:reduced ? 0 : .36}}>
      {!reduced && <StarField/>}
      <div className="studio" aria-hidden="true">
        <div className="rings"><i/><i/><i/></div>
        <div className="emblem">
          <img src="/chiranjeevi-portfolio/favicon.svg" alt="" />
        </div>
        <div className="flare"/>
      </div>
      {!reduced && <div className="title-card">
        <Orbit/>
        <div className="credits">
          <h1>{profile.fullName}<span>.</span></h1>
          <p>Aspiring Full-Stack Developer</p>
        </div>
      </div>}
      <button className="skip frost" onClick={onDone}>Skip intro <ChevronsRight/></button>
      <div className="film-progress" aria-hidden="true"/>
    </motion.section>
  );
}
