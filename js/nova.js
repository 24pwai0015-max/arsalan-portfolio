let night=true,docked=false,dockTime=0,approach=0,power=0
const c=document.querySelector('canvas').getContext('2d'), blue='#213cf5',paper='#faf9f6',ice='#e5ebff',tau=2*Math.PI
const fade=x=>Math.min(1,Math.max(0,x)), ease=x=>fade(x)**2*(3-2*fade(x))
function stroke(fill,w=1.5,col=blue){
 if(fill){c.fillStyle=fill;c.fill()}
 c.strokeStyle=col;c.lineWidth=w;if(w)c.stroke()
}
function path(s,fill,w=1.5,col=blue){
 const p=new Path2D(s);if(fill){c.fillStyle=fill;c.fill(p)}c.lineWidth=w;c.strokeStyle=col;c.stroke(p)
}
function ellipse(x,y,r,h,fill,w=1.5,col=blue){c.beginPath();c.ellipse(x,y,r,h,0,0,tau);stroke(fill,w,col)}
function box(x,y,w,h,r,fill,width=1.6){c.beginPath();c.roundRect(x,y,w,h,r);stroke(fill,width)}
function wheel(x,y){
 c.save();c.translate(x,y);c.transform(1,.09,0,1,0,0)
 ellipse(-13,-6,24,35,ice,2)
 path('M-13 -41 L11 -32 L11 38 L-13 29',ice,1)
 ellipse(10,3,24,35,paper,2)
 for(let i=0;i<12;i++){
 let a=-1.3+i*.263,xx=-24*Math.cos(a),yy=35*Math.sin(a)
 path('M'+(xx-13)+' '+(yy-6)+'l9 2 11 5',null,1.1)
 }
 ellipse(10,3,20,30,null,1)
 ellipse(10,3,13,20,ice,1.5)
 for(let i=0;i<6;i++)ellipse(10+9*Math.cos(i*tau/6),3+14*Math.sin(i*tau/6),1,1.4,blue,0)
 ellipse(10,3,5,8,paper,1.6)
 c.restore()
}
function body(){
 path('M54 336L134 340M172 383L276 387M329 344L441 350M350 352l66 4M199 392l58 2',null,.95,'#95a6ff')
 wheel(242,269);wheel(112,302)
 path('M113 299L190 275 239 347 M242 270L303 270 379 311 M238 347L307 270',null,11)
 path('M113 299L190 275 239 347 M242 270L303 270 379 311 M238 347L307 270',null,7,paper)
 path('M116 244L267 208 375 234 369 263 229 302 129 277Z',ice,2)
 path('M121 246L229 270 229 302 129 277Z',paper,1.7)
 path('M116 244L260 205 375 234 230 275Z',paper,2.3)
 path('M116 244L230 275 375 234 375 240 230 281 116 250Z',ice,1.5)
 path('M137 243L258 212 354 235 231 268Z',null,1)
 for(let i=0;i<9;i++)path('M'+(251+i*5)+' '+(281-i*1.37)+'l0 7',null,1.6)
 path('M139 262L207 280',null,4)
 ellipse(147,264,2,2,paper,0);ellipse(199,278,2,2,paper,0)
 for(const [x,y] of [[240,288],[318,266],[357,256]])ellipse(x,y,3,3,paper,1)
 path('M251 291L238 345 M331 270L379 311',null,12)
 path('M251 291L238 345 M331 270L379 311',null,8,paper)
 wheel(238,346);wheel(380,311)
 path('M321 233V173',null,2);ellipse(321,173,2.5,2.5,blue,0)
 ellipse(321,234,7,2.5,ice,1.6)
 ellipse(202,241,18,5,ice);box(187,231,30,10,3,paper)
 box(196,144,12,90,3,ice,2);path('M200 149V230',null,2,paper)
 box(190,150,24,12,3,paper);ellipse(202,153,7,6,ice)
}
function head(yaw,pitch,awake,blink){
 c.save();c.translate(202,127);c.rotate(pitch)
 const k=Math.cos(yaw),s=Math.sin(yaw)
 for(let i=20;i>=-20;i-=2){
 c.save();c.transform(k,.045*s,0,1,i*s,-i*.15)
 box(-47,-25,94,50,13,i===-20?paper:ice,i===20||i===-20?2.2:.42)
 c.restore()
 }
 c.transform(k,.045*s,0,1,-20*s,3)
 box(-40,-19,80,38,10,ice,1.5)
 ellipse(-9,0,17,17,paper,1.2)
 ellipse(-9,0,14,14,blue,0)
 c.save();c.translate(-9-4*gx,4*gy);c.scale(1,Math.max(.06,1-blink))
 ellipse(0,0,10,10,'#101b98',1,'#8da7ff')
 ellipse(0,0,6*awake+.01,6*awake+.01,'#66e5ff',0)
 ellipse(-3,-4,3,3,paper,0)
 c.restore()
 ellipse(25,-5,3.6,3.6,awake>.5?'#69e8ca':paper,1.4)
 path('M21 6h8M21 10h8',null,1)
 c.restore()
}
function draw(t){
 c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,500,420);c.lineCap='round';c.lineJoin='round'
 const e=(a,b)=>ease((t-a)/(b-a)),look=e(.25,.98)-e(4.35,5.15)
 if(!drive){body()
 if(t>=5.25)head(.94*gx,-.17*gy,1,0);else head(.87-.84*look+.04*Math.sin(t*5)*look,.09*(1-look)+.135*(e(.94,1.23)-e(1.23,1.56))-.07*(e(2.5,2.8)-e(3.6,4.12)),e(.08,.32),e(2.29,2.38)-e(2.38,2.49))
 }
 const flash=e(.22,.4)-e(.6,.87)
 if(flash>0){c.save();c.globalAlpha=flash;for(let i=0;i<3;i++){c.save();c.translate(125,104);c.rotate(i*.54-.1);path('M-7 0l-14 0',null,2.8);c.restore()}c.restore()}
 const greet=(text,alpha)=>{
 if(alpha<=0)return
 const size=Math.max(1,Math.min(1.57,280/c.canvas.clientWidth))
 c.save();c.globalAlpha=alpha;c.translate(316-40*(size-1),58+10*(1-alpha));c.scale((.93+.07*alpha)*size,(.93+.07*alpha)*size)
 c.font='500 24px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
 const w=c.measureText(text).width+40
 const bkg=night?'#132442':paper
 box(-w/2,-24,w,48,18,bkg,1.85)
 path('M-40 24l-13 12 2 -13',bkg,1.8)
 c.fillStyle=night?"#d9e9ff":blue;c.fillText(text,0,1);c.restore()
 }
 greet('Hi, I’m Nova!',e(.77,1.04)-e(2.17,2.42))
 greet('Let’s dive in!',e(2.47,2.72)-e(4.1,4.42))
}
const motion=matchMedia('(prefers-reduced-motion: reduce)')

const $=s=>document.querySelector(s),guide=$('#guide'),slot=$('#slot'),note=$('#note'),bot=$('#bot'),voice=$('#voice'),hide=$('#hide'),items=[...document.querySelectorAll('article')]
const theme=$('#theme'),charge=$('#charge'),statusLabel=$('#state')
theme.onclick=()=>{
 night=document.documentElement.classList.toggle('night')
 const label=night?'Switch to light theme':'Switch to dark theme'
 document.querySelector('meta[name="theme-color"]').content=night?'#0b1120':'#faf9f6'
 theme.title=label;theme.setAttribute('aria-label',label)
 wake()
}
const synth=window.speechSynthesis
let enabled=false,hidden=false,active=-1,timer,frame,start=performance.now(),gx=.87,gy=0,mx,my,sy=scrollY,old=0
function speak(){
 clearTimeout(timer);if(!synth||!enabled||hidden||active<0)return
 synth.cancel()
 timer=setTimeout(()=>{let u=new SpeechSynthesisUtterance(items[active].dataset.line);u.lang='en-US';synth.speak(u)},380)
}
if(!synth)voice.style.display='none'
voice.onclick=()=>{enabled=!enabled;voice.textContent=enabled?'Voice on':'Voice off';voice.setAttribute('aria-pressed',enabled);if(enabled)speak();else{clearTimeout(timer);synth.cancel()}}
hide.onclick=()=>{hidden=!hidden;guide.classList.toggle('quiet',hidden);hide.textContent=hidden?'Show Nova':'Hide Nova';if(enabled)synth.cancel();speak();wake()}
// WebGL rover. The 2D canvas remains available if WebGL is unavailable.
function makeRover(){
 const T=THREE,renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
 renderer.setSize(760,638,false)
 const view=renderer.domElement
 view.style.cssText='position:absolute;inset:0;pointer-events:none;mask-image:linear-gradient(transparent,#000 12%,#000 89%,transparent)'
 bot.prepend(view)
 c.canvas.style.position='relative'
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-3.34,3.34,2.8056,-2.8056,.1,50)
 const set=(o,x,y,z)=>{o.position.set(x,y,z);return o}
 function group(parent,x=0,y=0,z=0){const g=new T.Group;parent.add(g);return set(g,x,y,z)}
 const mat=(color,roughness=.58,metalness=.13)=>new T.MeshStandardMaterial({color,roughness,metalness})
 const white=mat(0xf9fbff),ink=mat(0x192337),tire=mat(0x202637),rubber=mat(0x374258),silver=mat(0xb6c5df,.38,.48),cobalt=mat(0x254aff),glass=mat(0x0b1f50,.14,.45)
 const flat=color=>new T.MeshBasicMaterial({color})
 const led=flat(0x51eeff),light=flat(0xffffff),red=flat(0xff5441)
 const unit=new T.BoxGeometry(1,1,1),round=new T.CylinderGeometry(1,1,1,36)
 function mesh(g,geo,m,x,y,z){let o=new T.Mesh(geo,m);g.add(o);return set(o,x,y,z)}
 function block(g,m,x,y,z,a,b,d){let o=mesh(g,unit,m,x,y,z);o.scale.set(a,b,d);return o}
 function disk(g,m,x,y,z,r,l,axis='y'){let o=mesh(g,round,m,x,y,z);o.scale.set(r,l,r);if(axis==='x')o.rotation.z=Math.PI/2;if(axis==='z')o.rotation.x=Math.PI/2;return o}
 function shell(g,m,y,w,d,h,r){
 const shape=new T.Shape(),x=w/2,z=d/2
 shape.moveTo(-x+r,-z);shape.lineTo(x-r,-z);shape.quadraticCurveTo(x,-z,x,-z+r);shape.lineTo(x,z-r);shape.quadraticCurveTo(x,z,x-r,z);shape.lineTo(-x+r,z);shape.quadraticCurveTo(-x,z,-x,z-r);shape.lineTo(-x,-z+r);shape.quadraticCurveTo(-x,-z,-x+r,-z)
 const o=mesh(g,new T.ExtrudeGeometry(shape,{depth:h,bevelSize:.026,bevelThickness:.024,bevelSegments:3}),m,0,y-h/2,0);o.rotation.x=-Math.PI/2;return o
 }
 const sky=new T.HemisphereLight(0xffffff,0xe0e6ff,1.9);scene.add(sky)
 scene.add(set(new T.DirectionalLight(0xfffafa,2.15),-4,7,3))
 scene.add(set(new T.DirectionalLight(0xafcfff,1.15),3,2,-4))
 const road=group(scene),marks=[]
 const edge=flat(0xbecce3),dash=flat(0x9baecc)
 // Feather only the lane markings, leaving the rover and its lights sharp.
 for(const paint of [edge,dash]){
  paint.transparent=true
  paint.depthWrite=false
  paint.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
   'diffuseColor.a *= 1.0-smoothstep(0.14,0.43,abs(gl_FragCoord.y / 638.0 - 0.40));\n#include <opaque_fragment>')
  }
 }
 for(const side of [-1,1]){
 block(road,edge,side*2.06,0,0,.015,.005,16)
 for(let j=-7;j<=7;j++)marks.push([block(road,dash,side*1.91,.006,0,.04,.005,.4),j])
 }
 const rig=group(scene),chassis=group(rig),wheels=[]
 const lampGroup=group(chassis)
 const beamCanvas=document.createElement('canvas')
 beamCanvas.width=128;beamCanvas.height=256
 const beamCtx=beamCanvas.getContext('2d')
 for(let j=0;j<256;j++){
  const f=j/255,width=13+50*f,grad=beamCtx.createLinearGradient(64-width,0,64+width,0)
  for(const [v,a] of [[0,0],[.25,.5],[.5,1],[.75,.5],[1,0]])grad.addColorStop(v,'rgba(129,204,255,'+a+')')
  beamCtx.globalAlpha=.64*(1-f)**1.7;beamCtx.fillStyle=grad;beamCtx.fillRect(0,j,128,1)
 }
 const beamMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(beamCanvas),transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})
 const halo=document.createElement('canvas');halo.width=halo.height=96
 const hc=halo.getContext('2d'),hg=hc.createRadialGradient(48,48,0,48,48,48)
 hg.addColorStop(0,'white');hg.addColorStop(.2,'#a4e7ff');hg.addColorStop(.55,'#459aff55');hg.addColorStop(1,'#007aff00');hc.fillStyle=hg;hc.fillRect(0,0,96,96)
 const glowMat=new T.SpriteMaterial({map:new T.CanvasTexture(halo),blending:T.AdditiveBlending,transparent:true,depthWrite:false})
 for(const s of [-1,1]){
  const beam=group(lampGroup,.47*s,.94,1.43)
  beam.rotation.y=.10*s
  const pool=mesh(beam,new T.PlaneGeometry(1.96,2.25),beamMat,0,-.33,1.08)
  pool.rotation.x=-Math.PI/2+.30
  const glow=new T.Sprite(glowMat);glow.scale.set(.94,.51,1);beam.add(glow)
 }
 const deck=group(scene),platform=flat(0x182945),rim=flat(0x61ecca),bars=[]
 shell(deck,platform,-.105,3.34,3.85,.13,.31)
 for(const side of [-1,1]){
  block(deck,rim,1.58*side,-.003,0,.044,.022,3.25)
  for(const end of [-1,1])block(deck,rim,1.27*side,-.004,1.78*end,.43,.02,.05)
 }
 for(let i=0;i<6;i++)bars.push(block(deck,rim,(i-2.5)*.228,.012,1.72,.164,.03,.082))


 const tex=document.createElement('canvas');tex.width=tex.height=128
 const ctx=tex.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,64)
 gradient.addColorStop(0,'rgba(15,26,69,.38)');gradient.addColorStop(.65,'rgba(24,42,75,.16)');gradient.addColorStop(1,'rgba(15,26,69,0)')
 ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128)
 const shade=new T.MeshBasicMaterial({map:new T.CanvasTexture(tex),transparent:true,depthWrite:false})
 function shadow(x,z,a,b){const o=mesh(rig,new T.PlaneGeometry(a,b),shade,x,.01,z);o.rotation.x=-Math.PI/2}
 shadow(.12,.06,3.9,4.2)
 for(const side of [-1,1])for(const end of [-1,1]){
 const x=side*1.13,z=end*.96
 shadow(x,z,.85,1.12)
 block(chassis,ink,x*.78,.46,z,.57,.18,.2)
 const wheel=group(rig,x,.465,z);wheels.push([wheel,side])
 disk(wheel,tire,0,0,0,.437,.424,'x')
 for(let i=0;i<16;i++){
 const tread=group(wheel);tread.rotation.x=i*tau/16
 for(const half of [-1,1])block(tread,rubber,half*.113,.441,0,.218,.056,.097).rotation.y=half*.28
 }
 disk(wheel,silver,side*.223,0,0,.305,.032,'x')
 disk(wheel,ink,side*.25,0,0,.236,.04,'x')
 disk(wheel,cobalt,side*.28,0,0,.13,.045,'x')
 for(let i=0;i<6;i++)disk(wheel,white,side*.28,.19*Math.sin(i*tau/6),.19*Math.cos(i*tau/6),.024,.026,'x')
 block(wheel,cobalt,0,.472,0,.37,.008,.06)
 }
 shell(chassis,ink,.58,1.64,2.68,.35,.28)
 shell(chassis,cobalt,.78,1.68,2.73,.09,.29)
 shell(chassis,white,.93,1.72,2.73,.23,.32)
 for(const side of [-1,1]){
 block(chassis,ink,.47*side,.93,1.38,.43,.13,.04)
 block(chassis,light,.47*side,.93,1.407,.32,.065,.02)
 block(chassis,red,side*.48,.87,-1.39,.32,.09,.032)
 block(chassis,cobalt,side*.73,1.079,.05,.055,.012,1.9)
 for(let j=0;j<4;j++)disk(chassis,silver,side*.63,1.08,j*.65-.98,.037,.015)
 }
 for(let i=0;i<5;i++)block(chassis,ink,0,1.08,-1.04+i*.095,.76,.012,.041)
 const arrow=new T.Shape();arrow.moveTo(-.26,0);arrow.lineTo(0,-.22);arrow.lineTo(.26,0);arrow.lineTo(0,-.09);arrow.closePath()
 const mark=mesh(chassis,new T.ShapeGeometry(arrow),cobalt,0,1.085,.97);mark.rotation.x=-Math.PI/2
 disk(chassis,ink,0,1.1,0,.4,.12);disk(chassis,silver,0,1.21,0,.28,.14)
 disk(chassis,cobalt,0,1.31,0,.26,.08);disk(chassis,ink,0,1.46,0,.135,.31)
 const swivel=group(chassis,0,1.67,0),camera=group(swivel)
 shell(camera,white,0,1.14,.58,.47,.18)
 block(camera,ink,0,0,.31,.98,.425,.065)
 disk(camera,cobalt,-.11,0,.376,.232,.1,'z')
 disk(camera,ink,-.11,0,.44,.198,.065,'z')
 disk(camera,glass,-.11,0,.48,.15,.028,'z')
 disk(camera,led,-.11,0,.50,.085,.018,'z')
 disk(camera,light,-.15,.045,.516,.033,.017,'z')
 disk(camera,led,.32,.05,.353,.043,.02,'z')
 for(let i=0;i<3;i++)block(camera,silver,.32,-.045-i*.044,.35,.13,.016,.02)
 for(let i=0;i<5;i++)block(camera,ink,-.23+i*.115,0,-.325,.057,.18,.02)
 disk(camera,cobalt,0,.267,0,.115,.02)
 const sensor=group(swivel,0,.31,0)
 const fan=mesh(sensor,new T.CircleGeometry(1.48,28,Math.PI*.41,.18*Math.PI),new T.MeshBasicMaterial({color:0x427aff,opacity:.095,transparent:true,side:T.DoubleSide,depthWrite:false}),0,0,0)
 fan.rotation.x=Math.PI/2
 block(sensor,flat(0x739cff),0,.006,1.03,.012,.006,.9)
 disk(sensor,cobalt,0,.006,1.5,.036,.015)
 let heading=-.76,turn=-.76,yaw=0,distance=0,last=0
 const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
 return (now,dt,t,reduced)=>{
 const delta=sy-last;last=sy
 if(docked)turn=0;else if(sy<3)turn=-.76
 else if(Math.abs(delta)>.02)turn=delta>0?0:Math.PI
 const angle=wrap(turn-heading),steer=reduced?angle:Math.sign(angle)*Math.min(Math.abs(angle),dt*.006)
 heading+=steer;rig.rotation.y=heading
 // Hold the travel distance through a skid-steer pivot, then ease into the lane.
 const aligned=Math.max(0,1-Math.abs(wrap(turn-heading))/.48)
 const step=docked?(distance=sy*.009,0):reduced?0:Math.max(-dt*.012,Math.min(dt*.012,(sy*.009-distance)*(1-Math.exp(-dt/92))*aligned))
 distance+=step
 for(const [o,j] of marks)o.position.z=j*.92-distance%.92
 for(const [o,side] of wheels)o.rotation.x+=(step*Math.cos(heading)-side*1.13*steer)/.465
 const lane=ease(sy/160)*(1-approach)
 road.visible=lane>.001
 edge.opacity=lane*.63
 dash.opacity=lane*.93
 const moving=Math.min(1,Math.abs(step)*6)
 chassis.position.y=.28*.015*Math.sin(distance*11)*moving
 chassis.rotation.x=.013*moving*Math.cos(distance*6)

 const k=ease(sy/230)
 const elev=.51+k*.45
 set(cam,0,.72+Math.sin(elev)*10,Math.cos(elev)*10);cam.lookAt(0,.72,0)
 cam.zoom=1.03+.12*k-.14*approach;cam.updateProjectionMatrix()
 const smooth=1-Math.exp(-dt/165)
 const lock=now-pointerTime<1800
 let target=t<5.25?-.95*(1-ease((t-.25)/.7)):lock?-gx*1.33:yaw+dt*.00112
 if(reduced||docked)target=0
 yaw+=reduced?-yaw:lock||docked||t<5.25?wrap(target-yaw)*smooth:dt*.00112
 swivel.rotation.y=yaw-heading
 camera.rotation.x=t<5.25?-.32+.26*Math.exp(-((t-1.26)**2)/.035):-.42+(lock?gy*.44:0)
 sensor.visible=t>=5.25&&!reduced&&!docked
 led.color.setHex(t<.26?0x405675:0x51eeff)

 sky.intensity=night?.8:1.9
 edge.color.setHex(night?0x364967:0xbecce3);dash.color.setHex(night?0x52688a:0x9baecc)
 lampGroup.visible=night&&!docked
 deck.visible=approach>.001
 deck.position.z=(1-approach)*5.2
 platform.color.setHex(night?0x182945:0xdce5f4)
 rim.color.setHex(docked?(night?0x61ecca:0x098b73):0x588ffb)
 if(docked)led.color.copy(rim.color)
 bars.forEach((bar,i)=>bar.visible=power*6>i)
 renderer.render(scene,cam);return {heading,yaw,roll:wheels[0][0].rotation.x,distance}
 }
}


let drive,pointerTime=-10000
try{drive=makeRover()}catch(err){console.warn(err)}
function wake(){if(!frame)frame=requestAnimationFrame(step)}
function step(now){
 frame=0
 // Cap continuous scanning to 30 fps on high-refresh displays.
 if(drive && !motion.matches && now-old<31 && !hidden){ wake(); return }
 const dt=Math.min(60,now-old),mobile=innerWidth<=700,r=slot.getBoundingClientRect(),reduced=motion.matches
 old=now
 const w=innerWidth,h=innerHeight,max=Math.max(1,document.documentElement.scrollHeight-h)
 const mix=reduced?1:1-Math.exp(-dt/105)
 sy+=(scrollY-sy)*mix
 const progress=fade(sy/max),anchor=mobile?.59:.5
 let idx=-1
 items.forEach((el,i)=>{if(el.getBoundingClientRect().top<h*anchor)idx=i})
 if(scrollY>=max-3)idx=items.length-1
 if(scrollY<16)idx=-1
 if(idx!==active){
 active=idx;markStop(idx);guide.classList.toggle('active',idx>=0)
 note.textContent=idx<0?'':items[idx].dataset.line
 note.style.animation='none';void note.offsetWidth;note.style.animation=''
 bot.title=idx<0?'Replay greeting':'Nova';bot.setAttribute('aria-label',idx<0?'Replay Nova’s greeting':'Nova — '+note.textContent)
 if(idx>=0)start=-10000
 if(enabled)synth.cancel();speak()
 }
 const remaining=max-sy
 approach=reduced?Number(remaining<30):ease(1-remaining/Math.min(340,h*.41))
 const parked=idx===items.length-1&&remaining<16
 if(parked!==docked){
   docked=parked;dockTime=now;charge.hidden=!parked
 }
 if(docked){
  power=reduced?1:Math.min(1,.16+(now-dockTime)/7000)
  charge.style.setProperty('--fill',power)
  const message=power>=1?'Charged':'Charging'
  if(statusLabel.textContent!==message)statusLabel.textContent=message
 }else power=0
 const compact=mobile&&active>=0
 const width=compact?w:mobile?r.width:Math.min(r.width,h*.51)
 const x=compact?0:r.left+(r.width-width)/2
 const landing=mobile?r.top:Math.min(r.top+scrollY+(r.height-width*.84)/2,h-width*.84-42)
 const arrival=landing+(reduced?0:(h-width*.84-56-landing)*progress)
 const y=compact?0:mobile?landing:Math.min(arrival,document.querySelector('footer').getBoundingClientRect().top-width*.84-45)
 guide.style.width=width+'px'
 guide.style.transform='translate3d('+x+'px,'+y+'px,0)'
 const t=reduced?6:Math.max(0,(now-start)/1000)
 const eye=bot.getBoundingClientRect()
 const tx=reduced||mx==null?.66:Math.tanh((eye.left+eye.width*.404-mx)/235)
 const ty=reduced||my==null?0:Math.tanh((my-eye.top-eye.height*.31)/180)
 if(t>=5.25){
 gx+=(tx-gx)*mix;gy+=(ty-gy)*mix
 }else{gx=.87;gy=0}
 if(!hidden){
   drive?.(now,dt,t,reduced)
   if(!drive || t<5.25) draw(t)
   else c.clearRect(0,0,c.canvas.width,c.canvas.height)
 }
 if((drive&&!reduced&&!hidden&&!document.hidden)||(docked&&power<1&&!hidden)||t<5.25||Math.abs(sy-scrollY)>.25||Math.abs(tx-gx)+Math.abs(ty-gy)>.003)wake()
}
addEventListener('pointermove',ev=>{if(ev.pointerType==='mouse'){pointerTime=performance.now();mx=ev.clientX;my=ev.clientY;wake()}},{passive:true})
document.documentElement.onpointerleave=()=>{mx=my=null;wake()}
for(let type of ['scroll','resize'])addEventListener(type,wake,{passive:true})
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){clearTimeout(timer);if(enabled)synth.cancel()}
  else wake()
})
document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',wake))
motion.addEventListener('change',wake)
bot.onclick=()=>{if(active<0)start=performance.now();else if(enabled)speak();else note.animate?.([{opacity:.35},{opacity:1}],{duration:250});wake()}
wake()

const main=document.querySelector('main')
const stops=items.map((item,i)=>{
 const a=document.createElement('a')
 a.className='waypoint'
 a.href='#'+(item.id||item.parentElement.id)
 a.setAttribute('aria-label','Jump to '+item.querySelector('h3').textContent)
 main.append(a)
 return a
})
function mapRoute(){
 const bounds=main.getBoundingClientRect()
 const left=bounds.left*.48
 const half=Math.min(slot.getBoundingClientRect().width,innerHeight*.51)*.354
 stops.forEach((link,i)=>{
  const heading=items[i].querySelector('.over,h3').getBoundingClientRect()
  link.style.top=(heading.top+scrollY+heading.height/2)+'px'
  link.style.left=(left-bounds.left)+'px'
 })

 guide.style.setProperty('--lane',Math.floor(half*2-18)+'px')
 wake()
}
function markStop(idx){
 stops.forEach((a,i)=>{
  a.classList.toggle('visited',i<idx)
  if(i===idx)a.setAttribute('aria-current','step')
  else a.removeAttribute('aria-current')
 })
}
new ResizeObserver(mapRoute).observe(main)
addEventListener('resize',mapRoute)
mapRoute()
