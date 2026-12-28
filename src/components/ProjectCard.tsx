import { ArrowUpRight, CalendarCheck2, Check, Droplet, HeartPulse } from 'lucide-react';
import type { Project } from '../data/portfolio';

export function ProjectVisual({ project }: { project: Project }) {
  const attendance = project.id === 'attendance-management';
  return (
    <div className={'art ' + (attendance ? 'study' : 'donor')} aria-hidden>
      {attendance ? (
        <div className="calendar">
          <strong>
            <CalendarCheck2 /> Attendance
          </strong>
          <div>
            {Array.from({ length: 21 }, (_, i) => (
              <span key={i} className={i % 7 === 6 || i === 10 ? 'absent' : ''}>
                {i % 7 === 6 || i === 10 ? i + 1 : <Check />}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="blood">
          <Droplet fill="url(#ruby)" strokeWidth={0.4}>
            <defs>
              <linearGradient id="ruby" x2=".7" y2="1">
                <stop stopColor="#ffb4ce" />
                <stop offset=".6" stopColor="#e6335d" />
                <stop offset="1" stopColor="#841130" />
              </linearGradient>
            </defs>
          </Droplet>
          <HeartPulse />
        </div>
      )}
    </div>
  );
}

export default function ProjectCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  return (
    <button className="frost work" onClick={() => onOpen(project)}>
      <ProjectVisual project={project} />
      <div className="work-copy">
        <div className="eyebrow">
          {project.genre} · {project.year}
        </div>
        <h3>
          {project.title} <ArrowUpRight />
        </h3>
        <p>{project.logline}</p>
        <span className="try-demo">Try interactive demo <ArrowUpRight/></span>
      </div>
    </button>
  );
}
