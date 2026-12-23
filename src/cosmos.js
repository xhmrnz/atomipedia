import {Vector3,Euler} from 'three'
import {random, motion, color} from './shared.js'
const tau=Math.PI*2
const pointer={x:0,y:0}
let px=0,py=0
window.addEventListener('pointermove',e=>{
 if(motion.matches||e.pointerType==='touch')return
 pointer.x=e.clientX/innerWidth-.5
 pointer.y=e.clientY/innerHeight-.5
})
function dot(c,x,y,r,fill) {
 c.beginPath(); c.arc(x,y,r,0,tau); c.fillStyle=fill; c.fill()
}
function aura(c,x,y,r,col) {
 const grad=c.createRadialGradient(x,y,0,x,y,r)
 grad.addColorStop(0,col);grad.addColorStop(1,col.slice(0,7)+'00')
 dot(c,x,y,r,grad)
}
export function sky(canvas) {
 const c=canvas.getContext('2d')
 const rng=random(53454)
 const stars=Array.from({length:1600},()=>[rng(),rng(),rng(),rng(),rng()])
 let w,h,frame,prev=0
 function resize(){
  const dpr=Math.min(1.5,devicePixelRatio)
  w=innerWidth;h=innerHeight
  canvas.width=w*dpr;canvas.height=h*dpr
  c.setTransform(dpr,0,0,dpr,0,0)
  draw(performance.now())
 }
 function draw(t){
  cancelAnimationFrame(frame)
  if(!motion.matches)frame=requestAnimationFrame(draw)
  if((t-prev<44||document.querySelector('dialog[open]'))&&t!==prev&&canvas.dataset.ready)return
  prev=t
  px+=(pointer.x-px)*.13;py+=(pointer.y-py)*.13
  c.clearRect(0,0,w,h)
  for (let i=0;i<Math.min(w*h/1450,stars.length);i++){
   const [u,v,a,b,d]=stars[i]
   const x=u*(w+50)-25+px*42*d, y=v*(h+50)-25+py*42*d
   c.globalAlpha=(.17+.68*b)*(.69+.29*Math.sin(t*.00085+145*a))
   const r=.32+.76*a**5
   if(r>.94)aura(c,x,y,r*6,'#65b9ff66')
   dot(c,x,y,r,d>.55?'#cdf1ff':'#7babe1')
  }
  c.globalAlpha=1
  canvas.dataset.ready='1'
 }
 motion.addEventListener('change',resize)
 addEventListener('resize',()=>{delete canvas.dataset.ready;resize()})
 resize()
}
// A symbolic orbital illustration. The shell view in the inspector shows actual populations.
export function orbitArt(canvas,el) {
 const c=canvas.getContext('2d',{alpha:true})
 const rng=random(31125)
 const dust=Array.from({length:690},()=>[rng()*tau,rng(),rng(),rng(),rng()])
 const core=Array.from({length:17},(_,i)=>{
    const y=1-2*i/16, d=Math.sqrt(1-y*y),phi=i*2.399963
    return new Vector3(d*Math.cos(phi),y,d*Math.sin(phi)).multiplyScalar(19)
 })
 const ellipses=[[126,.32,-.4,1.05],[113,.33,.58,3.06],[100,.34,-1.33,4.8]]
 const sun=new Vector3(), v=new Vector3()
 let shade=color(el), n=el.z, frame, last=0,visible=false, start=performance.now()
 let w=0,h=0,dpr=1
 function draw(now){
  cancelAnimationFrame(frame)
  if(!visible)return
  if(!motion.matches)frame=requestAnimationFrame(draw)
  if (now-last<27||(last>0&&document.querySelector('dialog[open]')))return
  last=now
  if(canvas.clientWidth!==w||canvas.clientHeight!==h){
    w=canvas.clientWidth;h=canvas.clientHeight;dpr=Math.min(2.5,Math.max(1.5,devicePixelRatio))
    canvas.width=w*dpr;canvas.height=h*dpr
  }
  if(!h||!w)return
  const t=motion.matches?0:now*.001
  const scale=Math.min(h/229,w/343)*dpr
  const burst=motion.matches?0:Math.exp(-(now-start)/210)
  c.setTransform(1,0,0,1,0,0)
  c.clearRect(0,0,canvas.width,canvas.height)
  c.setTransform(scale,0,0,scale,canvas.width/2+px*scale*17,canvas.height/2+py*scale*12)
  c.rotate(px*.18+Math.sin(t*.29)*.07)
  c.globalCompositeOperation='lighter'
  aura(c,0,0,109,shade+'42')
  aura(c,2,2,71,'#247cff35')
  // Interstellar dust, tapered at the edges
  for(const [a,b,d,e,f] of dust){
   const angle=a+t*(.01+f*.08)
   const r=(.16+b*.84)*179
   const x=Math.cos(angle)*r,y=Math.sin(angle)*r*(.27+e*.43)
   c.globalAlpha=Math.min(1,(1-b)*2)*(.37+.35*Math.cos(a*55+t*f*2))
   dot(c,x,y,.3+.87*d**5,d>.93?'#efffff':shade)
   if(d>.96)aura(c,x,y,5,shade+'6f')
  }
  c.globalAlpha=1
  const arcs=ellipses.map(([r,tilt,rz,offset],i)=>({
    r,ry:r*(tilt+Math.sin(t*.3+i)*.05+py*.12),
    angle:rz+Math.sin(t*.21+i*2)*.115+burst*.12,
    spot:t*(.51+i*.086)+offset
  }))
  function tracks(front){
    c.globalCompositeOperation='lighter'
    for(const [i,o] of arcs.entries()){
      c.save()
      c.rotate(o.angle)
      const paint=i===1?'#7ccfff':shade
      const from=front?0:Math.PI, to=from+Math.PI
      const rad=o.r,ry=o.ry
      const line=(r,k,a,b,w,stroke)=>{
       c.beginPath();c.ellipse(0,0,r,k,0,a,b);c.strokeStyle=stroke;c.lineWidth=w;c.stroke()
      }
      line(rad,ry,from,to,5,paint+'0b')
      line(rad,ry,from,to,1,paint+(front?'b0':'72'))
      line(rad+3,ry+2,from,to,.52,paint+'68')
      line(rad-3.2,ry-.9,from,to,.5,paint+'3d')
      c.setLineDash([.6,3.1])
      line(rad+7,ry+6,from,to,.7,paint+'86')
      c.setLineDash([])
      // Short graduated tails and bright specular flares on the moving particles
      for(let j=0;j<(n>=6?2:Math.ceil((n-i)/3));j++){
        const a=(o.spot+j*Math.PI)%tau
        if((a>=Math.PI)===front)continue
        const x=rad*Math.cos(a),y=ry*Math.sin(a)
        for(let k=0;k<17;k++){
          c.globalAlpha=(17-k)/17
          line(rad,ry,a-(k+1)*.038,a-k*.038,2.2-k*.1,paint+'cb')
          line(rad,ry,a-(k+1)*.038,a-k*.038,5,paint+'26')
        }
        c.globalAlpha=1
        const size=front?4.3:3.3
        aura(c,x,y,size*6,paint+'5a')
        aura(c,x,y,size*3,paint+'bd')
        dot(c,x,y,size,paint)
        dot(c,x,y,size*.72,'#fdffff')
        c.save();c.translate(x,y);c.rotate(-o.angle);c.scale(1,.055);aura(c,0,0,22,'#dbffffcc');c.restore()
      }
      c.restore()
    }
  }
  tracks(false)
  c.globalCompositeOperation='source-over'
  const rot=new Euler(t*.1+py*.3,t*.23+px*.7,t*.05)
  const spheres=core.map((p,i)=>[p.clone().applyEuler(rot),i]).sort((a,b)=>a[0].z-b[0].z)
  aura(c,0,0,53,shade+'7c')
  sun.set(-.35,-.47,1)
  c.save()
  c.scale(1+burst*.12,1+burst*.12)
  for(const [p,i] of spheres){
   const k=1+p.z*.004, x=p.x*k, y=p.y*k,r=10.1*k
   const light=i%3===1
   const col=light?'#9ec4ff':shade
   const g=c.createRadialGradient(x-r*.29,y-r*.37,.3,x,y,r*1.01)
   const rim=i%3===0?'#0c193a':'#071624'
   g.addColorStop(0,'#f9ffff')
   g.addColorStop(.16,light?'#dae5ff':col)
   g.addColorStop(.62,light?'#577eb0':col+'ac')
   g.addColorStop(.86,rim)
   g.addColorStop(1,col)
   dot(c,x,y,r,'#061322')
   dot(c,x,y,r,g)
   dot(c,x-r*.29,y-r*.42,r*.14,'#ffffffcc')
   v.copy(p).normalize()
   dot(c,x,y,r,'rgba(0,8,28,'+Math.min(.6,Math.max(0,.17-v.dot(sun)*.25))+')')
  }
  c.restore()
  tracks(true)
  c.globalAlpha=1
  c.globalCompositeOperation='source-over'
 }
 const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;last=0;draw(performance.now())})
 io.observe(canvas)
 new ResizeObserver(()=>{last=0;draw(performance.now())}).observe(canvas)
 motion.addEventListener('change',()=>{last=0;draw(performance.now())})
 return e=>{shade=color(e);n=e.z;last=0; start=performance.now();draw(start)}
}
