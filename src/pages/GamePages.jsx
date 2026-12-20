import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, RefreshCw } from "lucide-react";
import { PageHead, Nav } from "./Pages";
import { Celebrate } from "../extras/Celebrate";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function NextGate({ to }) {
  const nav = useNavigate();
  return <button className="btn btn-primary next-gate" onClick={() => nav(to)}>Open the next gate <ArrowRight size={16}/></button>;
}
function Frame({ n, eyebrow, title, sub, tag, children }) {
  return <section className="content-page game-page world-page">
    <PageHead eyebrow={eyebrow} title={title} sub={sub}/>
    <div className="game-card world-card"><div className="game-topline"><span>{tag}</span><span>GATE {n}</span></div>{children}</div>
    <Nav prev={n - 1}/>
  </section>;
}

/* ---------------- Page 10 · Sunflower Shower (reflex) ---------------- */
export function SunshineRainPage({ progress, setProgress }) {
  const GOAL = 10, TIME = 25;
  const [state, setState] = useState("idle");
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(TIME);
  const [items, setItems] = useState([]);
  const [flash, setFlash] = useState("");
  const idRef = useRef(0);
  useEffect(() => {
    if (state !== "playing") return;
    const spawn = setInterval(() => {
      const id = ++idRef.current;
      setItems((it) => [...it.slice(-14), { id, left: 6 + Math.random() * 84, bug: Math.random() < 0.22, dur: 2.6 + Math.random() * 1.6 }]);
    }, 620);
    const clock = setInterval(() => setLeft((v) => v - 1), 1000);
    return () => { clearInterval(spawn); clearInterval(clock); };
  }, [state]);
  useEffect(() => { if (state === "playing" && left <= 0) { setState("over"); setItems([]); } }, [left, state]);
  const won = state === "over" && score >= GOAL;
  useEffect(() => { if (won && !progress.g10) setProgress({ g10: true }); }, [won]);
  const tap = (it) => {
    setItems((a) => a.filter((x) => x.id !== it.id));
    if (it.bug) { setScore((s) => Math.max(0, s - 1)); setFlash("🐛 oops −1"); setTimeout(() => setFlash(""), 600); }
    else setScore((s) => s + 1);
  };
  const start = () => { setScore(0); setLeft(TIME); setItems([]); setState("playing"); };
  const unlocked = progress.g10 || won;
  return <Frame n={10} tag="🌻 THE SUNFLOWER FIELD" eyebrow="GATE 10 · THE SUNFLOWER FIELD" title="Sunflower Shower" sub={`Catch ${GOAL} falling sunflowers in ${TIME} seconds. Careful — don't tap the caterpillars! 🐛`}>
    <div className="match-stats"><span>⏱ Time: <b>{left}s</b></span><span>🌻 Caught: <b>{score}/{GOAL}</b></span><span className="flash-text">{flash}</span></div>
    <div className="rain-field">
      {items.map((it) => <button key={it.id} className="rain-item" aria-label={it.bug ? "caterpillar" : "sunflower"} style={{ left: `${it.left}%`, animationDuration: `${it.dur}s` }} onAnimationEnd={() => setItems((a) => a.filter((x) => x.id !== it.id))} onPointerDown={() => tap(it)}>{it.bug ? "🐛" : "🌻"}</button>)}
      {state !== "playing" && <div className="rain-overlay">
        {state === "idle" && <><div className="complete-icon">🌤️</div><p>{unlocked ? "You already opened this gate! Play again for fun." : "Ready, Mahi?"}</p><button className="btn btn-primary" onClick={start}>Start the shower</button></>}
        {state === "over" && (won ? <><Celebrate key="rain"/><div className="complete-icon">🏆</div><h2>Sunshine Collector!</h2><p>You caught {score} sunflowers. The next gate is open!</p><button className="btn btn-ghost" onClick={start}><RefreshCw size={15}/> Play again</button></>
          : <><div className="complete-icon">💪</div><h2>So close!</h2><p>You caught {score}. You need {GOAL}.</p><button className="btn btn-primary" onClick={start}><RefreshCw size={15}/> Try again</button></>)}
      </div>}
    </div>
    {unlocked && <div className="center-action gate-cta"><NextGate to="/11"/></div>}
  </Frame>;
}

/* ---------------- Page 11 · The Word Tower (word scramble) ---------------- */
const WORDS = [["FRIEND", "🤝", "Someone who is always on your side"], ["SMILE", "😊", "What you make others do"], ["SUNFLOWER", "🌻", "Always turns towards the light"], ["LAUGH", "😂", "Best medicine, shared together"], ["KINDNESS", "💗", "Costs nothing, means everything"]];
const scramble = (w) => { let a; for (let k = 0; k < 12; k++) { a = w.split("").map((ch, i) => ({ id: i, ch })).sort(() => Math.random() - 0.5); if (a.map((x) => x.ch).join("") !== w) break; } return a; };

function WordRound({ word, emoji, hint, onSolved }) {
  const [tiles, setTiles] = useState(() => scramble(word));
  const [picked, setPicked] = useState([]);
  const [state, setState] = useState("idle");
  const ch = (id) => tiles.find((t) => t.id === id).ch;
  const pick = (id) => {
    if (state !== "idle" || picked.includes(id)) return;
    const np = [...picked, id]; setPicked(np);
    if (np.length === word.length) {
      if (np.map(ch).join("") === word) { setState("ok"); setTimeout(onSolved, 1100); }
      else { setState("bad"); setTimeout(() => { setPicked([]); setState("idle"); }, 800); }
    }
  };
  const unpick = (id) => { if (state === "idle") setPicked((p) => p.filter((x) => x !== id)); };
  return <div className="word-round">
    <div className="word-emoji">{emoji}</div><p className="word-hint">{hint}</p>
    <motion.div className={`word-slots ${state}`} animate={state === "bad" ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }} transition={{ duration: .45 }}>
      {Array.from({ length: word.length }, (_, i) => <button key={i} className={`word-slot ${picked[i] !== undefined ? "filled" : ""}`} onClick={() => picked[i] !== undefined && unpick(picked[i])}>{picked[i] !== undefined ? ch(picked[i]) : ""}</button>)}
    </motion.div>
    <div className="word-bank">{tiles.map((t) => <button key={t.id} className="word-tile" disabled={picked.includes(t.id)} onClick={() => pick(t.id)}>{t.ch}</button>)}</div>
    <button className="btn btn-ghost" onClick={() => { setTiles(scramble(word)); setPicked([]); }}><RefreshCw size={14}/> Shuffle letters</button>
    {state === "ok" && <motion.p className="word-ok" initial={{ opacity: 0, scale: .7 }} animate={{ opacity: 1, scale: 1 }}>Yes! {word} ✨</motion.p>}
  </div>;
}
export function WordTowerPage({ progress, setProgress }) {
  const [idx, setIdx] = useState(0);
  const done = idx >= WORDS.length;
  useEffect(() => { if (done && !progress.g11) setProgress({ g11: true }); }, [done]);
  const unlocked = progress.g11 || done;
  return <Frame n={11} tag="🗼 THE WORD TOWER" eyebrow="GATE 11 · THE WORD TOWER" title="The Word Tower" sub="Climb the tower by unscrambling five friendship words. Tap letters in order.">
    <div className="match-stats"><span>Floor: <b>{Math.min(idx + 1, WORDS.length)}/{WORDS.length}</b></span></div>
    <div className="tower-bar"><div style={{ width: `${(Math.min(idx, WORDS.length) / WORDS.length) * 100}%` }}/></div>
    {!done ? <WordRound key={idx} word={WORDS[idx][0]} emoji={WORDS[idx][1]} hint={WORDS[idx][2]} onSolved={() => setIdx((i) => i + 1)}/>
      : <motion.div className="game-complete" initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }}><Celebrate key="tower"/><div className="complete-icon">🗼</div><h2>You reached the top!</h2><p>Friend, smile, sunflower, laugh, kindness — that's a pretty good recipe for Mahi. 🌻</p></motion.div>}
    {unlocked && !done && <p className="hint-text">You already opened this gate — play for fun or move on.</p>}
    {unlocked && <div className="center-action gate-cta"><NextGate to="/12"/></div>}
  </Frame>;
}

/* ---------------- Page 12 · Flower Echo (pattern memory) ---------------- */
const PADS = ["🌻", "🌷", "🌸", "🌼"];
export function FlowerEchoPage({ progress, setProgress }) {
  const GOAL = 5;
  const [phase, setPhase] = useState(progress.g12 ? "win" : "idle");
  const [lit, setLit] = useState(null);
  const [round, setRound] = useState(0);
  const [fresh, setFresh] = useState(false);
  const seq = useRef([]); const pos = useRef(0); const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const showSeq = async () => {
    setPhase("show"); await sleep(700);
    for (const i of seq.current) { if (!alive.current) return; setLit(i); await sleep(520); setLit(null); await sleep(240); }
    if (!alive.current) return; pos.current = 0; setPhase("input");
  };
  const nextRound = () => { seq.current = [...seq.current, Math.floor(Math.random() * 4)]; setRound(seq.current.length); showSeq(); };
  const start = () => { seq.current = []; setFresh(false); nextRound(); };
  const press = async (i) => {
    if (phase !== "input") return;
    setLit(i); setTimeout(() => setLit(null), 220);
    if (i !== seq.current[pos.current]) { setPhase("lose"); return; }
    pos.current += 1;
    if (pos.current === seq.current.length) {
      if (seq.current.length >= GOAL) { setPhase("win"); setFresh(true); if (!progress.g12) setProgress({ g12: true }); }
      else { setPhase("wait"); await sleep(800); if (alive.current) nextRound(); }
    }
  };
  const msg = { idle: "Watch the flowers glow, then repeat the pattern.", show: "Watch carefully… 👀", input: "Your turn! Tap the flowers in the same order.", wait: "Nice! Getting longer… ✨", lose: "Oops, wrong flower!", win: "Perfect memory!" }[phase];
  return <Frame n={12} tag="🌼 THE FLOWER TEMPLE" eyebrow="GATE 12 · THE FLOWER TEMPLE" title="Flower Echo" sub={`Repeat the glowing pattern. Get all the way to a ${GOAL}-flower sequence to open the gate.`}>
    <div className="match-stats"><span>Round: <b>{round}/{GOAL}</b></span></div>
    <p className="simon-msg">{msg}</p>
    <div className="simon-grid">{PADS.map((e, i) => <button key={i} aria-label={`flower ${i + 1}`} className={`simon-pad p${i} ${lit === i ? "lit" : ""}`} disabled={phase !== "input"} onClick={() => press(i)}>{e}</button>)}</div>
    <div className="center-action">
      {(phase === "idle") && <button className="btn btn-primary" onClick={start}>Start</button>}
      {(phase === "lose") && <button className="btn btn-primary" onClick={start}><RefreshCw size={15}/> Try again</button>}
      {(phase === "win") && <><button className="btn btn-ghost" onClick={start}><RefreshCw size={15}/> Play again</button></>}
    </div>
    {phase === "win" && fresh && <Celebrate key="echo"/>}
    {(progress.g12 || phase === "win") && <div className="center-action gate-cta"><NextGate to="/13"/></div>}
  </Frame>;
}

/* ---------------- Page 13 · Night Sky Stars (connect the dots) ---------------- */
const STARS = [[150, 196], [72, 132], [44, 72], [92, 30], [150, 70], [208, 30], [256, 72], [228, 132]];
const TWINKLES = Array.from({ length: 26 }, (_, i) => [(i * 53) % 296 + 2, (i * 37) % 224 + 3, 0.8 + (i % 3) * 0.5]);
export function StarHeartPage({ progress, setProgress }) {
  const [next, setNext] = useState(progress.g13 ? STARS.length : 0);
  const [miss, setMiss] = useState(0);
  const [wrong, setWrong] = useState(null);
  const [fresh, setFresh] = useState(false);
  const done = next >= STARS.length;
  const tap = (i) => {
    if (done) return;
    if (i === next) { const n = next + 1; setNext(n); setMiss(0); if (n === STARS.length) { setFresh(true); if (!progress.g13) setProgress({ g13: true }); } }
    else { setMiss((m) => m + 1); setWrong(i); setTimeout(() => setWrong(null), 400); }
  };
  const lines = [];
  for (let k = 1; k < Math.min(next, STARS.length); k++) lines.push([STARS[k - 1], STARS[k]]);
  if (done) lines.push([STARS[STARS.length - 1], STARS[0]]);
  return <Frame n={13} tag="🌙 THE NIGHT SKY" eyebrow="GATE 13 · THE NIGHT SKY" title="Night Sky Stars" sub="Tap the stars in order, from 1 to 8, and see what picture the sky was hiding.">
    <div className="match-stats"><span>Stars lit: <b>{Math.min(next, STARS.length)}/{STARS.length}</b></span></div>
    <div className="sky-wrap"><svg viewBox="0 0 300 232" className="sky-svg" role="img" aria-label="Constellation puzzle">
      {TWINKLES.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" className="twinkle" style={{ animationDelay: `${(i % 7) * 0.4}s` }}/>)}
      {done && <motion.polygon points={STARS.map((s) => s.join(",")).join(" ")} fill="#ff9db8" initial={{ opacity: 0 }} animate={{ opacity: .45 }} transition={{ duration: 1.2 }}/>}
      {lines.map(([a, b], i) => <motion.line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#ffe08a" strokeWidth="2.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .5 }}/>)}
      {STARS.map(([x, y], i) => <g key={i} onClick={() => tap(i)} style={{ cursor: "pointer" }} role="button" aria-label={`star ${i + 1}`}>
        {miss >= 2 && i === next && <circle cx={x} cy={y} r="22" fill="none" stroke="#ffe08a" strokeWidth="2" className="hint-ring"/>}
        <circle cx={x} cy={y} r="16" fill={i < next ? "#ffd45c" : wrong === i ? "#ff7d8f" : "#ffffff2e"} stroke="#ffe9a8" strokeWidth="1.5"/>
        <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={i < next ? "#6a3d00" : "#fff"}>{i + 1}</text>
      </g>)}
      {done && <motion.text x="150" y="112" textAnchor="middle" fontSize="13" fill="#fff" fontStyle="italic" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}>friendship ♥</motion.text>}
    </svg></div>
    <p className="hint-text">{done ? "A heart made of stars, just for you, Mahi 💗" : miss >= 2 ? `Hint: the next one is star ${next + 1}` : "Start with star 1…"}</p>
    {done && fresh && <Celebrate key="stars"/>}
    {done && <div className="center-action gate-cta"><NextGate to="/14"/></div>}
  </Frame>;
}

/* ---------------- Page 14 · Wheel of Wishes (spin) ---------------- */
const WISHES = [["🌻", "May your days be as bright as a sunflower."], ["🍀", "Lots of luck in everything you try."], ["🎂", "A year full of sweet moments."], ["🌈", "A rainbow after every rainy day."], ["⭐", "Dreams that actually come true."], ["💗", "People who love you exactly as you are."], ["🦋", "Courage for every new beginning."], ["☕", "Cosy chats and endless laughter."]];
export function WishWheelPage({ progress, setProgress }) {
  const NEED = 3;
  const [rot, setRot] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [spins, setSpins] = useState(progress.g14 ? NEED : 0);
  const [fresh, setFresh] = useState(false);
  const spin = () => { if (spinning) return; setSpinning(true); setResult(null); setRot((r) => r + 1440 + Math.floor(Math.random() * 360)); };
  const onEnd = () => {
    if (!spinning) return;
    const deg = ((rot % 360) + 360) % 360;
    const idx = Math.floor(((360 - deg) % 360) / 45) % 8;
    setResult(WISHES[idx]); setSpinning(false);
    const n = spins + 1; setSpins(n);
    if (n >= NEED && !progress.g14) { setFresh(true); setProgress({ g14: true }); }
  };
  const unlocked = progress.g14 || spins >= NEED;
  return <Frame n={14} tag="🎡 THE WISH FAIR" eyebrow="GATE 14 · THE WISH FAIR" title="Wheel of Wishes" sub={`Spin the wheel ${NEED} times and collect a wish each time. The last gate is right behind it!`}>
    <div className="match-stats"><span>Spins: <b>{Math.min(spins, NEED)}/{NEED}</b></span></div>
    <div className="wheel-wrap"><div className="wheel-pointer">▼</div>
      <motion.div className="wheel" animate={{ rotate: rot }} transition={{ duration: 3.4, ease: [0.17, 0.67, 0.2, 1] }} onAnimationComplete={onEnd}>
        {WISHES.map(([e], i) => <div key={i} className="wheel-label" style={{ transform: `rotate(${i * 45 + 22.5}deg)` }}><span>{e}</span></div>)}
        <div className="wheel-hub">🌻</div>
      </motion.div></div>
    <div className="center-action"><button className="btn btn-primary" onClick={spin} disabled={spinning}>{spinning ? "Spinning…" : spins ? "Spin again" : "Spin the wheel"}</button></div>
    <AnimatePresence>{result && <motion.div key={result[1]} className="wish-card" initial={{ opacity: 0, y: 14, scale: .85 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }}><span>{result[0]}</span><b>Your wish</b><p>{result[1]}</p></motion.div>}</AnimatePresence>
    {fresh && <Celebrate key="wheel"/>}
    {unlocked && <div className="center-action gate-cta"><NextGate to="/15"/></div>}
  </Frame>;
}
