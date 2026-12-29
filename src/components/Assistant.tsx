import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { profile, education, certifications, experience, projects, skillCategories } from '../data/portfolio';

const pu = education[1];
const puAnswer = `I completed my PUC in ${pu.stream} at ${pu.school} with ${pu.score}.`;
// Local retrieval. Learn an inverse document frequency for each term across the portfolio.
const topics = [
  ['about','who name about yourself summary bio background hello hi introduction introduce',profile.intro],
  ['education','degree studying study college school bca marks cgpa gpa score university graduate graduation education',
    'I’m a BCA student at '+education[0].school+' in Bengaluru, with a CGPA of 7.92. I expect to graduate in 2027. '+puAnswer],
  ['education','pu puc preuniversity pcmcs pcmc percentage stream 12th',puAnswer],
  ['skills','tech stack code skills technologies sql c++ html css cloudflare supabase aws programming tools languages frameworks react typescript javascript python databases know',
    'I work with Python, JavaScript, TypeScript and React. My toolkit also includes '+skillCategories[0].skills.filter(s=>!['React','Python','TypeScript','JavaScript'].includes(s.name)).map(s=>s.name).join(', ')+'. I’ve used IndexedDB and Cloudflare D1 for storage.'],
  ['experience','intern internship employer experience job training pentagon vistaar vistar finance work company professional worked',
    experience.map(x=>x.role+' at '+x.company+' ('+x.period+'). '+x.points[0]).join(' ')],
  ['originals','projects demo built build software examples apps portfolio websites', 'Try '+projects.map(p=>p.title).join(' or ')+'. Each demo uses sample data. My resume also covers IntelliFinance and a student discipline system.'],
  ...projects.map(p=>['originals',p.title+' '+p.features.join(' '),p.title+' — '+p.logline+' Open the project to try a demo.']),
  ['story','intellifinance loans repayment discipline incidents', 'My resume covers an IntelliFinance loan dashboard for 95 sample loans and a role-based discipline system with 780 sample records.'],
  ['moments','certifications courses certificates credentials infosys springboard cloud computing',
    'There are '+certifications.length+' technical certificates, including Infosys Springboard courses on AI and prompt engineering, and a 30-hour cloud computing course from ATOM. Search by name or issuer to preview each one.'],
  ['activities','awards achievements recognition aarohi college fest treasure hunt fusion aura zerodha varsity quiz prizes',
    'I received a certificate of appreciation for Aarohi 2K26, placed first at Fusion 2K24 and second at AURA 2K26 in treasure hunts, and participated in the regional round of the Zerodha Varsity Quiz.'],
  ['campus','leader leadership coordination coordinator volunteering events technical head cdc nss',
    'I coordinated campus recruitment through the Career Development Cell, helped organise two editions of Aarohi and volunteered in NSS activities.'],
  ['contact','location city live based bengaluru where','I’m based in '+profile.location+'.'],
  ['contact','hire contact email mail availability available reach connect linkedin opportunities recruiter',
    'I’m open to opportunities. Email me at '+profile.email+' or use the LinkedIn link under Contact.'],
  ['github','github repos repositories contributions commits source','You can see my recent public repositories and activity in the GitHub panel. My username is chiru0757.'],
  ['story','resume cv download pdf','You can preview my one-page resume, zoom in, or download the PDF with clickable links.'],
];
function terms(s:string) {
  return [...new Set(s.normalize('NFD').toLowerCase().replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9+]+/g) || [])]
    .filter(w=>!['is','your','the','a','you','me','an','of','it','in','he','his','chiranjeevi','chiru','how','many','do','are','i','am','for','has','and','on','can','what','tell','to','did','my','have'].includes(w))
    .map(w=>w.length>4?w.replace(/s$/,''):w).filter(w=>w.length>1);
}
const docs=topics.map(([,keywords])=>terms(keywords));
const weights=new Map(docs.flat().map(w=>[w,Math.log(1+docs.length/docs.filter(d=>d.includes(w)).length)]));
function respond(q:string) {
  const query=terms(q);
  if(query.length>1 && query.includes('where')) query.splice(query.indexOf('where'),1);
  if (/\b(pu|puc|pcmcs?|12th|pre[ -]?university)\b/i.test(q)) return topics.find(t=>t[2]===puAnswer)!;
  const scores=docs.map(d=>query.reduce((n,w)=>n+(d.includes(w)?(weights.get(w)||0):0),0));
  const best=Math.max(...scores);
  if (!best) return ['about','', 'I can answer questions about Chiranjeevi’s portfolio. Try asking about internships, skills, projects or certificates.'];
  return topics[scores.indexOf(best)];
}
export default function Assistant({questions,ask,go}:{questions:string[];ask:(q:string)=>void;go:(id:string)=>void}) {
  const [draft,setDraft]=useState('');
  const log=useRef<HTMLDivElement>(null);
  useEffect(()=>{if(log.current) log.current.scrollTop=log.current.scrollHeight},[questions]);
  return <div className="assistant">
    <p>Answers from my portfolio and resume. Questions stay on this device.</p>
    <div role="log" ref={log} data-lenis-prevent>
      {questions.length===0 && <div className="bot-intro"><i className="pulse-orb"/><h3>What would you like to know?</h3></div>}
      {questions.map((q,i)=>{
        const [id,,text]=respond(q);
        return <div className="exchange" key={i}><b>{q}</b><p>{text}</p>
          <button onClick={()=>go(id)}>Show section <ArrowUpRight/></button></div>;
      })}
    </div>
    <div className="prompts">{['My skills','Internships','Projects','Contact'].map(q=><button onClick={()=>ask(q)} key={q}>{q}</button>)}</div>
    <form onSubmit={e=>{e.preventDefault();if(draft.trim()){ask(draft.trim());setDraft('')}}}>
      <input value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Ask about my work…" aria-label="Your question" maxLength={300}/>
      <button aria-label="Send question" disabled={!draft.trim()}><ArrowUp/></button>
    </form>
  </div>
}
