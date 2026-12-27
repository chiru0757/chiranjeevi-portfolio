import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight, Award, BriefcaseBusiness, CodeXml, Download, Eye, FileText, FolderCode,
  GraduationCap, List, Mail, Maximize2, Minimize2, Moon, Sparkles, Sun, UserRound, X,
} from 'lucide-react';
import { profile, projects, viewerProfiles, type ProfileId, type Project, type SectionId } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import ContinueWatching from './ContinueWatching';
import './explore.css';

type Props = {
  order: SectionId[];
  profileId: ProfileId;
  onGo: (id: string) => void;
  onClose: () => void;
  onSwitch: (id: ProfileId) => void;
  onProject: (project: Project) => void;
  onResume: () => void;
};

const sections = [
  { id: 'about', name: 'About me', Icon: UserRound, tint: '#79bdff' },
  { id: 'education', name: 'Education', Icon: GraduationCap, tint: '#66eddb' },
  { id: 'experience', name: 'Experience', Icon: BriefcaseBusiness, tint: '#b2ec7a' },
  { id: 'originals', name: 'Projects', Icon: FolderCode, tint: '#ffca76' },
  { id: 'skills', name: 'Skills', Icon: CodeXml, tint: '#ff887a' },
  { id: 'moments', name: 'Certificates', Icon: Award, tint: '#ff8fc5' },
  { id: 'story', name: 'Résumé', Icon: FileText, tint: '#bf96ff' },
  { id: 'contact', name: 'Contact', Icon: Mail, tint: '#96a2ff' },
] as const;

function point(deg: number, radius: number) {
  const a = deg * Math.PI / 180;
  return [50 + radius * Math.sin(a), 50 - radius * Math.cos(a)];
}

// The pointer hit area follows the wedge, including the hole around the logo.
function wedge(angle: number) {
  const arc = (radius: number) => Array.from({length: 25}, (_, i) =>
    point(angle + (i / 24 - 0.5) * 45, radius).map(n => n.toFixed(3) + '%').join(' '));
  return 'polygon(' + [...arc(50), ...arc(19).reverse()].join(',') + ')';
}
const slices = sections.map((s, i) => {
  const [x,y] = point(i * 45, 35);
  return {...s, clip: wedge(i * 45), x: x+'%', y: y+'%'};
});

export function DialIcon() {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden>
      {sections.map((s,i) => (
        <path key={s.id} d="M9.65 3.31 A9 9 0 0 1 14.35 3.31" stroke={s.tint}
          strokeWidth="3.3" strokeLinecap="round" transform={'rotate('+i*45+' 12 12)'} />
      ))}
      <circle cx="12" cy="12" r="3.6" fill="currentColor" />
    </svg>
  );
}

const themes = ['Aurora', 'Pearl', 'Midnight'];
function preference(key: string) {
  try { return localStorage.getItem('chiru-dial-' + key); } catch { return null; }
}
function save(key: string, value: string) {
  try { localStorage.setItem('chiru-dial-' + key, value); } catch { /* private browsing */ }
}

export default function ExploreMenu({ order, profileId, onGo, onClose, onSwitch, onProject, onResume }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { lock, unlock } = useSmoothScroll();
  const [list, setList] = useState(false);
  const [theme, setTheme] = useState(() => Math.max(0, themes.indexOf(preference('theme') || '')));
  const [compact, setCompact] = useState(() => preference('size') === 'small');
  const [selected, setSelected] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const current = selected === null ? null : slices[selected];
  const lit = hover ?? selected;
  const accent = lit === null ? '#8cbaff' : slices[lit].tint;

  useLayoutEffect(() => {
    const el = dialog.current!;
    lock();
    el.showModal();
    return () => { el.close(); unlock(); };
  }, [lock, unlock]);

  // Release the native dialog and Lenis lock before scrolling or opening another dialog.
  function finish(action?: () => void) {
    onClose();
    if (action) requestAnimationFrame(() => action());
  }
  const go = (id: string) => finish(() => {
    onGo(id);
    const target = document.getElementById(id);
    if (target) {
      target.tabIndex = -1;
      target.focus({preventScroll: true});
    }
  });
  const jump = (id: string, label: string) => <button onClick={() => go(id)}>{label}</button>;
  const extra = {
    about: <>{jump('journey', 'Journey')}{jump('picks', 'Highlights')}</>,
    education: <>{jump('journey', 'Journey')}{jump('story', 'Résumé')}</>,
    experience: <>{jump('originals', 'Projects')}{jump('skills', 'Skills')}</>,
    originals: projects.map(p => <button key={p.id} title={p.title} onClick={() => finish(() => onProject(p))}>
      {p.id === 'attendance-management' ? 'Attendance' : p.title.replace(/ Website$/, '')}
    </button>),
    skills: <>{jump('originals', 'Projects')}{jump('moments', 'Certificates')}</>,
    moments: <>{jump('activities', 'Activities')}{jump('picks', 'Highlights')}</>,
    story: <>
      <button onClick={() => finish(onResume)}><Eye />Preview</button>
      <a href={profile.resumePdf} download="Chiranjeevi_Resume.pdf"><Download />PDF</a>
    </>,
    contact: <>
      <a href={'mailto:' + profile.email}>Email</a>
      <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
    </>,
  };

  return createPortal(
    <dialog ref={dialog} aria-label="Explore portfolio" className="explorer" data-lenis-prevent
      data-theme={themes[theme]} data-compact={compact} style={{'--tint': accent} as CSSProperties}
      onCancel={e => {e.preventDefault(); finish();}}
      onClick={e => { if (e.target === e.currentTarget) finish(); }}
      onKeyDown={e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          e.stopPropagation();
          if (!e.repeat) finish();
        }
        if (list) return;
        const keys = ['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'];
        const i = keys.indexOf(e.key);
        if (i < 0) return;
        e.preventDefault();
        const next = ((selected ?? (i < 2 ? 0 : -1)) + (i < 2 ? 7 : 1)) % 8;
        setHover(null);
        setSelected(next);
        e.currentTarget.querySelectorAll<HTMLButtonElement>('.slice')[next].focus();
      }}
    >
      <div className="dial-panel">
        <div className="dial-head">
          <div className="dial-tabs">
            <button aria-pressed={!list} onClick={() => setList(false)}><DialIcon />Wheel</button>
            <button aria-pressed={list} onClick={() => setList(true)}><List />List</button>
          </div>
          <button className="dial-x" aria-label="Close menu" onClick={() => finish()}><X /></button>
        </div>
        {list ? (
          <div className="dropdown frost">
            <ContinueWatching order={order} onGo={go} />
            <p className="eyebrow">Viewing mode</p>
            <div className="modes">
              {viewerProfiles.map(p => (
                <button key={p.id} title={p.blurb} aria-pressed={profileId === p.id}
                  onClick={() => finish(() => onSwitch(p.id))}>{p.name}</button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <nav aria-label="Portfolio wheel" className="dial" onPointerLeave={() => setHover(null)}>
              {slices.map(({id, name, Icon, tint, clip, x, y}, i) => (
                <button key={id} className="slice" aria-pressed={selected === i} aria-controls="dial-actions"
                  data-lit={lit === i} style={{'--tone':tint, clipPath:clip, '--angle':i*45+'deg'} as CSSProperties}
                  onPointerEnter={e => { if (e.pointerType === 'mouse') setHover(i); }}
                  onClick={() => { if (selected === i) go(id); else setSelected(i); }}>
                  <span style={{left:x, top:y}}><Icon />{name}</span>
                </button>
              ))}
              <i className="dial-needle" aria-hidden style={{transform:'rotate('+(lit ?? 0)*45+'deg)',opacity:lit === null ? 0 : 1}} />
              <button className="dial-core" aria-label={current ? 'Go to '+current.name : 'Go home'}
                onPointerEnter={() => setHover(null)} onClick={() => go(current?.id ?? 'top')}>
                <img src="/chiranjeevi-portfolio/favicon.svg" alt="" />
                <span>{current?.name ?? 'Home'} <ArrowUpRight /></span>
              </button>
            </nav>
            <div id="dial-actions" aria-live="polite">
              {current ? (
                <div className="dial-options" key={current.id} style={{'--tone':current.tint} as CSSProperties}>
                  <button className="dial-go" onClick={() => go(current.id)}>View {current.name}<ArrowUpRight /></button>
                  <div>{extra[current.id]}</div>
                </div>
              ) : (
                <div className="dial-hint">
                  <strong>Choose a section</strong>
                  <span>Select a slice to reveal its shortcuts.</span>
                </div>
              )}
            </div>
            <div className="dial-prefs">
              {themes.map((name, i) => {
                const Icon = [Sparkles, Sun, Moon][i];
                return <button key={name} aria-label={name + ' theme'} title={name} aria-pressed={theme === i}
                  onClick={() => {setTheme(i); save('theme', name);}}><Icon /></button>;
              })}
              <button title={compact ? 'Full size' : 'Compact size'} aria-label={compact ? 'Full size' : 'Compact size'}
                onClick={() => {setCompact(!compact); save('size', compact ? 'full' : 'small');}}>
                {compact ? <Maximize2 /> : <Minimize2 />}
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>, document.body
  );
}
