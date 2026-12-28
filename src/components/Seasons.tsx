import { useState } from 'react';
import { motion } from 'framer-motion';
import { seasons, experience } from '../data/portfolio';
import { SectionHeading } from './fx';

export default function Seasons() {
  const [active, setActive] = useState(0);
  const chapters=[...seasons.slice(0,3),{
    number:5, title:'Internships', period:'2026 – 2027',
    synopsis:'From testing repayment records to building full-stack applications.',
    episodes:experience.map(x=>({code:x.company,title:x.role+' · '+x.company,description:x.points.join(' '),runtime:x.period,tags:[] as string[]})),
  },seasons[3]];
  const season = chapters[active];
  return (
    <>
      <SectionHeading kicker="Five chapters" title="My journey" />
      <div className="gutter">
        <div className="switches chapter-nav">
          {chapters.map((s, i) => (
            <button className="pill frost" key={s.number} aria-pressed={active === i} onClick={() => setActive(i)}>
              {s.title}
            </button>
          ))}
        </div>
        <motion.div
          key={season.number}
          className="timeline frost"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div>
            <div className="chapter-counter" aria-hidden>0{active+1}</div>
            <div className="eyebrow">{season.period}</div>
            <h3>{season.title}</h3>
            <p>{season.synopsis}</p>
          </div>
          <div>
            {season.episodes.map((e,i) => (
              <motion.article key={e.code} initial={{opacity:0,x:16}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:.45,delay:.12*i}}>
                <div className="eyebrow">{e.runtime}</div>
                <h4>{e.title}</h4>
                <p>{e.description}</p>
                <div className="chips">
                  {e.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
}
