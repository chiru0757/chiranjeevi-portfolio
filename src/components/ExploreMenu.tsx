import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight, Award, BriefcaseBusiness, CodeXml, Download, Eye, FileText, FolderCode,
  CalendarCheck2, Droplet, Github, House, Linkedin, Route, Trophy,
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
  { id: 'story', name: 'Resume', Icon: FileText, tint: '#bf96ff' },
  { id: 'contact', name: 'Contact', Icon: Mail, tint: '#96a2ff' },
] as const;

function point(deg: number, radius: number) {
  const a = deg * Math.PI / 180;
  return [50 + radius * Math.sin(a), 50 - radius * Math.cos(a)];
}

// The pointer hit area follows the wedge, including the hole around the logo.
function wedge(angle: number, width = 45, inner = 19) {
  const arc = (radius: number) => Array.from({length: 25}, (_, i) =>
    point(angle + (i / 24 - 0.5) * width, radius).map(n => n.toFixed(3) + '%').join(' '));
  return 'polygon(' + [...arc(50), ...arc(inner).reverse()].join(',') + ')';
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
  const [selected, setSelected] = useState(3);
  const [pinned, setPinned] = useState(false);
  const [rotation, setRotation] = useState(45);
  const [dragging, setDragging] = useState(false);
  const [shortcut, setShortcut] = useState('');
  const gesture = useRef<{
    id: number; x: number; y: number; last: number; turn: number; start: number; index: number;
  } | null>(null);
  const dragged = useRef(false);
  const current = slices[selected];
  const accent = current.tint;
  const angle = selected * 45 + rotation;
  const lastWheel = useRef(-Infinity);

  function select(index: number, pin: boolean) {
    setSelected((index + 8) % 8);
    setPinned(pin);
    setShortcut('');
  }

  function spin(delta: number) {
    setRotation(r => Math.round(r / 45) * 45 + delta * 45);
    select(selected - delta, true);
  }

  // Treat the ring as a physical dial: its labels stay upright as the rim moves.
  function startDrag(e: React.PointerEvent<HTMLButtonElement>, index: number) {
    if (!e.isPrimary || e.button !== 0) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    dragged.current = false;
    gesture.current = {
      id:e.pointerId, x, y, index, start:rotation, turn:0,
      last:Math.atan2(e.clientY - y, e.clientX - x),
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function drag(e: React.PointerEvent<HTMLButtonElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const a = Math.atan2(e.clientY - g.y, e.clientX - g.x);
    const change = a - g.last;
    g.last = a;
    if (Math.hypot(e.clientY - g.y, e.clientX - g.x) < 35) return;
    g.turn += Math.atan2(Math.sin(change), Math.cos(change)) * 180 / Math.PI;
    if (!dragged.current && Math.abs(g.turn) < 5) return;
    dragged.current = true;
    setDragging(true);
    setRotation(g.start + g.turn);
    select(g.index, true);
  }
  function release(e: React.PointerEvent<HTMLButtonElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    gesture.current = null;
    if (!dragged.current) return;
    setRotation(g.start + Math.round(g.turn / 45) * 45);
    setDragging(false);
  }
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
  type Action = {
    label: string; Icon: typeof Mail; color: string; run?: () => void; href?: string; download?: string;
  };
  function jump(id: string, label: string, Icon: typeof Mail, color: string): Action {
    return {label, Icon, color, run: () => go(id)};
  }
  const journey = jump('journey', 'Journey', Route, '#79bdff');
  const highlights = jump('picks', 'Highlights', Sparkles, '#ffca76');
  const work = jump('originals', 'Projects', FolderCode, '#ffca76');
  const related: Record<typeof current.id, Action[]> = {
    about: [journey, highlights],
    education: [journey, jump('story','Resume',FileText,'#bf96ff')],
    experience: [work, jump('skills','Skills',CodeXml,'#ff887a')],
    originals: projects.map(p => {
      const attendance = p.id === 'attendance-management';
      return {
        label: attendance ? 'Attendance' : p.title.replace(/ Website$/, ''),
        Icon: attendance ? CalendarCheck2 : Droplet,
        color: attendance ? '#74d9ff' : '#ff839f',
        run: () => finish(() => onProject(p)),
      };
    }),
    skills: [work, jump('moments','Certificates',Award,'#ff8fc5')],
    moments: [jump('activities','Activities',Trophy,'#66eddb'), highlights],
    story: [
      {label:'Preview', Icon:Eye, color:'#6ee7ce', run:() => finish(onResume)},
      {label:'Download', Icon:Download, color:'#8cc6ff', href:profile.resumePdf, download:'Chiranjeevi_Resume.pdf'},
    ],
    contact: [
      {label:'Email', Icon:Mail, color:'#ff8fc5', href:'mailto:' + profile.email},
      {label:'LinkedIn', Icon:Linkedin, color:'#70d5ff', href:profile.links.linkedin},
      {label:'GitHub', Icon:Github, color:'#d1baff', href:profile.links.github},
    ],
  };
  const actions = related[current.id].slice();
  actions.splice(1, 0, jump(current.id, 'View', ArrowUpRight, accent));
  const step = actions.length === 4 ? 36 : 41;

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
        const direction = i < 2 ? -1 : 1;
        const next = (selected + direction + 8) % 8;
        spin(-direction);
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
            <nav aria-label="Portfolio wheel" className="dial-stage" data-dragging={dragging}
              onPointerLeave={e => {
                if (e.pointerType === 'mouse' && !gesture.current) setPinned(false);
              }}
              style={{'--turn': rotation + 'deg'} as CSSProperties}>
              <div className="dial"
                onWheel={e => {
                  if (e.ctrlKey || e.metaKey || gesture.current || Math.abs(e.deltaY) < 2) return;
                  if (e.timeStamp - lastWheel.current < 130) return;
                  lastWheel.current = e.timeStamp;
                  spin(Math.sign(e.deltaY));
                }}>
                {slices.map(({id, name, Icon, tint, clip, x, y}, i) => (
                  <button key={id} className="slice" aria-expanded={selected === i} aria-controls="dial-actions"
                    data-lit={selected === i} style={{'--tone':tint, clipPath:clip, '--angle':i*45+'deg'} as CSSProperties}
                    onPointerDown={e => startDrag(e,i)} onPointerMove={drag}
                    onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}
                    onPointerEnter={e => {
                      if (e.pointerType === 'mouse' && !pinned && !gesture.current) select(i,false);
                    }}
                    onClick={e => {
                      if (e.detail && dragged.current) return;
                      if (selected === i && pinned) go(id);
                      else select(i,true);
                    }}>
                    <span style={{left:x, top:y}}><Icon />{name}</span>
                  </button>
                ))}
                <i className="dial-needle" aria-hidden style={{transform:'rotate('+selected*45+'deg)'}} />
                <button className="dial-core" aria-label={'Go to '+current.name} onClick={() => go(current.id)}>
                  <img src="/chiranjeevi-portfolio/favicon.svg" alt="" draggable={false} />
                  <span key={shortcut || current.id}>{shortcut || current.name}</span>
                </button>
              </div>
              <div id="dial-actions" aria-label={current.name + ' shortcuts'} role="group">
                {!dragging && actions.map(({label, Icon, run, href, download, color}, i) => {
                  const deg = angle + (i - (actions.length - 1)/2) * step;
                  // Give the text under each icon extra clearance on diagonal arcs.
                  const [x,y] = point(deg, 42.35);
                  const shift = Math.min(1, Math.abs(x - 50) / 28) * 1.4;
                  const view = label === 'View';
                  const attrs = {
                    className:'fan-action' + (view ? ' dial-go' : ''),
                    'aria-label': view ? 'View '+current.name : label,
                    style: {
                      '--tone':color, '--fan-angle':deg+'deg', '--n':i,
                      clipPath:wedge(deg, step - 1.2, 35),
                    } as CSSProperties,
                    onPointerEnter: () => setShortcut(label),
                    onPointerLeave: () => setShortcut(''),
                    onFocus: () => setShortcut(label),
                    onBlur: () => setShortcut(''),
                  };
                  const content = <span style={{left:x+'%',top:(y - shift)+'%'}}><Icon />{label}</span>;
                  const key = current.id + label + rotation;
                  return href ? (
                    <a {...attrs} key={key} href={href} download={download}
                      target={href.startsWith('https:') ? '_blank' : undefined} rel="noreferrer">{content}</a>
                  ) : <button {...attrs} key={key} onClick={run}>{content}</button>;
                })}
              </div>
            </nav>
            <div className="dial-hint">
              <button onClick={() => go('top')}><House /> Home</button>
              <span>Drag to spin · Tap a slice for shortcuts</span>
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
