import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { topPicks } from '../data/portfolio';
import { SectionHeading } from './fx';
import { useReducedMotionPref } from '../hooks/useMedia';

export default function TopPicks() {
  const rail = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();
  function slide(dir: number) {
    const row = rail.current!;
    const edge = dir > 0 ? row.scrollWidth - row.clientWidth - row.scrollLeft < 4 : row.scrollLeft < 4;
    row.scrollTo({
      left: edge ? (dir > 0 ? 0 : row.scrollWidth) : row.scrollLeft + dir * (row.children[0].clientWidth + 18),
      behavior: reduced ? 'instant' : 'smooth',
    });
  }
  return (
    <>
      <SectionHeading
        kicker="At a glance"
        title="Highlights"
        aside={
          <div className="flex gap-2">
            <button className="icon-btn" aria-label="Previous highlight" onClick={() => slide(-1)}>
              <ArrowLeft />
            </button>
            <button className="icon-btn" aria-label="Next highlight" onClick={() => slide(1)}>
              <ArrowRight />
            </button>
          </div>
        }
      />
      <div className="wrap rail highlights" ref={rail}>
        {topPicks.map((pick, i) => (
          <article key={pick.title} className="frost">
            <span style={{ color: pick.palette.accent }}>{String(i + 1).padStart(2, '0')}</span>
            <div className="eyebrow">{pick.label}</div>
            <h3>{pick.title}</h3>
            <p>{pick.detail}</p>
          </article>
        ))}
      </div>
    </>
  );
}
