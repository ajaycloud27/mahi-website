import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ArrowRight, ArrowLeft, Sparkles, Gift, Sun, LockKeyhole, RefreshCw, CheckCircle2 } from "lucide-react";
import { qualities, quiz } from "../content";
import { BloomingFriendship, FriendshipMiniGame } from "./FriendshipExtras";
import { Celebrate } from "../extras/Celebrate";

const goNext = (n)=>`/${n}`;
export function PageHead({eyebrow,title,sub}) { return <div className="page-head"><div className="eyebrow"><span>✿</span> {eyebrow} <span>✿</span></div><h1>{title}</h1>{sub&&<p>{sub}</p>}</div>; }
export function Nav({prev,next,nextText="Continue"}) {
 const nav=useNavigate();
 return <div className="page-nav">{prev&&<button className="btn btn-ghost" onClick={()=>nav(`/${prev}`)}><ArrowLeft size={16}/> Previous</button>}{next&&<button className="btn btn-primary" onClick={()=>nav(`/${next}`)}>{nextText}<ArrowRight size={16}/></button>}</div>;
}
function Flower({className=""}) { return <span className={`flower ${className}`}>🌻</span>; }
function LetterEnvelope({children}){
 const [open,setOpen]=useState(false);
 return <AnimatePresence mode="wait">{!open
  ?<motion.button key="env" className="envelope" onClick={()=>setOpen(true)} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.85,y:-40}} whileHover={{scale:1.04}} whileTap={{scale:.97}}><span className="env-icon">💌</span><b>A letter is waiting for you</b><small>tap to open it</small></motion.button>
  :<motion.div key="letter" style={{transformOrigin:"top"}} initial={{opacity:0,scaleY:.15,y:40}} animate={{opacity:1,scaleY:1,y:0}} transition={{duration:.8,ease:[.22,1,.36,1]}}>{children}</motion.div>}</AnimatePresence>;
}
function HeroVideo(){
 const ref=useRef(null); const [muted,setMuted]=useState(true);
 const toggle=()=>{const v=ref.current; if(!v)return; v.muted=!v.muted; setMuted(v.muted); if(!v.muted) v.play().catch(()=>{});};
 return <div className="hero-media-frame"><div className="frame-top">A MOMENT FOR MAHI <span>♥</span></div>
  <div className="video-holder"><video ref={ref} className="mahi-hero-video" src="/videos/mahi-first-page.mp4" autoPlay muted loop playsInline preload="metadata">Your browser does not support video playback.</video>
  <button className="video-sound" onClick={toggle}>{muted?"🔇 Tap for sound":"🔊 Sound on"}</button></div>
  <div className="frame-bottom"><span>our sunshine girl</span><span>🌻 🌷 🌻</span></div></div>;
}

const heroQuotes=["Good friends are like sunflowers — they make every day brighter 🌻","A friend is someone who celebrates your small wins 🎉","Some people just feel like home. Mahi is one of them 🏡","Laughs, secrets and silly jokes — that's friendship 😄","Thank you for being you, Mahi 💛"];
function QuoteRotator(){
 const [i,setI]=useState(0);
 React.useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%heroQuotes.length),3200);return()=>clearInterval(t);},[]);
 return <div className="quote-rotator"><AnimatePresence mode="wait"><motion.span key={i} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.4}}>{heroQuotes[i]}</motion.span></AnimatePresence></div>;
}
function SunshineCatcher(){
 const spots=[[4,10],[26,0],[48,14],[70,2],[88,12]];
 const [caught,setCaught]=useState([]);
 const done=caught.length===spots.length;
 return <div className="catcher"><div className="catcher-title">Catch the sunshine ☀️ <b>{caught.length}/{spots.length}</b></div>
  <div className="catcher-field">{spots.map(([x,y],i)=><motion.button key={i} aria-label="Catch sunflower" className={`catch-flower ${caught.includes(i)?"caught":""}`} style={{left:`${x}%`,top:y}} animate={caught.includes(i)?{scale:1.5,opacity:.25,rotate:180}:{y:[0,-8,0]}} transition={caught.includes(i)?{duration:.4}:{duration:2.2+i*.3,repeat:Infinity}} onClick={()=>setCaught(c=>c.includes(i)?c:[...c,i])}>{caught.includes(i)?"💛":"🌻"}</motion.button>)}</div>
  {done&&<><Celebrate key="sun"/><motion.p className="catcher-done" initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}}>You collected all the sunshine, Mahi! 🌻 <button onClick={()=>setCaught([])}>again</button></motion.p></>}</div>;
}
export function Home(){
 const nav=useNavigate();
 return <><section className="hero-page">
   <div className="hero-copy"><div className="hero-title">🌻 A Little World of Mahi</div><div className="eyebrow"><span>✦</span> A LITTLE PLACE MADE JUST FOR YOU <span>✦</span></div>
   <h1>Hey Mahi!<br/><em>This little world</em><br/>is just for you <span className="red-heart">♥</span></h1>
   <p className="hero-intro">Some people are like sunshine, they make even ordinary days feel special. This little world is made just to celebrate you, Mahi.</p>
   <QuoteRotator/><div className="hero-signoff">A small gift, with a whole lot of friendship <span>🌻</span></div>
   <button className="btn btn-primary hero-btn" onClick={()=>nav("/2")}>Enter Your Little World <ArrowRight size={17}/></button>
   <SunshineCatcher/><div className="hero-caption"><span className="mini-line"/> scroll through a little happiness <span>♥</span></div></div>
   <div className="hero-media-wrap portrait"><div className="sunburst">✦</div><HeroVideo/><Flower className="hero-flower flower-a"/><Flower className="hero-flower flower-b"/><span className="hero-sparkle sparkle-a">✧</span><span className="hero-sparkle sparkle-b">♥</span></div>
 </section><BloomingFriendship/></>;
}

export function StoryPage({second=false}){
 return second?<section className="content-page"><PageHead eyebrow="A FEW WORDS FROM THE HEART" title="Our Friendship Story" sub="The best memories are often made of the smallest moments."/><LetterEnvelope><div className="letter-card story-letter"><div className="letter-stamp">🌻</div><p className="script-line">Dear Mahi,</p><p>Every friendship has its own little story. It is made of random conversations, unexpected laughs, silly jokes, small acts of care and moments that become special without us even noticing. Not every memory needs a photograph; some stay quietly in the heart.</p><p>What makes a friendship beautiful is not that every day is perfect. It is that we can be ourselves, laugh at the most random things, share what is on our minds and still feel that the connection matters. I hope we keep collecting those simple, happy moments.</p><p>And whenever life gets busy or days feel difficult, I hope you remember that you are appreciated. Your friendship is one of those little things that can make life feel warmer.</p><h3>Our Friendship Is Special Because...</h3><p>It is built from genuine moments, kindness, laughter and the freedom to be ourselves. May there always be more stories to tell and more reasons to smile.</p><div className="letter-end">With lots of friendship <span>♥</span></div></div></LetterEnvelope><Nav prev={3} next={5}/></section>
 :<section className="content-page"><PageHead eyebrow="SOME PEOPLE JUST SHINE" title="A Special Person" sub="A little reminder of how much one friend can mean."/><div className="split-feature"><div className="feature-art"><div className="big-sun">🌻</div><div className="orbit orbit-one"/><div className="orbit orbit-two"/><span className="art-heart">♥</span></div><div className="feature-text"><h2>Some people become special without even trying.</h2><p>They do not need grand gestures or perfect words. They simply bring a little more light into ordinary days. Mahi, you are one of those people. Your presence, your way of talking and the little things that make you who you are can turn a normal moment into a happy memory.</p><p>Friendship is not about being around each other every second. It is about knowing that someone genuinely wishes good things for you. I hope you never forget how valuable you are, how much your smile matters and how deserving you are of all the beautiful things life has to offer.</p><p>Keep being your lovely self. The world needs more people who bring warmth, laughter and kindness just by being themselves.</p><div className="handwritten">You are a little sunshine, Mahi. <span>🌻</span></div></div></div><Nav prev={1} next={3}/></section>;
}

export function QualitiesPage(){
 const [kept,setKept]=useState([]);
 const toggle=(i)=>setKept(k=>k.includes(i)?k.filter(x=>x!==i):[...k,i]);
 return <section className="content-page"><PageHead eyebrow="EIGHT LITTLE REMINDERS" title="Things I Love About You" sub="Tap each card to keep it in your memory jar."/>
 <div className="memory-jar">🫙 Memory jar: <b>{kept.length}/8</b> {kept.length===8&&<span>All collected! 🌻</span>}</div>
 {kept.length===8&&<Celebrate key="jar"/>}
 <div className="quality-grid">{qualities.map(([t,d],i)=><motion.article className={`quality-card ${kept.includes(i)?"kept":""}`} key={t} role="button" tabIndex={0} onClick={()=>toggle(i)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();toggle(i);}}} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} whileTap={{scale:.96}} viewport={{once:true}} transition={{delay:i*.06}}><div className="quality-icon">{["☺","♡","✿","✧","☀","♥","❀","🌻"][i]}</div><span className="quality-number">{kept.includes(i)?"♥ kept":`0${i+1}`}</span><h3>{t}</h3><p>{d}</p></motion.article>)}</div><FriendshipMiniGame type="emoji"/><Nav prev={2} next={4}/></section>;
}

export function LetterPage(){
 return <section className="content-page"><PageHead eyebrow="OPEN WHEN YOU NEED A SMILE" title="A Letter For Mahi" sub="A few words I hope you can keep close to your heart."/><LetterEnvelope><article className="letter-card"><div className="letter-top"><span>FOR MAHI</span><span>🌻</span></div><p className="script-line">Dear Mahi,</p><p>I just wanted to take a moment to tell you something simple: thank you for being you. Thank you for being a friend, for sharing your time, for the little conversations and for all the moments that make friendship feel special.</p><p>I hope you always see the good things in yourself, even on days when it is difficult. Never underestimate your strength, your kindness or the difference you make to the people around you. You are capable of so much, and I hope you keep moving towards everything that makes your heart happy.</p><p>Life will not always go exactly as planned, but I hope you never stop believing in yourself. Take your time, celebrate your small wins, learn from the hard days and remember that you deserve respect, peace and genuine happiness.</p><p>Most of all, keep smiling. Not because every day is easy, but because there will always be something beautiful waiting to be noticed. I hope our friendship keeps growing through new memories, silly jokes and honest conversations.</p><p className="letter-end">Always Keep Smiling, Mahi. You Deserve All The Happiness In The World. <span>❤️🌻</span></p><div className="letter-footer">written with care · always cheering for you</div></article></LetterEnvelope><FriendshipMiniGame type="rps"/><Nav prev={4} next={6}/></section>;
}

export function SunshinePage(){
 const [sent,setSent]=useState(false);
 return <section className="content-page sunshine-page"><PageHead eyebrow="A POCKETFUL OF POSITIVITY" title="Sunshine & Happiness" sub="A sunflower always turns towards the light. I hope you do too."/><div className="sunshine-scene"><div className="sunshine-sun">☀</div><div className="sunflower-row"><span>🌻</span><span>🌻</span><span>🌻</span><span>🌻</span><span>🌻</span></div><div className="sunshine-quote">"May you always find a little light, even on cloudy days."</div></div><div className="sunshine-copy"><p>You deserve days that feel peaceful, people who are kind, dreams that excite you and little surprises that make you smile. I hope you never forget to make time for the things that bring you joy.</p><p>Whenever you feel tired, take a breath, give yourself some kindness and remember how far you have already come. One step at a time is still progress.</p></div><div className="center-action"><button className="btn btn-primary" onClick={()=>setSent(true)}><Sun size={17}/> Send Mahi Some Sunshine</button><AnimatePresence>{sent&&<motion.div className="sunshine-message" initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}}><span>🌻</span><b>A little sunshine is on its way!</b><p>Mahi, may today bring you one more reason to smile. You deserve it. ❤️</p></motion.div>}</AnimatePresence></div><FriendshipMiniGame type="reaction"/><Nav prev={5} next={7}/></section>;
}

const mathQuestions = [
 { q:"2 + 2 = ?", a:["3","4","5","6"], correct:1, tip:"2 things + 2 things = 4 things. 🌻" },
 { q:"5 + 3 = ?", a:["7","8","9","6"], correct:1, tip:"Five plus three makes eight!" },
 { q:"10 - 4 = ?", a:["5","6","7","8"], correct:1, tip:"Ten take away four leaves six." },
 { q:"3 × 3 = ?", a:["6","8","9","12"], correct:2, tip:"Three groups of three make nine." },
 { q:"12 ÷ 3 = ?", a:["3","4","5","6"], correct:1, tip:"Twelve shared into three equal groups gives four." },
 { q:"7 + 6 = ?", a:["12","13","14","15"], correct:1, tip:"Seven plus six equals thirteen. You got this!" }
];

const shuffle = (items) => [...items].sort(() => Math.random() - 0.5);

const PASS_SCORE = 4;
export function QuizPage({progress,setProgress}){
 const nav=useNavigate();
 const [index,setIndex]=useState(0);
 const [selected,setSelected]=useState(null);
 const [score,setScore]=useState(0);
 const [finished,setFinished]=useState(false);
 const passed=progress.game1;
 const item=mathQuestions[index];
 const answer=(i)=>{if(selected!==null)return;setSelected(i);if(i===item.correct)setScore(s=>s+1);};
 const next=()=>{
  if(index===mathQuestions.length-1){setFinished(true);if(score>=PASS_SCORE)setProgress({game1:true,mathScore:score});}
  else{setIndex(i=>i+1);setSelected(null);}
 };
 const retry=()=>{setIndex(0);setSelected(null);setScore(0);setFinished(false);};
 const shownScore=finished?score:(progress.mathScore??mathQuestions.length);
 const showResult=finished||passed;
 const success=passed||(finished&&score>=PASS_SCORE);
 return <section className="content-page game-page">
  <PageHead eyebrow="GAME 01 · THE HAPPY MATH CHALLENGE" title="Mahi's Little Math Game" sub="A few easy sums, a little brain workout, and lots of sunshine. You can do it!"/>
  <div className="game-card">
   <div className="game-topline"><span>🧠 MATHS & SUNSHINE</span><span>{showResult?(success?"COMPLETED":"TRY AGAIN"):`QUESTION ${index+1} / ${mathQuestions.length}`}</span></div>
   {!showResult?<><div className="quiz-progress"><div style={{width:`${(index+1)/mathQuestions.length*100}%`}}/></div>
    <div className="score-pill">⭐ Your score: {score}</div>
    <div className="math-question">{item.q}</div>
    <div className="answer-grid">{item.a.map((a,i)=><button key={a} className={`answer-option ${selected===i?(i===item.correct?"correct":"wrong"):""} ${selected!==null&&i===item.correct?"correct":""}`} onClick={()=>answer(i)} disabled={selected!==null}><span>{String.fromCharCode(65+i)}</span>{a}</button>)}</div>
    {selected!==null&&<motion.div className="answer-feedback" initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}><b>{selected===item.correct?"Correct! Super smart, Mahi! 🌻":"Good try! Keep going, Mahi! 💗"}</b><p>{item.tip}</p><button className="btn btn-primary" onClick={next}>{index===mathQuestions.length-1?"See my result":"Next sum"} <ArrowRight size={16}/></button></motion.div>}
   </>:success?<motion.div className="game-complete" initial={{scale:.8,opacity:0}} animate={{scale:1,opacity:1}}>{finished&&<Celebrate key="math"/>}<div className="complete-icon">🏆</div><h2>Maths Star, Mahi!</h2><p>You scored <b>{shownScore} / {mathQuestions.length}</b>. Every little effort makes you shine! The memory game is unlocked.</p><button className="btn btn-primary" onClick={()=>nav("/8")}>Go to the Matching Game <ArrowRight size={16}/></button></motion.div>
   :<motion.div className="game-complete" initial={{scale:.8,opacity:0}} animate={{scale:1,opacity:1}}><div className="complete-icon">💪</div><h2>So close, Mahi!</h2><p>You scored <b>{score} / {mathQuestions.length}</b>. You need at least {PASS_SCORE} correct answers to unlock the next game. Try once more!</p><button className="btn btn-primary" onClick={retry}><RefreshCw size={16}/> Try again</button></motion.div>}
  </div><div className="game-footnote"><Heart size={14} fill="currentColor"/> No pressure — just play, learn and smile.</div><Nav prev={6}/></section>;
}

const matchingEmojis = ["🌻","💗","🦋","🌷","🍓","⭐"];

export function GardenGamePage({progress,setProgress}){
 const nav=useNavigate();
 const [cards,setCards]=useState(()=>shuffle([...matchingEmojis,...matchingEmojis]).map((emoji,id)=>({id,emoji})));
 const [flipped,setFlipped]=useState([]);
 const [matched,setMatched]=useState(()=>progress.game2?[0,1,2,3,4,5,6,7,8,9,10,11]:[]);
 const [moves,setMoves]=useState(0);
 const [won,setWon]=useState(progress.game2);
 const [justWon,setJustWon]=useState(false);
 const pick=(id)=>{
  if(won||flipped.includes(id)||matched.includes(id)||flipped.length===2)return;
  const next=[...flipped,id];setFlipped(next);
  if(next.length===2){
   setMoves(m=>m+1);
   const first=cards.find(c=>c.id===next[0]), second=cards.find(c=>c.id===next[1]);
   if(first.emoji===second.emoji){
    const all=[...matched,...next];setMatched(all);setFlipped([]);
    if(all.length===cards.length){setWon(true);setJustWon(true);setProgress({game2:true});}
   } else {
    window.setTimeout(()=>setFlipped([]),750);
   }
  }
 };
 const restart=()=>{setCards(shuffle([...matchingEmojis,...matchingEmojis]).map((emoji,id)=>({id,emoji})));setFlipped([]);setMatched([]);setMoves(0);setWon(false);setJustWon(false);};
 return <section className="content-page game-page">
  <PageHead eyebrow="GAME 02 · THE MEMORY MATCH" title="Match the Happy Pairs" sub="Flip two cards at a time and find all six matching pairs. Remember where each picture is hiding!"/>
  <div className="game-card garden-card">
   <div className="game-topline"><span>🧩 MAHI'S MEMORY GARDEN</span><span>{won?"ALL PAIRS FOUND":`${matched.length/2} / 6 PAIRS`}</span></div>
   <div className="match-stats"><span>Moves: <b>{moves}</b></span><span>Pairs: <b>{matched.length/2}/6</b></span></div>
   <div className="matching-grid">{cards.map(card=>{const shown=flipped.includes(card.id)||matched.includes(card.id);return <button key={card.id} className={`memory-card ${shown?"is-open":""} ${matched.includes(card.id)?"is-matched":""}`} onClick={()=>pick(card.id)} disabled={shown||won||flipped.length===2}><span>{shown?card.emoji:"❔"}</span><small>{shown?"":"Tap me"}</small></button>;})}</div>
   {won?<motion.div className="game-complete" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}}>{justWon&&<Celebrate key="match"/>}<div className="complete-icon">🌻</div><h2>You found every pair!</h2><p>Brilliant memory, Mahi! You matched all six pairs{moves?` in ${moves} moves`:""}. Your next surprise is ready.</p><button className="btn btn-primary" onClick={()=>nav("/9")}>Unlock Your Surprise <ArrowRight size={16}/></button></motion.div>:<div className="match-bottom"><p className="hint-text">Little tip: remember each card's place. Take your time! 💗</p><button className="btn btn-ghost" onClick={restart}><RefreshCw size={15}/> Shuffle & Restart</button></div>}
  </div><div className="game-footnote"><LockKeyhole size={14}/> Match every pair to unlock the next surprise.</div><Nav prev={7}/></section>;
}

export function SurprisePage({progress,setProgress}){
 const nav=useNavigate();
 const [open,setOpen]=useState(progress.surprise);
 const [fresh,setFresh]=useState(false);
 const reveal=()=>{setOpen(true);setFresh(true);setProgress({surprise:true});};
 return <section className="content-page surprise-page"><PageHead eyebrow="A LITTLE SOMETHING FOR YOU" title="A Little Happiness For You" sub="There is a tiny surprise waiting. Ready to open it?"/>
 <div className="gift-area"><AnimatePresence mode="wait">{!open
  ?<motion.button key="gift" className="gift-box" onClick={reveal} initial={{scale:.8}} animate={{scale:1}} exit={{scale:1.4,opacity:0,rotate:8}}><span className="gift-bow">🎀</span><span className="gift-emoji">🎁</span><b>Open Your Surprise</b><small>tap to unwrap</small></motion.button>
  :<motion.div key="reveal" className="surprise-reveal" initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}}>{fresh&&<Celebrate key="gift"/>}<div className="reveal-flowers">🌻 💗 🌻</div><h2>Surprise, Mahi!</h2><p>I hope you always have reasons to laugh until your cheeks hurt, people who make you feel understood, and dreams that make you excited to wake up. I hope you are proud of the person you are becoming, even when the journey feels slow.</p><p>Thank you for being a friend worth celebrating. This little website may be made of pages, colours and words, but the thought behind it is simple: your friendship matters, and you deserve to be reminded of that.</p><div className="handwritten">A whole garden of good wishes for you. 🌷</div><button className="btn btn-primary" onClick={()=>nav("/10")}>Open the next gate <ArrowRight size={16}/></button></motion.div>}</AnimatePresence></div>
 <FriendshipMiniGame type="mole"/><Nav prev={8}/></section>;
}

export function FinalePage({restart}){
 return <section className="finale-page"><Celebrate key="finale" count={36}/><div className="finale-sunflowers">🌻　🌻　🌻</div><div className="finale-heart">♥</div><div className="eyebrow">THE END OF THIS LITTLE JOURNEY · THE START OF MORE MEMORIES</div><h1>Thank You For<br/><em>Being You, Mahi</em> ❤️</h1><p>Friendship is one of life's quiet gifts. It lives in shared laughter, kind words, honest moments and the memories we carry long after a day has passed. I hope life gives you countless reasons to smile, courage for every new beginning and people who remind you how wonderful you are.</p><p>Keep growing, keep glowing and keep being your one-of-a-kind self. No matter how many pages this little world has, the best part is the person it was made for.</p><div className="finale-promise">May Your Life Always Bloom Like A Sunflower 🌻</div><div className="finale-video-wrap"><div className="frame-top">ONE LAST LITTLE MEMORY <span>♥</span></div><video className="finale-video" src="/videos/mahi-final-page.mp4" autoPlay muted loop playsInline controls/><div className="frame-bottom"><span>kept here just for you</span><span>🌻 ❤️ 🌻</span></div></div><button className="btn btn-light" onClick={restart}><RefreshCw size={16}/> Replay Our Little Journey</button><FriendshipMiniGame type="ttt"/><div className="finale-bottom">made for Mahi, with friendship & sunshine <span>♥</span></div></section>;
}
