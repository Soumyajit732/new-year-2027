import React from 'react';
import {createRoot} from 'react-dom/client';
import {useEffect,useRef,useState} from 'react';
import {AnimatePresence,MotionConfig,motion} from 'framer-motion';
import Fx from './Fx';
import {art} from './art';
import './styles.css';

const ease=[.22,1,.36,1];
const rise={enter:{opacity:0,y:26,filter:'blur(8px)'},show:{opacity:1,y:0,filter:'blur(0px)',transition:{duration:.8,ease}}};
const I=({children,...p})=><motion.div variants={rise} {...p}>{children}</motion.div>;
const Art=({i,className})=><I className={className} dangerouslySetInnerHTML={{__html:art[i].replace(' class="lantern-hero"',' class="lantern-hero" style="margin:24px auto"')}}/>;

const looks={
  lantern:{enter:{opacity:0,scale:1.15},exit:{opacity:0,scale:.85,filter:'blur(10px)'}},
  stars:{enter:{opacity:0,y:90},exit:{opacity:0,y:-60}},
  fireworks:{enter:{opacity:0,y:220},exit:{opacity:0,y:-320}},
  confetti:{enter:{opacity:0,rotateY:70,x:80},exit:{opacity:0,rotateY:-70,x:-80}},
};

const photos=[['2429','Our sunny walks'],['4010','Your sweetest smile'],['5437','Festive nights together'],['9398','Under the warm lights']];
function Memories({onComplete}){
  const [top,setTop]=useState(0);
  const flip=()=>{if(top>=photos.length)return;const next=top+1;setTop(next);if(next===photos.length)onComplete()};
  return <div className="polaroid-stack" role="button" tabIndex={0} aria-label={`Next memory, ${Math.min(top,photos.length)} of ${photos.length} viewed`} onClick={flip} onKeyDown={e=>e.key==='Enter'&&flip()}>
    {photos.map(([n,cap],i)=>{const o=(i-top%4+4)%4;return(
      <motion.div key={n} className="polaroid" style={{zIndex:4-o}} initial={{y:200,opacity:0,rotate:0}}
        animate={{x:o===3&&top?[0,-260,0]:0,y:o*10,scale:1-o*.045,rotate:[-2,3,-5,6][o],opacity:1}}
        transition={{duration:3,ease,delay:top?0:(3-o)*.5}}>
        <img src={`/${n}.jpg`} alt={cap}/><div className="polaroid-caption">{cap}</div>
      </motion.div>)})}
  </div>;
}

const wish=(text,a)=>({type:'fireworks',body:()=><><I className="wish-title" style={{position:'static'}}>{text}</I>
  <motion.div variants={{enter:{y:300,opacity:0},show:{y:0,opacity:1,transition:{duration:1.3,ease}}}}><Art i={a} className="rocket-wrap"/></motion.div></>});
const promise=(text,k)=>({type:'confetti',body:()=><><I className="promise-heading">What I promise you</I><I className="promise-year">in 2027</I>
  <motion.div className="promise-card" variants={{enter:{rotateX:-90,opacity:0},show:{rotateX:0,rotate:k===1?1.5:-1.5,opacity:1,transition:{type:'spring',damping:14}}}}>
    <div className="promise-heart">♥</div><div className="promise-text">{text}</div>
    <div className="promise-dots">{[0,1,2].map(d=><span key={d} className={d===k?'on':''}/>)}</div></motion.div></>});

const slides=[
 {type:'lantern',body:({next})=><><I className="eyebrow">FROM SOUMYAJIT</I><I className="headline">Happy<br/>New Year,</I><I className="script-name">Ushasi</I>
  <I><p className="subcopy">I wanted to be the first to wish you this year, because my 2027 starts with you.</p></I><I><button className="cta-btn" onClick={next}>See how I’m wishing you →</button></I></>},
 {type:'lantern',body:()=><><I><h2>I wrote you something</h2></I><Art i={0}/><I><p>Watch where it goes ✨</p></I></>},
 {type:'stars',time:10000,body:({next})=><div className="note-box"><I><h2>A note for you</h2></I>
  {['Ushasi, thank you for making 2026 so happy.','Loving you is my favourite thing in the world.','In 2027 I just want more of us: same love, and me right next to you.'].map(p=><I key={p}><p>{p}</p></I>)}
  <I className="note-sign">— Soumyajit</I><I><p style={{fontSize:14}}>P.S. I sent three more wishes up with it, just for you.</p><button className="cta-btn" style={{width:'100%',marginTop:0}} onClick={next}>Read my wishes →</button></I></div>},
 wish('Blessed with peace and love',1),wish('Every dream come true',2),wish('Joy in every little thing you do',3),
 promise('Holding your hand, always',0),promise('Cheering loudest for you',1),promise('Choosing you, every day',2),
 {type:'stars',time:Infinity,body:({next})=><><I className="eyebrow">WHAT I’M MANIFESTING</I><I><h2>More of these, in 2027</h2></I><Memories onComplete={next}/><I className="tap-hint">Tap through all four memories to continue ✨</I></>},
 {type:'confetti',end:true,body:({replay})=><><I><p>…and they all lead back to you.</p></I><I className="finale-title">You are my 2027.</I><I className="finale-sub">You are my love.</I>
  <I><p className="subcopy">Walking into 2027 by your side is the best thing on my list.</p></I><I className="note-sign">— Soumyajit</I><I><button className="cta-btn" onClick={replay}>Replay from start ↺</button></I></>},
];

function App(){
  const [i,setI]=useState(0),[playing,setPlaying]=useState(true),[p,setP]=useState(0),[run,setRun]=useState(0);
  const [musicPlaying,setMusicPlaying]=useState(false);
  const musicRef=useRef(null);
  const s=slides[i], go=n=>{setI(Math.max(0,Math.min(n,slides.length-1)));setP(0)};
  useEffect(()=>{const audio=musicRef.current;if(!audio)return;audio.volume=.45;audio.play().then(()=>setMusicPlaying(true)).catch(()=>setMusicPlaying(false))},[]);
  const toggleMusic=()=>{const audio=musicRef.current;if(!audio)return;if(audio.paused)audio.play().then(()=>setMusicPlaying(true)).catch(()=>setMusicPlaying(false));else{audio.pause();setMusicPlaying(false)}};
  useEffect(()=>{photos.forEach(([n])=>{new Image().src=`/${n}.jpg`})},[]);
  useEffect(()=>{if(!playing)return;let id,last=performance.now();
    const tick=now=>{const d=now-last;last=now;setP(v=>Math.min(1,v+d/(s.time||5500)));id=requestAnimationFrame(tick)};
    id=requestAnimationFrame(tick);return()=>cancelAnimationFrame(id)},[playing,i,run]);
  useEffect(()=>{if(p>=1&&!s.end&&i<slides.length-1)go(i+1)},[p,i,s.end]);
  const Body=s.body, look=looks[s.type];
  return <MotionConfig reducedMotion="user"><div className="phone-frame">
    <audio ref={musicRef} src="/atlasaudio-love-636502.mp3" autoPlay loop preload="auto" />
    <Fx type={s.type}/>
    <div className="progress-bar">{slides.map((_,k)=><div key={k} className="progress-seg"><div className="progress-fill" style={{width:`${k<i?100:k===i?p*100:0}%`}}/></div>)}</div>
    <div className="tap-zones" aria-hidden="true"><div className="tap-left" onClick={()=>go(i-1)}/><div className="tap-right" onClick={()=>go(i+1)}/></div>
    <div className="slides"><AnimatePresence mode="wait">
      <motion.section key={i} className="slide" initial="enter" animate="show" exit="exit"
        variants={{enter:look.enter,show:{opacity:1,x:0,y:0,scale:1,rotateY:0,filter:'blur(0px)',transition:{duration:.7,ease,staggerChildren:.2,delayChildren:.15}},exit:{...look.exit,transition:{duration:.4}}}}>
        <Body next={()=>go(i+1)} replay={()=>go(0)} restart={()=>{setP(0);setRun(r=>r+1)}}/>
      </motion.section></AnimatePresence></div>
    <div className="bottom-controls"><button className="play-pause-btn" aria-label={playing?'Pause slides':'Play slides'} onClick={()=>setPlaying(!playing)}>{playing?'⏸':'▶'}</button><button className="play-pause-btn music-btn" aria-label={musicPlaying?'Pause music':'Play music'} title={musicPlaying?'Pause music':'Play music'} onClick={toggleMusic}>{musicPlaying?'♫':'♪'}</button></div>
  </div></MotionConfig>;
}
createRoot(document.getElementById('root')).render(<App/>);
