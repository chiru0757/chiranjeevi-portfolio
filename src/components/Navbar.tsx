import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { sectionMeta, viewerProfiles, type ProfileId, type SectionId } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import ContinueWatching from './ContinueWatching';

export default function Navbar({
  order,
  profileId,
  onSwitch,
}: {
  order: SectionId[];
  profileId: ProfileId;
  onSwitch: (id: ProfileId) => void;
}) {
  const { scrollTo } = useSmoothScroll();
  const [active, setActive] = useState('top');
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const header = useRef<HTMLElement>(null);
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
    const dismiss = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    update();
    window.addEventListener('scroll', update);
    window.addEventListener('pointerdown', dismiss);
    window.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('pointerdown', dismiss);
      window.removeEventListener('keydown', escape);
    };
  }, [order, open]);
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
    <header ref={header} className={'mast' + (solid || open ? ' solid' : '')}>
      <div className="wrap mast-row">
        <button className="wordmark" onClick={() => go('top')} aria-label="Chiranjeevi home">
          <img src="/chiranjeevi-portfolio/favicon.svg" width="38" height="38" alt="" />
          Chiranjeevi
        </button>
        <nav className="frost main-nav" aria-label="Main">
          {nav('top', 'Home')}
          {order
            .filter((id) => ['about', 'originals', 'skills', 'moments'].includes(id))
            .map((id) => nav(id, sectionMeta[id].nav))}
        </nav>
        <div className="nav-actions">
          <button className="pill frost" onClick={() => go('contact')}>
            Let's talk <ArrowUpRight />
          </button>
          <button
            className="menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            ref={toggle}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="dropdown frost" data-lenis-prevent>
            <ContinueWatching order={order} onGo={go} />
            <p className="eyebrow">Viewing mode</p>
            <div className="modes">
              {viewerProfiles.map((p) => (
                <button
                  key={p.id}
                  title={p.blurb}
                  aria-pressed={profileId === p.id}
                  onClick={() => {
                    setOpen(false);
                    onSwitch(p.id);
                  }}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
