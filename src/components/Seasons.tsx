import { useState } from 'react';
import { motion } from 'framer-motion';
import { seasons } from '../data/portfolio';
import { SectionHeading } from './fx';

export default function Seasons() {
  const [active, setActive] = useState(0);
  const season = seasons[active];
  return (
    <>
      <SectionHeading kicker="Four chapters" title="My journey" />
      <div className="gutter">
        <div className="switches">
          {seasons.map((s, i) => (
            <button className="pill frost" key={s.number} aria-pressed={active === i} onClick={() => setActive(i)}>
              {s.title}
            </button>
          ))}
        </div>
        <motion.div
          key={season.number}
          className="timeline frost"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <div className="eyebrow">{season.period}</div>
            <h3>{season.title}</h3>
            <p>{season.synopsis}</p>
          </div>
          <div>
            {season.episodes.map((e) => (
              <article key={e.code}>
                <div className="eyebrow">{e.runtime}</div>
                <h4>{e.title}</h4>
                <p>{e.description}</p>
                <div className="chips">
                  {e.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
}
