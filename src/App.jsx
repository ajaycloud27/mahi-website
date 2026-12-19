import React, { useEffect, useState } from "react";
import { Routes, Route, useLocation, useNavigate, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Music2, VolumeX, Heart, LockKeyhole } from "lucide-react";
import { pages } from "./content";
import { Home, StoryPage, QualitiesPage, LetterPage, SunshinePage, QuizPage, GardenGamePage, SurprisePage, FinalePage } from "./pages/Pages";

const KEY = "mahi-journey-progress";
const readProgress = () => { try { return JSON.parse(localStorage.getItem(KEY)) || { game1:false, game2:false, surprise:false }; } catch { return { game1:false, game2:false, surprise:false }; } };

function Shell({ children, progress, setProgress }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [musicOn, setMusicOn] = useState(false);
  const [audio] = useState(() => typeof Audio !== "undefined" ? new Audio("/music.mp3") : null);
  useEffect(() => { if (!audio) return; audio.loop = true; audio.volume = .22; if (musicOn) audio.play().catch(()=>{}); else audio.pause(); }, [musicOn, audio]);
  const page = Number(location.pathname.split("/")[1] || 1);
  const unlocked = (n) => n <= 7 || (n === 8 && progress.game1) || (n === 9 && progress.game2) || (n === 10 && progress.surprise);
  const go = (n) => { if (n === 1 || unlocked(n)) navigate(`/${n}`); };
  return <div className="app-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar">
      <button className="brand" onClick={()=>go(1)}><span className="brand-flower">🌻</span><span>A Little World <b>of Mahi</b></span></button>
      <div className="top-actions">
        <span className="tiny-note">made with friendship <Heart size={13} fill="currentColor"/></span>
        <button className="music-button" onClick={()=>setMusicOn(v=>!v)} aria-label="Toggle music">{musicOn ? <Music2 size={16}/> : <VolumeX size={16}/>}<span>{musicOn ? "Music on" : "Music off"}</span></button>
      </div>
    </header>
    <main>
      <div className="progress-wrap">
        <div className="progress-meta"><span>MAHI'S LITTLE JOURNEY</span><span>PAGE {page} / 10</span></div>
        <div className="progress-track"><div className="progress-fill" style={{width:`${page*10}%`}}/></div>
        <nav className="page-dots" aria-label="Page navigation">
          {pages.map(p=><button key={p.n} className={`page-dot ${page===p.n?"active":""} ${!unlocked(p.n)?"locked":""}`} title={p.title} onClick={()=>go(p.n)}>{unlocked(p.n)?p.n:<LockKeyhole size={11}/>}</button>)}
        </nav>
      </div>
      <div className="page-transition-stage"><AnimatePresence mode="wait">
        <motion.div key={location.pathname}
          initial={{opacity:0,scale:.78,y:34,rotateX:9,filter:"blur(8px)"}}
          animate={{opacity:1,scale:1,y:0,rotateX:0,filter:"blur(0px)"}}
          exit={{opacity:0,scale:1.12,y:-24,rotateX:-7,filter:"blur(7px)"}}
          transition={{duration:.58,ease:[0.22,1,0.36,1]}}
          className="page-transition-card">{children}</motion.div>
      </AnimatePresence></div>
    </main>
    <footer className="footer">A little sunshine, a lot of friendship <span>🌻</span></footer>
    <div className="floating-deco" aria-hidden="true">
      <span>♥</span><span>🌻</span><span>✿</span><span>🌻</span>
      <span>♥</span><span>🌻</span><span>✿</span><span>🌻</span>
    </div>
  </div>;
}

function App() {
  const [progress, setProgressState] = useState(readProgress);
  const setProgress = (patch) => { const next = { ...readProgress(), ...patch }; localStorage.setItem(KEY, JSON.stringify(next)); setProgressState(next); };
  const shared = {progress,setProgress};
  return <Shell {...shared}><Routes>
    <Route path="/" element={<Navigate to="/1" replace/>}/>
    <Route path="/1" element={<Home/>}/>
    <Route path="/2" element={<StoryPage/>}/>
    <Route path="/3" element={<QualitiesPage/>}/>
    <Route path="/4" element={<StoryPage second/>}/>
    <Route path="/5" element={<LetterPage/>}/>
    <Route path="/6" element={<SunshinePage/>}/>
    <Route path="/7" element={<QuizPage {...shared}/>}/>
    <Route path="/8" element={progress.game1 ? <GardenGamePage {...shared}/> : <Navigate to="/7" replace/>}/>
    <Route path="/9" element={progress.game2 ? <SurprisePage {...shared}/> : <Navigate to="/8" replace/>}/>
    <Route path="/10" element={progress.surprise ? <FinalePage/> : <Navigate to="/9" replace/>}/>
    <Route path="*" element={<Navigate to="/1" replace/>}/>
  </Routes></Shell>;
}
export default App;
