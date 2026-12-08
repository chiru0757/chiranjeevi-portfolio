import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { achievements, certifications } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';

type Certificate = (typeof certifications)[number];

function Laurel({ side }: { side: 'l' | 'r' }) {
  return (
    <svg viewBox="0 0 30 64" className={`h-14 w-auto text-[#d9b46a] ${side === 'r' ? '-scale-x-100' : ''}`} aria-hidden>
      <path d="M26 62C10 52 4 36 8 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {[10, 18, 26, 34, 42, 50].map((y, i) => (
        <ellipse key={y} cx={i < 2 ? 9 : 8 + i * 1.6} cy={y} rx="5" ry="2.2" fill="currentColor" opacity="0.85" transform={`rotate(-40 ${8 + i * 1.6} ${y})`} />
      ))}
    </svg>
  );
}

function CertificateModal({
  certificate,
  onClose,
}: {
  certificate: Certificate | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!certificate) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-2 backdrop-blur-md sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-label={`${certificate.name} certificate preview`}
            className="flex max-h-[94dvh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0c0c0f] shadow-2xl"
            initial={{ opacity: 0, y: 25, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-4 sm:p-6">
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-2">
                  {certificate.issuer}
                </p>
                <h3 className="mt-1 font-display text-xl leading-tight text-bone sm:text-3xl">
                  {certificate.name}
                </h3>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <a
                  href={certificate.link}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden border border-white/30 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-bone transition hover:bg-white/10 sm:inline-flex"
                >
                  Open PDF ↗
                </a>

                <a
                  href={certificate.link}
                  download
                  className="inline-flex items-center gap-2 bg-crimson-2 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-700"
                >
                  ↓ Download PDF
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="flex h-11 w-11 items-center justify-center border border-white/20 text-xl text-bone transition hover:bg-white/10"
                >
                  ×
                </button>
              </div>
            </header>

            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-black/30 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-bone">{certificate.issuer}</p>
                <p className="text-[10px] uppercase tracking-wider text-smoke">Certificate document preview</p>
              </div>
              <span className="shrink-0 text-[10px] tracking-wider text-smoke">PDF VIEWER</span>
            </div>

            <div className="min-h-0 flex-1 bg-[#303030]">
              <iframe
                key={certificate.link}
                src={`${certificate.link}#toolbar=1&navpanes=0&view=FitH`}
                title={`${certificate.name} PDF`}
                className="h-[65dvh] min-h-[360px] w-full border-0 sm:h-[70dvh]"
              />
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Achievements() {
  const [activeIssuer, setActiveIssuer] = useState('ALL');
  const [search, setSearch] = useState('');
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  const issuers = useMemo(
    () => Array.from(new Set(certifications.map((c) => c.issuer))),
    [],
  );

  const filteredCertificates = useMemo(() => {
    const query = search.trim().toLowerCase();

    return certifications.filter((certificate) => {
      const matchesIssuer =
        activeIssuer === 'ALL' || certificate.issuer === activeIssuer;

      const matchesSearch =
        !query ||
        certificate.name.toLowerCase().includes(query) ||
        certificate.issuer.toLowerCase().includes(query);

      return matchesIssuer && matchesSearch;
    });
  }, [activeIssuer, search]);

  const closePreview = () => setSelectedCertificate(null);

  return (
    <>
      <SectionHeading kicker="Awards season" title="Top Moments" />

      {/* Existing achievements */}
      <div className="gutter grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 [perspective:1400px]">
        {achievements.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 50, rotateX: 18 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: '-8% 0px' }}
            transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
          >
            <Tilt max={8} className="group h-full rounded-2xl">
              <article className="relative flex h-full min-h-[340px] flex-col items-center overflow-hidden rounded-2xl bg-[radial-gradient(120%_80%_at_50%_0%,#2a1f10,#0d0b08_60%,#07070a)] px-5 pb-6 pt-8 text-center ring-1 ring-[#d9b46a]/20 transition duration-500 group-hover:ring-[#d9b46a]/60">
                <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d9b46a]/70 to-transparent" />
                <div aria-hidden className="absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[#d9b46a]/10 blur-3xl transition duration-700 group-hover:bg-[#d9b46a]/25" />

                <div className="relative flex items-center gap-1">
                  <Laurel side="l" />
                  <div className="px-1">
                    <p className="text-[9px] font-bold uppercase leading-tight tracking-[0.24em] text-[#d9b46a]">{a.laurel}</p>
                  </div>
                  <Laurel side="r" />
                </div>

                <h3 className="relative mt-6 font-display text-[2.1rem] leading-[0.92] tracking-wide text-bone">{a.title}</h3>
                <p className="relative mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d9b46a]">{a.org}</p>
                <p className="relative mt-4 text-[13px] leading-relaxed text-bone/70">{a.detail}</p>

                {a.link && (
                  <a
                    href={a.link}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="link"
                    className="relative mt-auto inline-flex min-h-10 items-center gap-1 pt-5 text-xs font-semibold tracking-wide text-bone underline decoration-[#d9b46a]/60 underline-offset-4 hover:decoration-[#d9b46a]"
                  >
                    View certificate ↗
                  </a>
                )}
              </article>
            </Tilt>
          </motion.div>
        ))}
      </div>

      {/* Certificate gallery */}
      <section className="mt-20" aria-label="Certificates">
        <div className="gutter">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-crimson-2">
                Professional learning
              </p>
              <h2 className="mt-2 font-display text-4xl text-bone sm:text-5xl">
                Certifications
              </h2>
              <p className="mt-2 text-sm text-smoke">
                {filteredCertificates.length} of {certifications.length} credentials
              </p>
            </div>

            <label className="w-full sm:w-64">
              <span className="sr-only">Search certificates</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search certificates..."
                className="w-full border border-white/15 bg-[#101013] px-4 py-3 text-sm text-bone outline-none transition placeholder:text-smoke focus:border-crimson-2"
              />
            </label>
          </div>

          {/* Issuer filters */}
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by issuer">
            <button
              type="button"
              onClick={() => setActiveIssuer('ALL')}
              aria-pressed={activeIssuer === 'ALL'}
              className={`px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] transition ${
                activeIssuer === 'ALL'
                  ? 'bg-crimson-2 text-white'
                  : 'border border-white/10 bg-[#101013] text-mist hover:border-white/30 hover:text-bone'
              }`}
            >
              All ({certifications.length})
            </button>

            {issuers.map((issuer) => {
              const count = certifications.filter((c) => c.issuer === issuer).length;

              return (
                <button
                  key={issuer}
                  type="button"
                  onClick={() => setActiveIssuer(issuer)}
                  aria-pressed={activeIssuer === issuer}
                  className={`px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] transition ${
                    activeIssuer === issuer
                      ? 'bg-crimson-2 text-white'
                      : 'border border-white/10 bg-[#101013] text-mist hover:border-white/30 hover:text-bone'
                  }`}
                >
                  {issuer} ({count})
                </button>
              );
            })}
          </div>

          {/* Certificate cards */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredCertificates.map((certificate, index) => (
                <motion.article
                  key={certificate.name}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.25, delay: Math.min(index, 8) * 0.025 }}
                  className="group flex min-h-[260px] flex-col border border-white/10 bg-[#101013] p-6 transition duration-300 hover:-translate-y-1 hover:border-crimson-2/60 hover:bg-[#141417]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-crimson-2">
                      {certificate.issuer}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-smoke">
                      PDF
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-2xl leading-tight text-bone">
                    {certificate.name}
                  </h3>

                  <div className="mt-auto border-t border-white/10 pt-5">
                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedCertificate(certificate)}
                        className="inline-flex min-h-10 items-center gap-2 text-xs font-bold uppercase tracking-wider text-bone transition hover:text-crimson-2"
                      >
                        <span className="text-crimson-2">◎</span>
                        Preview
                      </button>

                      <a
                        href={certificate.link}
                        download
                        className="inline-flex min-h-10 items-center gap-2 border border-white/15 px-4 text-xs font-semibold uppercase tracking-wider text-bone transition hover:border-crimson-2 hover:bg-crimson-2"
                      >
                        <span className="text-crimson-2">↓</span>
                        PDF
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          {filteredCertificates.length === 0 && (
            <div className="border border-dashed border-white/15 py-16 text-center">
              <p className="font-display text-2xl text-bone">No certificates found</p>
              <p className="mt-2 text-sm text-smoke">Try another search or issuer filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setActiveIssuer('ALL');
                }}
                className="mt-5 text-xs font-bold uppercase tracking-wider text-crimson-2 hover:text-bone"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <CertificateModal
        certificate={selectedCertificate}
        onClose={closePreview}
      />
    </>
  );
}
