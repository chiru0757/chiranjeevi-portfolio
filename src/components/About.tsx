import { BriefcaseBusiness, GraduationCap, MapPin, Users } from 'lucide-react';
import { education, experience, profile } from '../data/portfolio';
import { SectionHeading } from './fx';

export default function About() {
  const college = education[0];
  return (
    <>
      <SectionHeading kicker="Background" title="About me" />
      <div className="gutter about-grid">
        <article className="frost bio">
          <div className="eyebrow">
            <MapPin /> {profile.location}
          </div>
          <h3>Professional summary</h3>
          <p>{profile.intro}</p>
          <div className="chips">
            {profile.interests.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </article>
        <div className="about-side">
          <article className="frost">
            <GraduationCap />
            <div>
              <h3>{college.school}</h3>
              <p>
                BCA · {college.period} · <a className="education-link" href="#education">View education</a>
              </p>
            </div>
          </article>
          <article className="frost">
            <Users />
            <div>
              <h3>CDC Coordinator &amp; Technical Head</h3>
              <p>Student leadership and event management</p>
            </div>
          </article>
        </div>
      </div>
      <div className="gutter" id="experience">
        <h3 className="subhead">Internships</h3>
        <div className="pairs">
          {experience.map((x) => (
            <article className="frost job" key={x.company}>
              <div className="eyebrow">
                <BriefcaseBusiness /> {x.period}
              </div>
              <h3>{x.role}</h3>
              <p>
                {x.company} · {x.place}
              </p>
              <ul>
                {x.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
