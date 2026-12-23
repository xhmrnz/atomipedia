import * as THREE from 'three'
import {CSS3DRenderer, CSS3DObject} from 'three/addons/renderers/CSS3DRenderer.js'
import {$,motion,tile,color} from './shared.js'
import {elements} from './elements.js'

export function universe(select,peek) {
 const el=$('#spaceTiles')
 const renderer=new CSS3DRenderer()
 el.append(renderer.domElement)
 const camera=new THREE.PerspectiveCamera(44,1,1,4000)
 const scene=new THREE.Scene()
 const set=new THREE.Group()
 scene.add(set)
 let helix=false, u=0, yaw=0, pitch=0, zoom=1, prev,drag,frame,freeze=0, w=0,h=0, moved=false
 const group=elements.map((e,i)=>{
  const b=document.createElement('button')
  b.className='element'
  b.innerHTML=tile(e)
  b.style.setProperty('--c',color(e))
  b.setAttribute('aria-label',e.name)
  b.addEventListener('click',ev=>{if(!moved||!ev.detail)select(e)})
  b.onpointerenter=ev=>{if(!drag&&ev.pointerType==='mouse'){freeze=performance.now()+1800;peek(e)}}
  const node=new CSS3DObject(b)
  set.add(node)
  const sphere=new THREE.Vector3().setFromSphericalCoords(330,Math.acos(1-2*(i+.5)/118),2.4*i)
  const spiral=new THREE.Vector3().setFromCylindricalCoords(302,i*.35, (58.5-i)*6.35)
  return {node,sphere,spiral}
 })
 const pos=new THREE.Vector3(),align=new THREE.Quaternion(),tilt=new THREE.Euler()
 let focusId=0
 function face(index){
   if(!index)return
   const {sphere,spiral}=group[index-1]
   const point=helix?spiral:sphere
   yaw=-Math.atan2(point.x,point.z)
   pitch=Math.atan2(point.y,Math.hypot(point.x,point.z))
   freeze=performance.now()+5000
 }
 function paint(t){
   prev??=t
   const dt=Math.min(.04,(t-prev)*.001)
   prev=t
   if(w!==el.clientWidth||h!==el.clientHeight){
     w=el.clientWidth;h=el.clientHeight
     if(!w||!h)return
     camera.aspect=w/h;camera.updateProjectionMatrix()
     renderer.setSize(w,h)
   }
   if(!drag&&!motion.matches&&t>freeze)yaw+=dt*.12
   u+=((helix?1:0)-u)*(motion.matches?1:1-Math.exp(-7*dt))
   camera.position.z=(1000+900*Math.max(0,h/w-1)+u*355)/zoom
   set.rotation.set(pitch,yaw,0)
   set.updateMatrixWorld()
   for(const {node,sphere,spiral} of group){
    node.position.lerpVectors(sphere,spiral,u)
    pos.copy(node.position).applyQuaternion(set.quaternion)
    const z=pos.z
    const fac=THREE.MathUtils.smoothstep(z,-100,300)
    align.setFromEuler(tilt.set(-pos.y*.00145*(1-u),pos.x*.0017,0))
    node.quaternion.copy(set.quaternion).invert().multiply(align)
    node.scale.setScalar(.62+.29*fac+u*.09)
    node.element.style.opacity=.055+.945*fac
    node.element.style.pointerEvents=z<-80?'none':'auto'
    node.element.tabIndex=z<-80||node.element.disabled?-1:0
   }
   renderer.render(scene,camera)
 }
 function tick(now){
   frame=requestAnimationFrame(tick)
   if(!document.querySelector('dialog[open]')&&(!prev||now-prev>24))paint(now)
 }
 el.onpointerdown=e=>{
  moved=false
  drag={x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId}
 }
 el.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId)return
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y
   if(Math.abs(dx)+Math.abs(dy)<4&&!moved)return
   el.setPointerCapture(e.pointerId)
   moved=true
   yaw=drag.yaw+dx*.006
   pitch=Math.min(1.56,Math.max(-1.56,drag.pitch+dy*.006))
 }
 el.onpointerup=el.onpointercancel=()=>{drag=null;freeze=performance.now()+2500}
 function magnify(delta){zoom=Math.min(1.92,Math.max(.62,zoom+delta))}
 $('#zoomIn').onclick=()=>magnify(.16)
 $('#zoomOut').onclick=()=>magnify(-.16)
 $('#recenter').onclick=()=>{zoom=1;pitch=yaw=0}
 el.addEventListener('wheel',e=>{if(!e.ctrlKey){e.preventDefault();magnify(-.001*e.deltaY)}},{passive:false})
 for(const s of ['sphere','helix']) $('#'+s).onclick=()=>{
    helix=s==='helix'
    $('#sphere').classList.toggle('on',!helix)
    $('#helix').classList.toggle('on',helix)
    pitch=yaw=0;zoom=1
    face(focusId)
 }
 return {
  start(){cancelAnimationFrame(frame);prev=0;tick(performance.now())},
  stop(){cancelAnimationFrame(frame)},
  tint(getColor){group.forEach(({node},i)=>node.element.style.setProperty('--c',getColor(elements[i])))},
  filter(ids,target){
    const selected=ids.size<elements.length && ids.has(target)?target:0
    if(focusId!==selected)face(selected)
    focusId=selected
    group.forEach(({node},i)=>{
      node.element.disabled=!ids.has(i+1)
      node.element.classList.toggle('dim',node.element.disabled)
    })
  }
 }
}
