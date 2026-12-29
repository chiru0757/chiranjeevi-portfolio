import { lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { viewerProfiles, type ProfileId, type Project, type SectionId } from './data/portfolio';
import { SmoothScrollProvider, useSmoothScroll } from './hooks/smoothScroll';

import OpeningSequence from './components/OpeningSequence';
import ProfileSelector from './components/ProfileSelector';
import Navbar from './components/Navbar';
import Desk, { Brief } from './components/Desk';
import Lighting from './components/Lighting';
import Hero from './components/Hero';

import Scene from './components/Scene';
import About from './components/About';
import Education from './components/Education';
import Seasons from './components/Seasons';
import Originals from './components/Originals';
import TopPicks from './components/TopPicks';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import ResumeSection from './components/ResumeViewer';
import FinalCTA from './components/FinalCTA';

// Overlays are only needed on demand — split them out of the first load.
const PlayIntro = lazy(() => import('./components/PlayIntro'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));

type Stage = 'replay' | 'opening' | 'profiles' | 'home';

const STORAGE_KEY = 'chiranjeevi-portfolio-profile';

function readStoredProfile(): ProfileId | null {
  try {
    const v = sessionStorage.getItem(STORAGE_KEY);
    return viewerProfiles.some((p) => p.id === v) ? (v as ProfileId) : null;
  } catch {
    return null;
  }
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <Series />
    </SmoothScrollProvider>
  );
}

function Series() {
  const stored = readStoredProfile();
  const [stage, setStage] = useState<Stage>(() => window.location.hash || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'home' : 'opening');
  const [profileId, setProfileId] = useState<ProfileId>(location.hash==='#recruiter'?'recruiter':stored ?? 'chiranjeevi');
  const [playing, setPlaying] = useState(false);
  const [project, setProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const { scrollTo, lock, unlock } = useSmoothScroll();

  const order = viewerProfiles.find((p) => p.id === profileId)!.order;

  useEffect(() => {
    if (stage === 'home') return;
    lock();
    return unlock;
  }, [stage, lock, unlock]);

  // Section anchors may resolve before React mounts the portfolio.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!document.getElementById(id)?.classList.contains('scene')) return;
    const frame = requestAnimationFrame(() => scrollTo('#' + id, { immediate: true }));
    return () => cancelAnimationFrame(frame);
  }, [scrollTo]);

  const pickProfile = useCallback(
    (id: ProfileId) => {
      setProfileId(id);
      try {
        sessionStorage.setItem(STORAGE_KEY, id);
      } catch {
        /* storage unavailable — profile simply won't persist */
      }
      if (stage !== 'home') {
        window.scrollTo(0, 0);
        setStage('home');
      } else {
        const p = viewerProfiles.find((v) => v.id === id)!;
        setToast(`Now watching as ${p.name} — ${p.blurb.toLowerCase()}`);
        scrollTo(0, { offset: 0 });
      }
    },
    [stage, scrollTo],
  );

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const closeIntro = useCallback(() => setPlaying(false), []);
  const closeProject = useCallback(() => setProject(null), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  const sections: Record<SectionId, ReactNode> = {
    about: <About />,
    education: <Education />,
    journey: <Seasons />,
    originals: <Originals onOpen={setProject} />,
    picks: <TopPicks />,
    skills: <Skills />,
    moments: <Achievements />,
    story: <ResumeSection onView={() => setResumeOpen(true)} />,
  };

  return (
    <LayoutGroup>
      <AnimatePresence>
        {(stage === 'opening' || stage === 'replay') && (
          <OpeningSequence key="opening" onDone={() => setStage(stage === 'replay' ? 'profiles' : 'home')} />
        )}
        {stage === 'profiles' && <ProfileSelector key="profiles" onPick={pickProfile} />}
      </AnimatePresence>

      {stage === 'home' && (
        <>
          <Navbar order={order} profileId={profileId} onSwitch={pickProfile} onProject={setProject} onResume={() => setResumeOpen(true)} />
          <Lighting/>
          <main>
            {profileId==='recruiter' ? <Brief resume={()=>setResumeOpen(true)} exit={()=>pickProfile('chiranjeevi')}/> :
            <Hero key={`hero-${profileId}`} onPlay={() => setPlaying(true)} onResume={() => setResumeOpen(true)} />}

            {!playing && <Desk order={order} mode={profileId} switchMode={pickProfile} onResume={()=>setResumeOpen(true)} />}
            {order.map((id) => (
              <Scene key={id} id={id}>
                {sections[id]}
              </Scene>
            ))}
            <FinalCTA
              onReplay={() => {
                window.scrollTo(0, 0);
                setStage('replay');
              }}
            />
          </main>
        </>
      )}

      <Suspense fallback={null}>
        <AnimatePresence>{playing && <PlayIntro key="intro" onClose={closeIntro} />}</AnimatePresence>
        <AnimatePresence>
          {project && (
            <ProjectModal key="project" project={project} onClose={closeProject} onSwitch={setProject} />
          )}
        </AnimatePresence>
        <AnimatePresence>{resumeOpen && <ResumeModal key="resume" onClose={closeResume} />}</AnimatePresence>
      </Suspense>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            className="pointer-events-none glass fixed bottom-24 left-1/2 z-[150] w-[min(92vw,420px)] -translate-x-1/2 rounded-xl px-5 py-3 text-center text-sm text-bone"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
