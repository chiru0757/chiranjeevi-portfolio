import { ArrowRight } from 'lucide-react';
import type { Project } from '../data/portfolio';
import ProjectArt from './ProjectArt';

export default function ProjectCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  return (
    <button type="button" className="work" onClick={() => onOpen(project)} aria-haspopup="dialog">
      <ProjectArt attendance={project.id === 'attendance-management'} />
      <span className="work-copy">
        <span className="eyebrow">{project.genre} · {project.year}</span>
        <strong>{project.title}</strong>
        <span className="work-summary">{project.logline}</span>
        <span className="try-demo">Try interactive demo <ArrowRight /></span>
      </span>
    </button>
  );
}
