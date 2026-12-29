import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { sectionMeta, type ProfileId, type SectionId, type Project } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import ExploreMenu, { DialIcon } from './ExploreMenu';

const extraStops = { top: 'Home', experience: 'Internships', activities: 'Achievements', contact: 'Contact' };
type Stop = SectionId | keyof typeof extraStops;
function stopName(id: Stop) {
  return id in extraStops ? extraStops[id as keyof typeof extraStops] : sectionMeta[id as SectionId].nav;
}

function remember(trail: Stop[], id: Stop): Stop[] {
  return trail[trail.length - 1] === id ? trail : [...trail.slice(-49), id];
}

export default function Navbar({
  order,
  profileId,
  onSwitch,
  onProject,
  onResume,
}: {
  order: SectionId[];
  onProject: (project: Project) => void;
  onResume: () => void;
  profileId: ProfileId;
  onSwitch: (id: ProfileId) => void;
}) {
  const { scrollTo } = useSmoothScroll();
  const [active, setActive] = useState('top');
  const [trail, setTrail] = useState<Stop[]>(['top']);
  const previous = trail[trail.length - 2];
  const home = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(() => window.location.hash === '#explore');
  const close = () => {
    if (window.location.hash === '#explore') {
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
    }
    setOpen(false);
  };
  const [solid, setSolid] = useState(false);

  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const ids: Stop[] = ['top'];
    for (const id of order) {
      ids.push(id);
      if (id === 'about') ids.push('experience');
      if (id === 'moments') ids.push('activities');
    }
    ids.push('contact');
    let timer: number;
    setTrail(['top']);
    const update = () => {
      setSolid(window.scrollY > 30);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const line = Math.max(105, Math.min(320, window.innerHeight * 0.38));
      const current: Stop = atEnd ? 'contact' : ids.filter(id =>
        (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < line
      ).pop() ?? 'top';
      setActive(current === 'experience' ? 'about' : current === 'activities' ? 'moments' : current);
      // Skip sections crossed during a smooth jump or fast swipe.
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setTrail(path => remember(path, current)), 160);
    };
    const shortcut = (e: KeyboardEvent) => {
      if (!e.defaultPrevented && (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !e.repeat &&
          !document.querySelector('dialog[open], [aria-modal="true"]') &&
          !(e.target instanceof HTMLElement && e.target.closest('input,textarea,select,[contenteditable]'))) {
        e.preventDefault();
        toggle.current?.focus();
        setOpen(true);
      }
    };
    update();
    window.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    window.addEventListener('keydown', shortcut);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('keydown', shortcut);
    };
  }, [order]);
  const go = (id: string) => {
    setOpen(false);
    scrollTo('#' + id, id === 'top' ? { offset: 0 } : {});
  };
  const back = () => {
    if (!previous) return;
    if (trail.length === 2) home.current?.focus({ preventScroll: true });
    setTrail(path => path.slice(0, -1));
    go(previous);
  };
  const nav = (id: string, label: string) => (
    <button key={id} aria-current={active === id ? 'location' : undefined} onClick={() => go(id)}>
      {label}
    </button>
  );
  return (
    <header className={'mast' + (solid || open ? ' solid' : '')}>
      <div className="wrap mast-row">
        <div className="mast-brand">
          {previous && (
            <button type="button" className="frost icon-btn section-back" onClick={back}
              aria-label={'Back to ' + stopName(previous)} title={'Back to ' + stopName(previous)}>
              <ArrowLeft aria-hidden="true" />
            </button>
          )}
          <button className="wordmark" ref={home} onClick={() => go('top')} aria-label="Chiranjeevi home">
            <img src="/chiranjeevi-portfolio/favicon.svg" width="38" height="38" alt="" />
            <span>Chiranjeevi</span>
          </button>
        </div>
        <nav className="frost main-nav" aria-label="Main">
          {nav('top', 'Home')}
          {order
            .filter((id) => ['about', 'education', 'originals', 'skills', 'moments'].includes(id))
            .map((id) => nav(id, sectionMeta[id].nav))}
        </nav>
        <div className="nav-actions">
          <button className="pill frost" onClick={() => go('contact')}>
            Let's talk <ArrowUpRight />
          </button>
          <button
            className="dial-trigger"
            aria-label="Explore portfolio"
            aria-haspopup="dialog"
            aria-keyshortcuts="Control+k Meta+k"
            ref={toggle}
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <DialIcon /> Explore <kbd>{/Mac/.test(navigator.platform) ? '⌘ K' : 'Ctrl K'}</kbd>
          </button>
        </div>
        {open && (
          <ExploreMenu
            order={order}
            profileId={profileId}
            onClose={close}
            onGo={go}
            onSwitch={onSwitch}
            onProject={onProject}
            onResume={onResume}
          />
        )}
      </div>
    </header>
  );
}
