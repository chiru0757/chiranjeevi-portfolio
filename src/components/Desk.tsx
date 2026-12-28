import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Award as AwardIcon, BriefcaseBusiness, Check, ChevronUp, ContactRound, Copy, Download, FileText, Github, Mail, Palette, Share2, Sparkles, X } from 'lucide-react';
import { profile, education, experience, projects, sectionMeta, type SectionId, type ProfileId } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';
import Overlay from './Overlay';
import Assistant from './Assistant';

const themes = ['Aurora Blue', 'Midnight Black', 'Arctic White', 'Violet Glass'];
const url = 'https://chiru0757.github.io/chiranjeevi-portfolio/';
const vcard = [
  'BEGIN:VCARD','VERSION:3.0','N:K;Chiranjeevi;;;','FN:'+profile.fullName,
  'EMAIL;TYPE=INTERNET:'+profile.email,'URL:'+url,'URL:'+profile.links.linkedin,'URL:'+profile.links.github,'END:VCARD',''
].join('\r\n');

function Card() {
  const [status, setStatus] = useState('');
  async function share() {
    try {
      if (navigator.share) await navigator.share({title:profile.fullName, url});
      else {
        await navigator.clipboard.writeText(url);
        setStatus('Portfolio link copied');
      }
    } catch (e) {
      if (!(e instanceof Error && e.name === 'AbortError')) setStatus(url);
    }
  }
  return <div className="contact-pass">
    <img className="pass-logo" src="/chiranjeevi-portfolio/favicon.svg" alt="" />
    <h2>{profile.fullName}</h2>
    <p>{profile.role}</p>
    <a href={url}><img className="pass-qr" src="/chiranjeevi-portfolio/assets/contact.svg" alt="Scan to open the portfolio" /></a>
    <a href={'mailto:'+profile.email}>{profile.email}</a>
    <div className="pass-actions">
      <a className="pill primary" href={'data:text/vcard;charset=utf-8,'+encodeURIComponent(vcard)} download="Chiranjeevi.vcf"><Download/>Save contact</a>
      <button className="pill frost" onClick={share}>{typeof navigator.share === 'function' ? <Share2/> : <Copy/>}Share</button>
    </div>
    <div role="status">{status}</div>
  </div>;
}

export function Brief({resume,exit}:{resume:()=>void;exit:()=>void}) {
  const {scrollTo}=useSmoothScroll();
  return <section className="wrap briefing" id="top">
    <div className="eyebrow"><BriefcaseBusiness/>Recruiter view</div>
    <h1>{profile.fullName}</h1>
    <p>{profile.intro}</p>
    <div className="brief-cards">
      <button className="frost" onClick={()=>scrollTo('#education')}><b>{education[0].degree}</b>{education[0].school} · {education[0].score}</button>
      <button className="frost" onClick={()=>scrollTo('#experience')}><b>Internships</b>{experience.map(x=>x.company).join(' · ')}</button>
      <button className="frost" onClick={()=>scrollTo('#originals')}><b>Interactive demos</b>{projects.map(x=>x.title).join(' · ')}</button>
    </div>
    <div className="brief-options">
      <button className="pill primary" onClick={resume}><FileText/>View résumé</button>
      <a className="pill frost" href={'mailto:'+profile.email}><Mail/>Email</a>
      <a className="pill frost" href={profile.links.github} target="_blank" rel="noreferrer"><Github/>GitHub</a>
      <button className="pill frost" onClick={exit}>Full experience <ArrowUpRight/></button>
    </div>
  </section>;
}

type Panel = 'Portfolio tools' | 'Ask Chiru' | 'Contact card';
export default function Desk({order,mode,switchMode,onResume}:{
  order:SectionId[]; mode:ProfileId; switchMode:(p:ProfileId)=>void; onResume:()=>void;
}) {
  const {scrollTo}=useSmoothScroll();
  const [panel,setPanel]=useState<Panel|null>(null);
  useEffect(()=>{
    const shortcuts:Record<string,Panel>={'#tools':'Portfolio tools','#ask':'Ask Chiru','#card':'Contact card'};
    const deepLink=()=>{
      const action=shortcuts[location.hash];
      if(action) setPanel(action);
      else if(location.hash==='#recruiter') {
        setPanel(null);
        if(mode!=='recruiter')switchMode('recruiter');
      } else return;
      history.replaceState(history.state,'',location.pathname+location.search);
    };
    deepLink();
    window.addEventListener('hashchange',deepLink);
    return ()=>window.removeEventListener('hashchange',deepLink);
  },[mode,switchMode]);
  const [theme,setTheme]=useState(()=>{
    try {return Math.max(0,themes.indexOf(localStorage.getItem('chiru-theme')||''))} catch {return 0}
  });
  const [section,setSection]=useState('Tools');
  const [questions,setQuestions]=useState<string[]>([]);
  const dock=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    document.documentElement.dataset.skin=['blue','black','white','violet'][theme];
    try {localStorage.setItem('chiru-theme',themes[theme])} catch { /* optional */ }
  },[theme]);
  useEffect(()=>{
    const card=()=>setPanel('Contact card');
    const track=()=>{
      const id=order.filter(k=>(document.getElementById(k)?.getBoundingClientRect().top??Infinity)<innerHeight*.38).pop();
      const atEnd=(document.getElementById('contact')?.getBoundingClientRect().top??Infinity)<innerHeight*.5;
      setSection(atEnd?'Contact':id?sectionMeta[id].nav:'Tools');
      const frac=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight);
      dock.current?.style.setProperty('--read', Math.min(1,frac)*360+'deg');
    };
    track();
    window.addEventListener('scroll',track);
    window.addEventListener('resize',track);
    window.addEventListener('chiru-card',card);
    return ()=>{window.removeEventListener('scroll',track);window.removeEventListener('resize',track);window.removeEventListener('chiru-card',card)};
  },[order]);
  const finish=(fn:()=>void)=>{setPanel(null); requestAnimationFrame(()=>fn())};
  const go=(id:string)=>finish(()=>scrollTo('#'+id));
  return <>
    <div ref={dock} className="desk" role="toolbar" aria-label="Chiru OS">
      <button onClick={()=>setPanel('Ask Chiru')}><i className="pulse-orb" />Ask Chiru</button>
      <button aria-label="Portfolio tools" title="Portfolio tools" onClick={()=>setPanel('Portfolio tools')}><span key={section}>{section}</span><ChevronUp/></button>
    </div>
    {panel && <Overlay title={panel} onClose={()=>setPanel(null)}>
      <div className="desk-panel">
        <div className="desk-top">
          <div><div className="eyebrow">Chiru OS</div><h2>{panel}</h2></div>
          <button aria-label="Close tools" className="icon-btn" onClick={()=>setPanel(null)}><X/></button>
        </div>
        {panel==='Contact card'?<Card/>:panel==='Ask Chiru'?
          <Assistant questions={questions} ask={q=>setQuestions(a=>[...a.slice(-7),q])} go={go}/>:
          <>
            <div className="desk-tiles">
              <button onClick={()=>setPanel('Ask Chiru')}><Sparkles/>Ask Chiru</button>
              <button onClick={()=>finish(()=>switchMode(mode==='recruiter'?'chiranjeevi':'recruiter'))}><BriefcaseBusiness/>{mode==='recruiter'?'Full portfolio':'Recruiter mode'}</button>
              <button onClick={()=>setPanel('Contact card')}><ContactRound/>Contact card</button>
              <button onClick={()=>finish(onResume)}><FileText/>Résumé</button>
              <button onClick={()=>go('github')}><Github/>GitHub activity</button>
              <button onClick={()=>go('moments')}><AwardIcon/>Certificates</button>
            </div>
            <h3><Palette/>Portfolio theme</h3>
            <div className="skin-list">{themes.map((t,i)=>
              <button key={t} aria-pressed={i===theme} onClick={()=>setTheme(i)}><i/>{t}{theme===i&&<Check/>}</button>)}</div>
          </>}
      </div>
    </Overlay>}
  </>;
}
