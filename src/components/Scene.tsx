import { useEffect, useRef, type ReactNode } from 'react';
import { useTrackProgress } from '../hooks/sectionProgress';
import { useReducedMotionPref } from '../hooks/useMedia';

export default function Scene({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();
  useTrackProgress(id, ref);

  useEffect(() => {
    const section = ref.current;
    if (!section || reduced || !('IntersectionObserver' in window)) return;
    // Animate on arrival without hiding content during a fast jump or anchor navigation.
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('scene-enter');
        observer.unobserve(target);
      }
    });
    for (const block of section.children) {
      if (block.matches('.gutter, .wrap')) observer.observe(block);
    }
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <section id={id} ref={ref} className="scene">
      {children}
    </section>
  );
}
