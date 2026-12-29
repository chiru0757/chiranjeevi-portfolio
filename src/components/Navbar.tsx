import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { sectionMeta, type ProfileId, type SectionId, type Project } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import ExploreMenu, { DialIcon } from './ExploreMenu';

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
    const update = () => {
      setSolid(window.scrollY > 30);
      const ids = ['top', ...order, 'contact'];
      setActive(
        ids
          .filter(
            (id) =>
              (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.38,
          )
          .pop() || 'top',
      );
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
    window.addEventListener('keydown', shortcut);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('keydown', shortcut);
    };
  }, [order]);
  const go = (id: string) => {
    setOpen(false);
    scrollTo('#' + id, id === 'top' ? { offset: 0 } : {});
  };
  const nav = (id: string, label: string) => (
    <button key={id} aria-current={active === id ? 'location' : undefined} onClick={() => go(id)}>
      {label}
    </button>
  );
  return (
    <header className={'mast' + (solid || open ? ' solid' : '')}>
      <div className="wrap mast-row">
        <button className="wordmark" onClick={() => go('top')} aria-label="Chiranjeevi home">
          <img src="/chiranjeevi-portfolio/favicon.svg" width="38" height="38" alt="" />
          Chiranjeevi
        </button>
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
