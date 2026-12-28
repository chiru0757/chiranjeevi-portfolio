import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, GitBranch, Github, RefreshCw } from 'lucide-react';
import { profile } from '../data/portfolio';

type Repo = { name:string; language:string|null; pushed_at:string; private:boolean };
type Event = {type:string;repo:{name:string};created_at:string};
type Update = {repos:Repo[]; events:Event[]};
const root='https://api.github.com/users/chiru0757/';
const local=['chiranjeevi-portfolio','discipline','IntelliFinance-'];
const date=(iso:string)=>new Date(iso).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const activity:Record<string,string>={PushEvent:'Pushed to',CreateEvent:'Created in',PullRequestEvent:'Pull request in',IssuesEvent:'Issue in',ReleaseEvent:'Release in'};
const valid=(name:string)=>/^[a-z0-9_.-]+$/i.test(name);

export default function GitActivity(){
  const host=useRef<HTMLElement>(null);
  const [cycle,reload]=useState(0);
  const [data,update]=useState<Update|null>(null);
  const [state,set]=useState('Loading public activity…');
  useEffect(()=>{
    const controller=new AbortController();
    let timeout=0, disposed=false;
    async function load(){
      set('Refreshing…');
      timeout=window.setTimeout(()=>controller.abort(),8500);
      const get=async(path:string)=>{
        const r=await fetch(root+path,{signal:controller.signal,credentials:'omit'});
        if(!r.ok) throw Error();
        const arr=await r.json();
        if(!Array.isArray(arr)) throw Error();
        return arr;
      };
      const [repos,events]=await Promise.allSettled([get('repos?sort=pushed&per_page=5'),get('events/public?per_page=30')]);
      clearTimeout(timeout);
      if(disposed||!host.current) return;
      if(repos.status==='fulfilled'){
        update({repos:repos.value.filter(r=>!r.private&&valid(r.name)).slice(0,3),
          events:events.status==='fulfilled'?events.value.filter(e=>activity[e.type]&&e.repo.name.startsWith('chiru0757/')&&valid(e.repo.name.split('/')[1])).sort((a,b)=>Date.parse(b.created_at)-Date.parse(a.created_at)).slice(0,3):[]});
        set(events.status==='fulfilled'?'Public activity':'Activity feed unavailable');
      }else {update(null);set('Live refresh unavailable · Showing saved links')}
    }
    const io=new IntersectionObserver(entries=>{
      if(entries[0].isIntersecting){io.disconnect();void load()}
    },{rootMargin:'350px'});
    io.observe(host.current!);
    return ()=>{disposed=true;controller.abort();clearTimeout(timeout);io.disconnect()};
  },[cycle]);
  const names=data?data.repos.map(r=>r.name):local;
  return <section className="git-board frost" ref={host} id="github">
    <div className="git-top"><h3><Github/>GitHub</h3><small role="status">{state}</small>
      <button className="icon-btn" aria-label="Refresh GitHub" disabled={state==='Refreshing…'} onClick={()=>reload(i=>i+1)}><RefreshCw/></button></div>
    <div className="repo-row">{names.map((name,i)=>
      <a key={name} href={profile.links.github+'/'+name} target="_blank" rel="noreferrer">
        <GitBranch/><b>{name}</b><ArrowUpRight/>
        <small>{data?(data.repos[i].language||'Repository')+' · '+date(data.repos[i].pushed_at):'Open repository'}</small>
      </a>)}</div>
    {data?.events.map((e,i)=><a key={i} className="recent" href={'https://github.com/'+e.repo.name} target="_blank" rel="noreferrer">
      <span>{activity[e.type]} <strong>{e.repo.name.split('/')[1]}</strong></span><time>{date(e.created_at)}</time>
    </a>)}
  </section>;
}
