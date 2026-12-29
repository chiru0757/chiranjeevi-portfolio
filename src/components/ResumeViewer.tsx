import { ZoomIn, ZoomOut } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { certifications, education, profile, projects } from '../data/portfolio';
import { EASE, Magnetic, SectionHeading } from './fx';

/** THE FULL STORY — a designed resume preview plus view / download actions. */
export default function ResumeSection({ onView }: { onView: () => void }) {
  return (
    <>
      <SectionHeading kicker="Experience & education" title="Resume" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1.1, ease: EASE }}
          style={{ transformPerspective: 1600 }}
        >
          <button type="button" onClick={onView} className="block w-full overflow-hidden rounded-2xl" aria-label="Enlarge resume">
            <ResumeImage />
          </button>
        </motion.div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-serif text-3xl italic leading-tight text-bone">My background at a glance.</p>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            Explore my internships, projects, skills and education in a one-page resume. Open the PDF to follow the links.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Magnetic className="w-full">
              <button
                type="button"
                data-cursor="view"
                onClick={onView}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-bone px-6 text-[15px] font-bold text-ink transition hover:bg-white"
              >
                View Resume
              </button>
            </Magnetic>
            <Magnetic className="w-full">
              <a
                href={profile.resumePdf}
                download="Chiranjeevi_Resume.pdf"
                data-cursor="link"
                className="glass flex min-h-12 w-full items-center justify-center gap-2 rounded-md px-6 text-[15px] font-semibold text-bone transition hover:bg-white/15"
              >
                Download Resume
              </a>
            </Magnetic>
          </div>
          <dl aria-label="Portfolio totals" className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-white/10 text-center">
            {[
              { v: education[0].score.replace('CGPA ', ''), k: 'CGPA' },
              { v: String(projects.length), k: 'Projects' },
              { v: String(certifications.length), k: 'Certs' },
            ].map((s) => (
              <div key={s.k} className="bg-ink-2 px-2 py-4">
                <dd className="font-display text-3xl leading-none text-bone">{s.v}</dd>
                <dt className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-smoke">{s.k}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}

function ResumeImage() {
  return (
    <img
      src={profile.resumePreview}
      width={1662}
      height={2350}
      alt="K. Chiranjeevi’s one-page resume. Open the PDF for selectable text and links."
      className="block w-full"
      loading="lazy"
    />
  );
}

export function ResumeSheet() {
  const [zoomed, setZoomed] = useState(false);
  return (
    <>
      <div className="flex flex-wrap items-center gap-4 px-4 py-3 text-sm text-bone">
        <button type="button" className="flex items-center gap-2" onClick={() => setZoomed(!zoomed)}>
          {zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
          {zoomed ? 'Fit page' : 'Zoom in'}
        </button>
        <a href={`mailto:${profile.email}`}>Email</a>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
      <div className={zoomed ? 'max-h-[65dvh] overflow-auto' : ''}>
        <div className={zoomed ? 'min-w-[1240px]' : ''}>
          <ResumeImage />
        </div>
      </div>
    </>
  );
}
