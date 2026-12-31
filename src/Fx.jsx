import React from 'react';
import {useEffect,useRef} from 'react';
const R=Math.random, C=['#f7c96e','#ff8fb1','#fff','#c792ea'];
export default function Fx({type}){
  const ref=useRef(), t=useRef(type), parts=useRef([]);
  const burst=(kind)=>{const c=ref.current,x=c.width*(.25+R()*.5),y=c.height*(.18+R()*.25),col=C[R()*4|0];
    for(let i=0;i<44;i++){const a=i/44*6.283,v=1+R()*3;
      parts.current.push(kind==='spark'?{x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:col,l:1,s:2,g:.03}
      :{x,y,vx:(R()-.5)*5,vy:-R()*4,c:C[i%4],l:1,s:6,g:.09});}};
  useEffect(()=>{t.current=type;if(type==='confetti')burst('confetti');if(type==='fireworks')burst('spark');},[type]);
  useEffect(()=>{const c=ref.current,g=c.getContext('2d');let id,n=0;
    const stars=Array.from({length:85},()=>[R(),R(),R()*1.5+.3,R()*6]);
    const lan=Array.from({length:12},()=>[R(),R(),R()*10+8]);
    const size=()=>{c.width=c.offsetWidth;c.height=c.offsetHeight};size();addEventListener('resize',size);
    const loop=()=>{n++;g.clearRect(0,0,c.width,c.height);g.fillStyle='#fff8e1';
      for(const [x,y,r,p] of stars){g.globalAlpha=.25+.75*Math.abs(Math.sin(p+n*.012));g.beginPath();g.arc(x*c.width,y*c.height,r,0,7);g.fill();}
      if(t.current==='lantern'){g.globalAlpha=.75;g.fillStyle='#ffc666';
        for(const l of lan){l[1]-=.0008;if(l[1]<-.08){l[1]=1.08;l[0]=R();}g.fillRect(l[0]*c.width,l[1]*c.height,l[2],l[2]*1.3);}}
      if(t.current==='fireworks'&&R()<.025)burst('spark');
      parts.current=parts.current.filter(p=>p.l>0);
      for(const p of parts.current){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.l-=.012;g.globalAlpha=Math.max(p.l,0);g.fillStyle=p.c;g.fillRect(p.x,p.y,p.s,p.s*.7);}
      id=requestAnimationFrame(loop);};
    loop();return()=>{cancelAnimationFrame(id);removeEventListener('resize',size)};},[]);
  return <canvas id="fxCanvas" ref={ref}/>;
}
