import { ContactRound, ArrowUp, ArrowUpRight, Check, Copy, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import { SocialLinks } from './Hero';
import { Particles } from './fx';

export default function FinalCTA({ onReplay }: { onReplay: () => void }) {
  const { scrollTo } = useSmoothScroll();
  const [status, setStatus] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus('Copied');
    } catch {
      setStatus('Select the email address to copy it');
    }
    window.setTimeout(() => setStatus(''), 2600);
  }
  return (
    <section id="contact">
      <Particles color="144,181,255" />
      <div className="wrap relative">
        <div className="status">
          <i />
          Open to opportunities
        </div>
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <div className="contact-link">
          <a href={'mailto:' + profile.email}>
            {profile.email} <ArrowUpRight />
          </a>
          <button aria-label="Copy email" onClick={copy} className="icon-btn">
            {status === 'Copied' ? <Check /> : <Copy />}
          </button>
        </div>
        <p aria-live="polite" className="h-8 text-sm text-mist">
          {status}
        </p>
        <SocialLinks />
        <button className="pill frost mt-6" onClick={()=>window.dispatchEvent(new Event('chiru-card'))}><ContactRound/>Save my contact</button>
        <footer>
          <span className="text-balance">© 2026 K. Chiranjeevi. Content and original additions only.</span>
          <button onClick={onReplay}>
            <RotateCcw /> Replay opening
          </button>
          <button onClick={() => scrollTo(0, { offset: 0 })}>
            Back to top <ArrowUp />
          </button>
        </footer>
      </div>
    </section>
  );
}
