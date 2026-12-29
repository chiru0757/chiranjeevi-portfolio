import { ArrowUpRight, Github } from 'lucide-react';
import { profile, projects, type Project } from '../data/portfolio';
import { SectionHeading, Tilt } from './fx';
import GitActivity from './GitActivity';
import ProjectCard from './ProjectCard';

export default function Originals({ onOpen }: { onOpen: (p: Project) => void }) {
  return (
    <>
      <SectionHeading
        kicker="Selected work"
        title="Projects"
        aside={
          <a className="pill frost" href={profile.links.github} rel="noreferrer" target="_blank">
            <Github /> More on GitHub <ArrowUpRight />
          </a>
        }
      />
      <div className="gutter showcase">
        {projects.map((p) => (
          <Tilt max={1.4} glare={false} key={p.id} className="rounded-3xl">
            <ProjectCard project={p} onOpen={onOpen} />
          </Tilt>
        ))}
      </div>
      <div className="gutter"><GitActivity/></div>
    </>
  );
}
