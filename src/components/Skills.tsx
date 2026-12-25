import { useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories, skillEvidence } from '../data/portfolio';
import { SectionHeading } from './fx';

export default function Skills() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState('');
  const category = skillCategories[active];
  return (
    <>
      <SectionHeading kicker="Toolkit" title="Skills & interests" />
      <div className="gutter">
        <div className="switches">
          {skillCategories.map((c, i) => (
            <button
              key={c.id}
              aria-pressed={active === i}
              className="pill frost"
              onClick={() => {
                setActive(i);
                setSelected('');
              }}
            >
              {c.title}
            </button>
          ))}
        </div>
        <div className="skill-grid">
          {category.skills.map((s) => (
            <motion.button
              className="frost skill"
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              key={s.name}
              aria-expanded={selected === s.name}
              onClick={() => setSelected(selected === s.name ? '' : s.name)}
            >
              <span className="tile">{s.mono}</span>
              <strong>{s.name}</strong>
              <span>{s.note || category.subtitle}</span>
              <span className="evidence">{skillEvidence[s.name]?.join(' · ')}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </>
  );
}
