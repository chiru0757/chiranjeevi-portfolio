import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { education } from '../data/portfolio';
import { SectionHeading } from './fx';

export default function Education() {
  return (
    <>
      <SectionHeading kicker="Academic background" title="Education" />
      <div className="gutter pairs academics">
        {education.map(({ program, stream, degree, school, period, score, place }) => (
          <article className="frost academic-card" key={school}>
            <div className="academic-row">
              <span className="eyebrow">
                {program === 'BCA' ? <GraduationCap /> : <BookOpen />}
                {stream ? `${program} · ${stream}` : 'Undergraduate'}
              </span>
              <span className="academic-status">{period}</span>
            </div>
            <h3>{school}</h3>
            <p>{degree}</p>
            <div className="academic-row academic-result">
              <strong>{score}</strong>
              <span><MapPin />{place}</span>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
