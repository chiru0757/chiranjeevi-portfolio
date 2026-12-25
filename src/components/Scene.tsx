import { useRef, type ReactNode } from 'react';
import { useTrackProgress } from '../hooks/sectionProgress';

export default function Scene({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useTrackProgress(id, ref);
  return (
    <section id={id} ref={ref} className="scene">
      {children}
    </section>
  );
}
