import { useEffect, useRef } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  FileText,
  FolderCode,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Play,
} from 'lucide-react';
import { certifications, education, experience, profile, projects } from '../data/portfolio';
import { Particles } from './fx';
import { useSmoothScroll } from '../hooks/smoothScroll';

const stats = [
  { Icon: GraduationCap, value: education[0].score.replace('CGPA ', ''), label: 'BCA CGPA', id: 'about' },
  { Icon: FolderCode, value: projects.length, label: 'Projects', id: 'originals' },
  { Icon: Award, value: certifications.length, label: 'Certificates', id: 'moments' },
  { Icon: BriefcaseBusiness, value: experience.length, label: 'Internships', id: 'experience' },
];

export function SocialLinks() {
  return (
    <div className="socials">
      <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <Github />
      </a>
      <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <Linkedin />
      </a>
      <a href={'mailto:' + profile.email} aria-label="Email">
        <Mail />
      </a>
    </div>
  );
}

// A normalized outline for the square portrait, keeping the original photo intact.
const silhouette =
  'M0 600V500Q10 464 24 423Q29 377 44 372Q52 365 198 321Q220 305 233 289L233 267L222 247Q214 253 208 249Q187 229 191 204Q194 197 204 202Q187 147 201 109Q203 91 226 79Q244 65 273 66Q298 52 345 70Q377 77 398 111Q408 132 400 150L387 204Q399 194 399 207Q398 233 386 248L379 251Q374 264 356 280L354 305Q366 327 385 334L524 385Q534 389 538 429L580 600Z';

export function Orbit() {
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scene.current;
    if (!el || !window.matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return;
    const move = (e: PointerEvent) => {
      if(el.getBoundingClientRect().bottom<0)return;
      el.style.setProperty('--rx', (0.5-e.clientY/window.innerHeight)*7+'deg');
      el.style.setProperty('--ry', (e.clientX/window.innerWidth-0.5)*10+'deg');
      el.style.setProperty('--dx', (e.clientX / window.innerWidth - 0.5) * 18 + 'px');
      el.style.setProperty('--dy', (e.clientY / window.innerHeight - 0.5) * 14 + 'px');
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return (
    <div className="orbit" ref={scene}>
      <div className="aura" />
      <svg viewBox="0 0 600 600" className="orbit-lines" fill="none" aria-hidden>
        <defs>
          <linearGradient id="rim" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#456aff" stopOpacity="0" />
            <stop offset=".33" stopColor="#718bff" stopOpacity=".6" />
            <stop offset=".64" stopColor="#999fff" stopOpacity=".15" />
            <stop offset=".9" stopColor="#bde5ff" />
            <stop offset="1" stopColor="#7586ff" stopOpacity=".2" />
          </linearGradient>
          <path id="glint" d="M-13 0 Q0 -.8 0 -15 Q.8 0 13 0 Q0 .8 0 15 Q-.8 0 -13 0" fill="white" />
        </defs>
        {[218, 247, 278].map((r, i) => (
          <circle
            key={r}
            cx="300"
            cy="324"
            r={r}
            stroke="url(#rim)"
            opacity={1 - i * 0.27}
            strokeWidth={i === 0 ? 1.8 : 0.9}
            strokeDasharray={i === 2 ? '2 6' : undefined}
          />
        ))}
        <ellipse cx="300" cy="327" rx="392" ry="117" transform="rotate(-27 300 327)" stroke="url(#rim)" />
        <ellipse
          cx="300"
          cy="327"
          rx="406"
          ry="126"
          transform="rotate(-27 300 327)"
          stroke="url(#rim)"
          opacity=".36"
        />
        {[
          [113, 163, 1],
          [512, 269, 0.62],
          [571, 109, 1.35],
          [44, 326, 0.55],
          [432, 61, 0.44],
          [157, 308, 0.4],
        ].map(([x, y, s]) => (
          <use key={x} href="#glint" transform={`translate(${x},${y}) scale(${s})`} />
        ))}
      </svg>
      <svg className="portrait" viewBox="0 0 600 600" role="img" aria-label={profile.portrait.alt}>
        <defs>
          <clipPath id="suit">
            <path d={silhouette} />
          </clipPath>
        </defs>
        <image href={profile.portrait.large} width="600" height="600" clipPath="url(#suit)" />
      </svg>
    </div>
  );
}

export default function Hero({ onPlay, onResume }: { onPlay: () => void; onResume: () => void }) {
  const { scrollTo } = useSmoothScroll();
  return (
    <section id="top" className="hero">
      <div className="sky" aria-hidden>
        <Particles count={165} color="180,210,255" />
      </div>
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="status">
              <i />
              Open to opportunities
            </div>
            <h1>
              {profile.fullName}
              <span>.</span>
            </h1>
            <h2>{profile.role}</h2>
            <p><em>{profile.headline}</em></p>
            <p className="mt-3">I'm a final-year BCA student from Bengaluru, driven by curiosity, creativity, and a passion for exploring technology and solving real-world problems.</p>
            <div className="actions">
              <button className="pill primary" onClick={() => scrollTo('#originals')}>
                View projects <ArrowDown />
              </button>
              <button className="pill frost" onClick={onResume}>
                Resume <FileText />
              </button>
            </div>
            <div className="links">
              <SocialLinks />
              <button onClick={onPlay}>
                <Play fill="currentColor" />
                Play intro
              </button>
            </div>
          </div>
          <Orbit />
        </div>
        <div className="stats">
          {stats.map(({ Icon, value, label, id }) => (
            <button key={id} className="frost stat" onClick={() => scrollTo('#' + id)}>
              <span className="tile">
                <Icon />
              </span>
              <span>
                <strong>{String(value).padStart(2, '0')}</strong>
                {label}
              </span>
              <ArrowUpRight className="stat-arrow" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
