const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
// glow positions [x,y,size,type] in each image's own pixels; f=flame flicker, p=slow pulse
const G={g0:[736,1350,[[175,1221,7,'f'],[533,1221,7,'f'],[650,392,11,'p']]],
s1:[763,1344,[[82,812,8,'f'],[264,1141,7,'f'],[571,1096,7,'f'],[637,1226,9,'f'],[148,1087,5,'f'],[717,630,10,'p'],[662,688,9,'p']]],
s2:[759,1343,[[95,818,8,'f'],[678,672,10,'p'],[257,1024,5,'p'],[305,1003,5,'p'],[273,1307,5,'f']]],
s3:[761,1344,[[132,1016,8,'f'],[669,1050,8,'f'],[544,846,16,'p'],[607,945,8,'p']]],
s4:[760,1344,[[27,845,7,'f'],[730,848,7,'f'],[388,925,12,'f'],[188,966,6,'f'],[573,970,6,'f'],[380,740,8,'p'],[293,765,6,'p'],[243,790,6,'p'],[473,770,6,'p'],[516,788,6,'p'],[335,712,6,'p'],[432,712,6,'p']]],
s5:[761,1344,[[63,970,9,'p'],[150,935,7,'p'],[212,947,6,'p'],[247,937,6,'p'],[540,940,6,'p'],[580,950,6,'p'],[632,936,7,'p'],[690,966,9,'p'],[380,905,16,'p'],[175,1030,5,'f'],[131,1058,5,'f'],[650,1090,6,'f'],[604,1025,5,'f']]]};
function fx(box,key,T){
  const [w,h,L]=G[key];
  L.forEach(([x,y,s,t])=>{const d=document.createElement('i');d.className='glow';d.style.cssText=`left:${x/w*100}%;top:${y/h*100}%;--s:${s}`;box.appendChild(d);
    T.push(t=='f'?gsap.to(d,{opacity:'random(.55,1)',scale:'random(.82,1.2)',duration:'random(.06,.2)',repeat:-1,repeatRefresh:true,ease:'none'})
      :gsap.fromTo(d,{opacity:.5,scale:.9},{opacity:1,scale:1.12,duration:'random(.9,1.7)',repeat:-1,yoyo:true,ease:'sine.inOut',delay:Math.random()*2}))});
  for(let i=0;i<12;i++){const d=document.createElement('i');d.className='sp';d.style.cssText=`left:${gsap.utils.random(4,96)}%;top:${gsap.utils.random(38,96)}%`;box.appendChild(d);
    T.push(gsap.fromTo(d,{opacity:0,y:0,scale:.5},{opacity:'random(.5,1)',y:'random(-90,-35)',scale:'random(.8,1.5)',duration:'random(1.2,2.6)',repeat:-1,yoyo:true,ease:'sine.inOut',delay:Math.random()*4}))}
}
const loop=(T,sel,from,to,dur,org,ph)=>$$(sel).forEach((e,i)=>{gsap.set(e,{transformOrigin:org});
  const t=gsap.fromTo(e,from,{...to,duration:dur,ease:'sine.inOut',repeat:-1,yoyo:true});if(ph&&i)t.progress(.5);T.push(t)});
const cov=$('#cover');cov._t=[];
if(!RM){
  const T=cov._t;
  loop(T,'.bell',{rotation:-5},{rotation:5},1.8,'47% 0%',1);
  loop(T,'.strand',{rotation:-3},{rotation:3},1.8,'50% 0%',1);
  loop(T,'.tassel',{rotation:-6},{rotation:6},1.8,'50% 0%');
  loop(T,'.couple',{scale:1,y:0},{scale:1.03,y:-6},3.6,'50% 100%');
  loop(T,'.lotus',{rotation:-2.2},{rotation:2.2},3.6,'50% 100%',1);
  fx($('#stg'),'g0',T);
  $$('.scene').forEach(s=>{const T=s._t=[];
    T.push(gsap.fromTo($('.kb',s),{scale:1,transformOrigin:'50% 60%'},{scale:1.06,duration:9,ease:'sine.inOut',repeat:-1,yoyo:true}));
    T.push(gsap.fromTo($('.mist',s),{xPercent:-8},{xPercent:8,duration:7,ease:'sine.inOut',repeat:-1,yoyo:true}));
    fx($('.kb',s),s.id,T)});
  const io=new IntersectionObserver(es=>es.forEach(e=>(e.target._t||[]).forEach(t=>e.isIntersecting?t.resume():t.pause())));
  $$('.scene').forEach(s=>io.observe(s));
}
// open transition: fade cover to white, hold, mist + title reveal
gsap.set('#s1 .art',{scale:1.07});gsap.set('#s1 .in',{opacity:0,y:14});
let opened=false;
function openInvite(){
  if(opened)return;opened=true;
  gsap.set('#veil',{display:'block'});
  gsap.timeline({onComplete:()=>document.body.classList.remove('lock')})
   .to('#cover',{opacity:0,duration:.45,ease:'power1.out',delay:.3})
   .add(()=>{cov.style.display='none';cov._t.forEach(t=>t.kill());scrollTo(0,0)})
   .to({},{duration:.5})
   .set('#veil',{display:'none'})
   .addLabel('go')
   .to('#s1 .art',{opacity:1,scale:1,duration:1.4,ease:'power2.out'},'go')
   .to('#s1 .in',{opacity:1,y:0,duration:.5,stagger:.1,ease:'power2.out'},'go+=.15');
}
cov.addEventListener('click',openInvite);
