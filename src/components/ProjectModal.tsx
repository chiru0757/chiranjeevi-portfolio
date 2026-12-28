import { ArrowRight, Check, X } from 'lucide-react';
import { projects, type Project } from '../data/portfolio';

import Demo from './Demos';
import Overlay from './Overlay';

export default function ProjectModal({
  project,
  onClose,
  onSwitch,
}: {
  project: Project;
  onClose: () => void;
  onSwitch: (p: Project) => void;
}) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <Overlay title={project.title} onClose={onClose}>
      <div key={project.id} className="project-detail">
        <button className="icon-btn close" aria-label="Close project" onClick={onClose}>
          <X />
        </button>

        <div className="work-copy">
          <div className="eyebrow">
            {project.genre} · {project.year}
          </div>
          <h2>{project.title}</h2>
          <p>{project.logline}</p>
          <Demo attendance={project.id==='attendance-management'}/>
          <h3>My contribution</h3>
          {project.build.map((b) => (
            <p key={b}>{b}</p>
          ))}
          <div className="chips">
            {project.features.map((f) => (
              <span key={f}>
                <Check /> {f}
              </span>
            ))}
          </div>
          {project.stack.length > 0 && <p>{project.stack.join(' · ')}</p>}
          {project.metrics.map((m) => (
            <p key={m.label}>
              {m.value} {m.label}
            </p>
          ))}
          {project.github && (
            <a className="pill frost" href={project.github} rel="noreferrer" target="_blank">
              GitHub
            </a>
          )}
          {projects.length > 1 && (
            <button className="pill primary" onClick={() => onSwitch(next)}>
              Next project <ArrowRight />
            </button>
          )}
        </div>
      </div>
    </Overlay>
  );
}
