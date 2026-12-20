import React, { createContext, useContext, useEffect, useState } from "react";
import { Routes, Route, useLocation, useNavigate, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Music2, VolumeX, Heart, LockKeyhole } from "lucide-react";
import { pages } from "./content";
import { startMusic, stopMusic } from "./extras/music";
import { SunshineRainPage, WordTowerPage, FlowerEchoPage, StarHeartPage, WishWheelPage } from "./pages/GamePages";
import { Home, StoryPage, QualitiesPage, LetterPage, SunshinePage, QuizPage, GardenGamePage, SurprisePage, FinalePage } from "./pages/Pages";

const KEY = "mahi-journey-progress";
const EMPTY = { game1:false, game2:false, surprise:false, g10:false, g11:false, g12:false, g13:false, g14:false };
const NEEDS = { 8:"game1", 9:"game2", 10:"surprise", 11:"g10", 12:"g11", 13:"g12", 14:"g13", 15:"g14" };
const readProgress = () => { try { return { ...EMPTY, ...(JSON.parse(localStorage.getItem(KEY)) || {}) }; } catch { return { ...EMPTY }; } };
const ProgressCtx = createContext({ ...EMPTY });
/* Reads progress LIVE from context, so an animating/stale route snapshot can never redirect with outdated progress. */
function Gate({ need, to, children }) { const p = useContext(ProgressCtx); return p[need] ? children : <Navigate to={to} replace/>; }
const PETALS = ["🌸","🌻","💗","🌼","✿","💮","♥","🌷"];
const petalRain = Array.from({length:16},(_,i)=>({e:PETALS[i%PETALS.length],left:(i*37)%96+1,size:15+(i*7)%16,dur:11+(i*5)%9,delay:-((i*3.1)%14)}));

function GateTransition({ n, title }) {
  const [show, setShow] = useState(true);
  useEffect(() => { const t = setTimeout(() => setShow(false), 2300); return () => clearTimeout(t); }, []);
  if (!show) return null;
  const t = { duration: 1.9, times: [0, .2, .45, 1], ease: ["easeOut", "linear", [0.7, 0, 0.2, 1]] };
  return <div className="gate" aria-hidden="true">
    <motion.div className="gate-door gate-left" initial={{ x: "-100%" }} animate={{ x: ["-100%", "0%", "0%", "-102%"] }} transition={t}><span className="gate-vine">🌿🌻🌿</span><i className="gate-knob"/></motion.div>
    <motion.div className="gate-door gate-right" initial={{ x: "100%" }} animate={{ x: ["100%", "0%", "0%", "102%"] }} transition={t}><span className="gate-vine">🌿🌻🌿</span><i className="gate-knob"/></motion.div>
    <motion.div className="gate-badge" initial={{ opacity: 0, scale: .7 }} animate={{ opacity: [0, 1, 1, 0], scale: [.7, 1, 1, 1.5] }} transition={{ duration: 1.7, times: [.1, .3, .6, 1] }}><small>GATE {n}</small><b>{title}</b><span>🌻</span></motion.div>
  </div>;
}

function Shell({ children, progress, restart }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [musicOn, setMusicOn] = useState(false);
  useEffect(() => { if (musicOn) { if (!startMusic()) setMusicOn(false); } else stopMusic(); return () => stopMusic(); }, [musicOn]);
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);
  const page = Number(location.pathname.split("/")[1] || 1);
  const unlocked = (n) => n <= 7 || !!progress[NEEDS[n]];
  const go = (n) => { if (n === 1 || unlocked(n)) navigate(`/${n}`); };
  return <div className="app-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar">
      <button className="brand" onClick={()=>go(1)}><span className="brand-flower">🌻</span><span>A Little World <b>of Mahi</b></span></button>
      <div className="top-actions">
        <span className="tiny-note">made with friendship <Heart size={13} fill="currentColor"/></span>
        <button className="music-button" onClick={()=>setMusicOn(v=>!v)} aria-label={musicOn ? "Mute music" : "Unmute music"}>{musicOn ? <Music2 size={16}/> : <VolumeX size={16}/>}<span>{musicOn ? "Mute" : "Unmute"}</span></button>
      </div>
    </header>
    <main>
      <div className="progress-wrap">
        <div className="progress-meta"><span>MAHI'S LITTLE JOURNEY</span><span>PAGE {page} / {pages.length} · {pages.filter(p=>unlocked(p.n)).length} UNLOCKED</span></div>
        <div className="progress-track"><div className="progress-fill" style={{width:`${page/pages.length*100}%`}}/></div>
        <nav className="page-dots" aria-label="Page navigation">
          {pages.map(p=><button key={p.n} className={`page-dot ${page===p.n?"active":""} ${!unlocked(p.n)?"locked":""}`} title={p.title} onClick={()=>go(p.n)}>{unlocked(p.n)?p.n:<LockKeyhole size={11}/>}</button>)}
        </nav>
      </div>
      <div className="page-transition-stage"><motion.div key={location.pathname}
        initial={{opacity:0,scale:.86,y:24}} animate={{opacity:1,scale:1,y:0}}
        transition={{duration:.9,delay:.75,ease:[0.22,1,0.36,1]}}
        className="page-transition-card">{children}</motion.div></div>
      <GateTransition key={"gate"+location.pathname} n={page} title={(pages.find(p=>p.n===page)||{}).title}/>
    </main>
    <footer className="footer">A little sunshine, a lot of friendship <span>🌻</span><button className="restart-link" onClick={()=>{ if (window.confirm("Restart the journey? Your saved game progress will be cleared.")) restart(); }}>↻ Restart journey</button></footer>
    <div className="petal-rain" aria-hidden="true">{petalRain.map((p,i)=><span key={i} style={{left:`${p.left}%`,fontSize:p.size,animationDuration:`${p.dur}s`,animationDelay:`${p.delay}s`}}>{p.e}</span>)}</div>
    <div className="floating-deco" aria-hidden="true">
      <span>♥</span><span>🌻</span><span>✿</span><span>🌻</span>
      <span>♥</span><span>🌻</span><span>✿</span><span>🌻</span>
    </div>
  </div>;
}

function App() {
  const navigate = useNavigate();
  const [progress, setProgressState] = useState(readProgress);
  const setProgress = (patch) => { const next = { ...readProgress(), ...patch }; localStorage.setItem(KEY, JSON.stringify(next)); setProgressState(next); };
  const restart = () => { try { localStorage.removeItem(KEY); } catch {} setProgressState({ ...EMPTY }); navigate("/1"); window.scrollTo(0, 0); };
  const shared = {progress,setProgress};
  return <ProgressCtx.Provider value={progress}><Shell progress={progress} restart={restart}><Routes>
    <Route path="/" element={<Navigate to="/1" replace/>}/>
    <Route path="/1" element={<Home/>}/>
    <Route path="/2" element={<StoryPage/>}/>
    <Route path="/3" element={<QualitiesPage/>}/>
    <Route path="/4" element={<StoryPage second/>}/>
    <Route path="/5" element={<LetterPage/>}/>
    <Route path="/6" element={<SunshinePage/>}/>
    <Route path="/7" element={<QuizPage {...shared}/>}/>
    <Route path="/8" element={<Gate need="game1" to="/7"><GardenGamePage {...shared}/></Gate>}/>
    <Route path="/9" element={<Gate need="game2" to="/8"><SurprisePage {...shared}/></Gate>}/>
    <Route path="/10" element={<Gate need="surprise" to="/9"><SunshineRainPage {...shared}/></Gate>}/>
    <Route path="/11" element={<Gate need="g10" to="/10"><WordTowerPage {...shared}/></Gate>}/>
    <Route path="/12" element={<Gate need="g11" to="/11"><FlowerEchoPage {...shared}/></Gate>}/>
    <Route path="/13" element={<Gate need="g12" to="/12"><StarHeartPage {...shared}/></Gate>}/>
    <Route path="/14" element={<Gate need="g13" to="/13"><WishWheelPage {...shared}/></Gate>}/>
    <Route path="/15" element={<Gate need="g14" to="/14"><FinalePage restart={restart}/></Gate>}/>
    <Route path="*" element={<Navigate to="/1" replace/>}/>
  </Routes></Shell></ProgressCtx.Provider>;
}
export default App;
