import { useState } from 'react';
import { ArrowLeft, ArrowRight, Award, Download, Eye, Maximize, Minimize, Search, Trophy, X, ZoomIn, ZoomOut } from 'lucide-react';
import { achievements, certifications, recognitions, type Certification } from '../data/portfolio';
import { SectionHeading } from './fx';
import Gallery from './Gallery';
import { useSmoothScroll } from '../hooks/smoothScroll';
import Overlay from './Overlay';

const issuers = Array.from(new Set(certifications.map((c) => c.issuer)));

function CertificatePreview({
  list,
  initial,
  onClose,
}: {
  list: Certification[];
  initial: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initial);
  const [zoom, setZoom] = useState(false);
  const [full,setFull]=useState(false);
  const [error, setError] = useState(false);
  const c = list[index];
  const step = (by: number) => {
    setIndex((i) => (i + by + list.length) % list.length);
    setZoom(false);
    setError(false);
  };
  return (
    <Overlay title={c.name + ' preview'} onClose={onClose}>
      <div
        className={full?'preview full-paper':'preview'}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
      >
        <header>
          <div>
            <p className="eyebrow">{c.issuer}</p>
            <h3>{c.name}</h3>
          </div>
          <button aria-label="Close preview" className="icon-btn" onClick={onClose}>
            <X />
          </button>
        </header>
        <div key={c.name} className={'paper' + (zoom ? ' enlarged' : '')}>
          {!c.link ? (
            <div className="course-summary">
              <span>Course overview</span>
              <strong>{c.issuer}</strong>
              <p>{c.summary}</p>
            </div>
          ) : error ? (
            <p>Preview unavailable. You can still download the original PDF.</p>
          ) : (
            <img
              src={c.link.replace('/assets/', '/previews/').replace(/\.pdf$/i, '.webp')}
              alt={c.name}
              onError={() => setError(true)}
            />
          )}
        </div>
        <footer>
          <button
            className="icon-btn"
            disabled={list.length < 2}
            aria-label="Previous certificate"
            onClick={() => step(-1)}
          >
            <ArrowLeft />
          </button>
          <span className="text-sm">
            {index + 1} / {list.length}
          </span>
          <button
            className="icon-btn"
            disabled={list.length < 2}
            aria-label="Next certificate"
            onClick={() => step(1)}
          >
            <ArrowRight />
          </button>
          {c.link && <button
            className="icon-btn ml-auto"
            aria-label={zoom ? 'Zoom out' : 'Zoom in'}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? <ZoomOut /> : <ZoomIn />}
          </button>}
          <button className={c.link ? "icon-btn" : "icon-btn ml-auto"} aria-label={full?'Exit full screen':'Full screen'} onClick={()=>setFull(!full)}>
            {full?<Minimize/>:<Maximize/>}
          </button>
          {c.link && <a className="pill primary" href={c.link} download>
            <Download /> PDF
          </a>}
        </footer>
      </div>
    </Overlay>
  );
}

function DocumentActions({ item, open }: { item: Certification; open: () => void }) {
  return (
    <div className="cert-actions">
      <button type="button" onClick={open} aria-label={(item.link ? 'Preview ' : 'Course details for ') + item.name}>
        <Eye /> {item.link ? 'Preview' : 'Course details'}
      </button>
      {item.link && <a download href={item.link} aria-label={'Download ' + item.name}>
        <Download /> PDF
      </a>}
    </div>
  );
}

export default function Achievements() {
  const { scrollTo } = useSmoothScroll();
  const [issuer, setIssuer] = useState('');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<{ items: Certification[]; index: number } | null>(null);
  const list = certifications.filter(
    (c) =>
      (!issuer || issuer === c.issuer) &&
      (c.name + ' ' + c.issuer).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <SectionHeading
        kicker="Technical training"
        title="Certificates"
        aside={
          <button type="button" className="pill frost" onClick={() => scrollTo('#activities')}>
            <Trophy /> Achievements
          </button>
        }
      />
      <div className="gutter">
        <div className="filters">
          <label className="frost">
            <Search />
            <input
              aria-label="Search certificates"
              type="search"
              placeholder="Search certificates"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <select
            className="frost"
            aria-label="Filter by issuer"
            value={issuer}
            onChange={(e) => setIssuer(e.target.value)}
          >
            <option value="">All issuers</option>
            {issuers.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>
        <p className="result-count" role="status">{list.length} of {certifications.length} technical certificates</p>
        {list.length > 0 && (
          <Gallery key={issuer + ':' + query} list={list} open={(index) => setSelected({ items: list, index })} />
        )}
        <div className="certs">
          {list.map((c, i) => (
            <article key={c.name} className="frost credential">
              <div className="eyebrow">
                <Award />
                {c.issuer}
              </div>
              <h3>{c.name}</h3>
              <DocumentActions item={c} open={() => setSelected({ items: list, index: i })} />
            </article>
          ))}
        </div>
        {!list.length && (
          <div className="py-12 text-center">
            <p>No certificates found</p>
            <button
              className="pill frost mt-4"
              onClick={() => {
                setIssuer('');
                setQuery('');
              }}
            >
              Clear filters
            </button>
          </div>
        )}
        {selected !== null && (
          <CertificatePreview list={selected.items} initial={selected.index} onClose={() => setSelected(null)} />
        )}
        <section id="activities" aria-labelledby="recognition-title">
          <h3 id="recognition-title" className="subhead">Leadership &amp; achievements</h3>
          <Gallery
            label="Achievement carousel"
            list={recognitions}
            open={(index) => setSelected({ items: recognitions, index })}
          />
          <div className="recognition-grid">
            {recognitions.map((item, index) => (
              <article key={item.name} className="frost credential">
                <div className="eyebrow"><Trophy /> {item.distinction}</div>
                <h4>{item.name}</h4>
                <p className="recognition-issuer">{item.issuer}</p>
                <p className="recognition-description">{item.detail}</p>
                <DocumentActions item={item} open={() => setSelected({ items: recognitions, index })} />
              </article>
            ))}
          </div>
        </section>
        <h3 className="subhead" id="campus">Campus roles &amp; volunteering</h3>
        <div className="activities frost">
          {achievements.map((a) => (
            <details key={a.id}>
              <summary>
                {a.title}
                <span>{a.org}</span>
              </summary>
              <p>{a.detail}</p>
              {a.link && (
                <a href={a.link} download>
                  Download certificate
                </a>
              )}
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
