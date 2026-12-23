// An illustrative reaction chamber. Positions, sample sizes and durations
// are for storytelling only. Only the reaction library decides the products.
const tau = Math.PI * 2;
const mint = '#52efd0';
const palette = {
  H:'#d3f7ff', He:'#e1b7ff', N:'#657eff', O:'#ff6279', F:'#f2e574',
  C:'#394354', Si:'#69718e', P:'#fff1cc', S:'#ffd537', Cl:'#aeed5e',
  Fe:'#8f9aa8', Cu:'#ef9462', Au:'#ffd050', Br:'#a02d16', I:'#514560',
  Ag:'#eef6ff', Hg:'#c1d4db', B:'#67565b', Ar:'#bb90f9', Ne:'#fa9dbe'
};
const clamp = x => Math.max(0, Math.min(1,x));
const ease = x => clamp(x)**2 * (3-2*clamp(x));
const alpha = (hex, a) => hex + Math.round(255*clamp(a)).toString(16).padStart(2,'0');
const hash = n => {
  const x = Math.sin(n*86.38+21.36)*3718.93;
  return x - Math.floor(x);
};

export function vessel(container) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  canvas.style.cssText='display:block;width:100%;height:100%;pointer-events:none';
  container.replaceChildren(canvas);
  const c=canvas.getContext('2d',{alpha:true});
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false, frame=0, previous=-Infinity, start=0, now=0, lastWall=0;
  let samples=[], result, glow=mint, effect='none', has=()=>false;
  let w=0,h=0;

  function gradient(g,stops) {
    for(const [t,color] of stops) g.addColorStop(t,color);
    return g;
  }
  const across = (x1,x2,...stops) => gradient(c.createLinearGradient(x1,0,x2,0),stops);
  const down = (y1,y2,...stops) => gradient(c.createLinearGradient(0,y1,0,y2),stops);
  function paint(fill,stroke,width=1) {
    if(fill) { c.fillStyle=fill; c.fill(); }
    if(stroke) { c.strokeStyle=stroke; c.lineWidth=width; c.stroke(); }
  }
  function oval(x,y,rx,ry,fill,stroke,width,from=0,to=tau) {
    c.beginPath();
    c.ellipse(x,y,rx,ry,0,from,to);
    paint(fill,stroke,width);
  }
  function path(coords,fill,stroke,width) {
    c.beginPath(); c.moveTo(...coords[0]);
    for(let i=1;i<coords.length;i++) c.lineTo(...coords[i]);
    paint(fill,stroke,width);
  }
  function light(x,y,rx,ry,color,strength) {
    c.save(); c.translate(x,y); c.scale(rx,ry);
    const g=gradient(c.createRadialGradient(0,0,0,0,0,1),[
      [0,alpha(color,strength)],[.38,alpha(color,strength*.54)],[1,alpha(color,0)]
    ]);
    oval(0,0,1,1,g);
    c.restore();
  }
  function drum(radius,top,depth,ry,fill,stroke) {
    c.beginPath();
    c.ellipse(0,top,radius,ry,0,0,Math.PI);
    c.ellipse(0,top+depth,radius,ry,0,Math.PI,0,true);
    c.closePath();
    paint(fill,stroke,.6);
  }
  function steel(radius) {
    return across(-radius,radius,[0,'#27465a'],[.024,'#78929f'],[.05,'#405c72'],
      [.13,'#102030'],[.225,'#17293a'],[.31,'#384e61'],[.41,'#18313f'],
      [.52,'#0a141f'],[.67,'#10242c'],[.8,'#38596b'],[.87,'#274353'],
      [.924,'#142737'],[.973,'#395368'],[.995,'#a2d2e3'],[1,'#374651']);
  }
  function base() {
    light(0,286,175,37,glow,.24);
    oval(0,292,133,25,'#02050ce0','#5285965c');
    drum(130,279,14,26,steel(130),'#6ac4db44');
    oval(0,286,130,26,null,alpha(glow,.48),.9,0,Math.PI);
    drum(132,272,11,26,steel(132),'#40637c');
    oval(0,272,132,26,'#172939','#84adbb',.8);
    oval(0,272,128,25,'#071525','#334855');
    for(let i=0;i<84;i++) {
      const a=i/84*tau;
      const size=i%7===0?6:3;
      path([[126*Math.cos(a),272+25*Math.sin(a)],[(126-size)*Math.cos(a),272+(25-size*.2)*Math.sin(a)]],
        null,i%7===0?'#8ed5e4':'#3b677d',i%7===0?1.5:.9);
    }
    drum(114,263,11,22,steel(114),'#6ac7df88');
    oval(0,270,114,22,null,alpha(glow,.92),1.6,0,Math.PI);
    oval(0,263,114,22,'#0c1b27','#587988',1.3);
    oval(0,263,108,20,'#09121b',glow,1.2);
    light(0,263,141,25,glow,.26);
    oval(0,263,98,19,'#091922','#9cddf180');
    oval(0,263,93,16,'#0e2631',alpha(glow,.48));
    oval(0,263,74,12,null,alpha(glow,.3));
    const phase=now*.72;
    for(let i=0;i<3;i++){
      const a=phase+i*tau/3;
      oval(0,263,108,20,null,'#d6fffa',2.1,a,a+.25);
      light(108*Math.cos(a),263+20*Math.sin(a),16,6,glow,.77);
    }
    light(0,297,42,7,glow,.16);
  }

  function glassBack() {
    drum(99,54,209,19,across(-99,99,
      [0,'#c8fcff60'],[.08,'#29688866'],[.18,'#17364755'],[.48,'#071b2b33'],
      [.72,'#2d5c7111'],[.93,'#8cbdeb40'],[1,'#85e4fb8a']),'#9fdceca6');
    drum(94,53,208,17,down(51,272,[0,'#02131eac'],[.17,'#1429364f'],
      [.64,'#27526808'],[1,alpha(glow,.16)]),'#83e5ee42');
    light(0,76,108,48,glow,.095);
    for(const sign of [-1,1]) {
      path([[sign*100,54],[sign*100,263]],null,'#f0fdff9d',.8);
      path([[sign*96,54],[sign*96,263]],null,alpha(glow,.53),1);
    }
  }

  function glassFront() {
    drum(98.8,53,209,19,across(-99,99,[0,'#dffbffe0'],[.017,'#c0e9fd33'],[.034,'#2883a92b'],
      [.066,'#0813291a'],[.086,'#eeffff44'],[.14,'#b8eeff10'],[.18,'#90d0ef00'],
      [.65,'#c5ecff04'],[.79,'#c1e0f80a'],[.83,'#badff32b'],[.835,'#a8def403'],
      [.885,'#b8ebff34'],[.9,'#c5f9ff14'],[.96,'#35638205'],[.987,'#cbfaff55'],[1,'#ddfaffc0']));
    c.fillStyle=down(75,263,[0,'#ffffff04'],[.12,'#efffff7a'],[.55,'#ffffff13'],[1,'#a2fbff00']);
    c.fillRect(-83,75,3.4,185);
    c.fillRect(-76,75,1,185);
    c.fillRect(84,75,1.8,185);
    for(let i=0;i<=20;i++){
      const y=101+i*7.1, length=i%5===0?16:i%2===0?9:6;
      path([[-64,y],[-64+length,y+length*.117]],null,i%5===0?'#e7faffbd':'#c5edff7a',i%5===0?1.4:.9);
    }
    oval(0,262,99,19,null,'#aeeaffb2',1.25,0,Math.PI);
    oval(0,259,97,18,null,'#b9f3ff57',1,0,Math.PI);
    oval(0,60,94,18,null,'#9beafe7a',1,0,Math.PI);
    light(-84,95,10,44,'#dcf5ff',.16);
    light(88,230,9,35,glow,.14);
  }

  function lid() {
    drum(101,47,9,19,steel(101),'#d9fcff6d');
    oval(0,53,101,19,null,alpha(glow,.9),1.4,0,Math.PI);
    drum(105,39,11,20,steel(105),'#b3e4ff87');
    oval(0,39,105,20,'#263e51','#95b8c9',1);
    oval(0,39,100,18,'#101d2c','#42677b');
    oval(0,39,86,15,'#112c35','#72b3c4');
    oval(0,39,82,14,'#08121e',alpha(glow,.88),1);
    oval(0,39,78,12,'#0c1c26','#597a91');
    oval(0,39,66,10,null,alpha(glow,.21));
    light(0,39,88,16,glow,.25);
    for(const a of [.27,1.15,1.99,2.87,3.6,4.3,5.12,5.82]) {
      oval(91*Math.cos(a),39+16*Math.sin(a),3.5,1.05,'#07131e','#6b8c9b',.65);
    }
    oval(0,39,103,19.6,null,'#d7f7ffad',1,1.86,2.77);
  }

  function water(level,t) {
    if(level<=0) return;
    const y=259-100*level;
    const wave=1.25*Math.sin(now*2.2)+Math.sin(t*10)*Math.exp(-t*1.2)*11;
    const fluid=down(y,278,[0,'#58d6ff87'],[.2,'#247fc7aa'],[.63,'#1468af77'],[1,'#75eaffd4']);
    const drawWave=()=>{
      c.moveTo(-94,y);
      c.bezierCurveTo(-54,y+22+wave,34,y+26-wave,94,y);
    };
    c.beginPath(); drawWave(); c.lineTo(94,259);
    c.ellipse(0,259,94,17,0,0,Math.PI);
    c.closePath(); paint(fluid,'#a6eeffaa');
    c.beginPath(); drawWave(); c.bezierCurveTo(58,y-19-wave,-37,y-24+wave,-94,y);
    paint(across(-94,94,[0,'#9beafaaf'],[.41,'#3886b080'],[.75,'#52caf7ad'],[1,'#affaefad']),'#acfbff',1.3);
    light(0,y,102,17,'#76dfff',.26);
    light(0,260,92,18,'#89eeff',.65);
    for(let i=0;i<26;i++) {
      const x=(hash(i+5)-.5)*172, p=hash(i+95);
      const yy=257-(83*level)*p, r=1+hash(i+752)*2;
      oval(x,yy,r,r,null,'#d5fbff88',.55);
      oval(x-r*.24,yy-r*.45,r*.42,r*.3,'#dfffffc2');
    }
    for(let i=1;i<=3;i++) {
      const a=now*.52+i/3, p=a-Math.floor(a);
      oval(0,y,p*82,p*13,null,alpha('#d3ffff',(1-p)*.56),.9);
    }
    // Condensation slides down during cooling, leaving a few beads behind.
    for(let i=0;i<21;i++) {
      const x=(hash(i+84)-.5)*163, initialY=83+hash(i+136)*41;
      const yy=initialY+Math.max(0,t-hash(i+32)*1.7)**2*86*(i%3?1:0);
      if(yy>y-10) continue;
      const r=1+hash(i+124)*2;
      oval(x,yy,r,r*1.24,'#bbecff27','#def9ff80',.58);
      oval(x-r*.26,yy-r*.53,r*.34,r*.31,'#c6f7ffce');
    }
  }

  function ball(x,y,r,color) {
    const g=gradient(c.createRadialGradient(x-r*.36,y-r*.42,.1,x,y,r),[
      [0,'#ffffff'],[.31,color],[.71,color],[1,'#182538']
    ]);
    oval(x,y,r,r,g,alpha(color,.82),.56);
    oval(x-r*.35,y-r*.46,r*.26,r*.18,'#ffffffb0');
  }
  function floating(parts,index,total,progress,bent=false) {
    const v=hash(index), angle=now*(.44+hash(index+7)*.43)+index*2.4;
    const z=.5+Math.cos(angle)*.5;
    const span=parts.length===1?78:65;
    const x=span*Math.sin(angle)*(.61+.39*hash(index+31));
    const y=(97+((index+.5)/total)*133+Math.sin(now*.86+v*21)*15)*progress + (1-progress)*53;
    const scale=(.74+.39*z)*(total>20 ? .79 : 1);
    c.save();
    c.translate(x,y); c.rotate(angle*1.4); c.scale(scale,scale);
    if(parts.length===1) ball(0,0,5.3,parts[0]);
    else if(parts.length===2) {
      ball(-4.35,0,5.1,parts[0]); ball(4.35,0,5.1,parts[1]);
    } else {
      ball(-9.3,bent?5.5:0,5.5,parts[1]);
      ball(9.3,bent?5.5:0,5.5,parts[2]);
      if(parts[3]) ball(0,-8,4.5,parts[3]);
      ball(0,0,6,parts[0]);
    }
    c.restore();
  }

  function nugget(x,y,r,color,seed) {
    c.save();
    c.translate(x,y);c.scale(r,r);
    oval(0,.41,1.15,.28,'#02041077');
    const points=[[-1,.12],[-.83,-.45],[-.6,-.66],[.01,-.83],[.78,-.6],[1,.02],[.69,.39],[-.23,.49],[-.85,.36]];
    const middle=[-.2+hash(seed)*.42,hash(seed+25)*.19-.22];
    path(points,color);
    for(let i=0;i<points.length;i++){
      const shade=hash(seed*7+i)*.28;
      path([points[i],points[(i+1)%points.length],middle],i<4?alpha('#ffffff',shade+.06):alpha('#010817',shade+.26));
    }
    path(points.slice(1,5),null,'#eaffffad',.051);
    path([points[1],middle,points[4]],null,'#f2ffff5f',.022);
    for(let i=1;r>4&&i<24;i++) {
      c.fillStyle=i%2?'#ffffff50':'#0013225e';
      c.fillRect(hash(i*4+seed)*1.45-.74,hash(i+seed)*.74-.48,.056,.05);
    }
    c.restore();
  }
  function pile(color,x,span,progress,seed) {
    const n=span<12 ? 1 : Math.max(5,Math.floor(span*.13));
    c.save(); c.globalAlpha*=ease(progress*3);
    for(let i=0;i<n;i++) {
      const p=clamp(progress*1.38-hash(i+seed)*.38);
      const u=i/n, a=(hash(i+seed+30)-.5)*.66+(u-.5)*.49;
      const radius=Math.min(Math.max(3,span*.32),8+hash(i+41)*10);
      const yy=243+u*20-14*Math.cos(a*3.4);
      const y=58+(yy-58)*Math.min(1,(p*1.2)**2)-Math.max(0,Math.sin((p-.84)*20))*7*(p>.84?1:0);
      nugget(x+span*a,y,radius,color,seed+i);
    }
    c.restore();
  }

  function alloy(color) {
    oval(0,258,75,11,'#031017ba');
    path([[-70,230],[40,236],[47,259],[-75,251]],across(-75,45,[0,'#4b5360'],[.14,color],[.38,color],[.84,'#5a4c43'],[1,color]),color);
    path([[40,236],[67,219],[74,240],[47,259]],color);
    path([[40,236],[67,219],[74,240],[47,259]],'#130e1d72');
    path([[-70,230],[-43,214],[67,219],[40,236]],color,'#ffe7c2',1);
    path([[-70,230],[-43,214],[67,219],[40,236]],'#ffffff50');
    path([[-67,230],[40,236],[65,220]],null,'#fffbf8',1.25);
  }

  function drawSamples() {
    const gases=samples.filter(s=>s.phase==='gas');
    const solids=samples.filter(s=>s.phase==='padat');
    const count=gases.length ? Math.ceil(15/gases.length)*gases.length : 0;
    for(let i=0;i<count;i++) {
      const s=gases[i%gases.length];
      const t=ease((now-s.birth)*1.4);
      const color=palette[s.symbol] || '#c29bff';
      c.save();c.globalAlpha*=t;
      floating(s.category==='noble'?[color]:[color,color],i,count,t);
      c.restore();
    }
    const n=solids.length;
    solids.forEach((s,i)=>{
      const x=146*((i+.5)/n-.5);
      pile(palette[s.symbol]||'#c0ccde',x,148/n,ease((now-s.birth)*1.26),s.z);
    });
    const cloudSize=Math.max(18,Math.ceil(240 / Math.max(1,samples.filter(s=>s.phase==='unknown').length)));
    for(const s of samples) {
      const t=ease((now-s.birth)*1.42);
      c.save(); c.globalAlpha*=t;
      if(s.phase==='cair') {
        if(s.symbol==='Br') {
          drum(93,258-37*t,37*t,17,down(220,276,[0,'#a43524bd'],[1,'#4d160eeb']),'#dc744d');
          oval(0,258-37*t,93,17,'#b8432f9a','#ff997e');
          light(0,198,91,87,'#bd3719',.3);
        } else {
          for(let i=0;i<8;i++) {
            const x=hash(i)*125-63, y=252+hash(i+6)*12, r=8+hash(i+7)*16;
            oval(x,y,r,r*.55,down(y-r*.55,y+r*.55,[0,'#d4e1ff'],[.25,'#ffffff'],[.6,'#31465d'],[1,'#b6d4e5']),'#ccf0ff');
          }
        }
      } else if(s.phase==='unknown') {
        // No invented state of matter for elements without bulk properties.
        for(let i=0;i<cloudSize;i++) {
          const a=i*2.4+now+s.z, v=hash(s.z+i)*6;
          oval(60*Math.sin(a)*Math.cos(v),163+54*Math.sin(v),1,1,'#dca8ffb3');
        }
      }
      c.restore();
    }
  }

  function drawProduct(p,t) {
    const {O,N,C,H,S,Cl,I}=palette;
    if (result.kind==='alloy') {
      alloy(result.color);
    } else if(effect==='water') {
      if(has('Pt')) nugget(-40,250,16,'#ccd3da',27);
      water(p,Math.max(0,t-.47));
    } else if(effect==='gas'||(has('S')&&has('O'))) {
      if(has('Fe')) nugget(33,250,19,palette.Fe,26);
      for(let i=0;i<13;i++) {
        let pieces;
        if(has('C')) pieces=[C,O,O];
        else if(has('S')) pieces=[S,O,O];
        else if(has('N')&&has('H')) pieces=i%5===0?[N,N]:i%5===1?[H,H]:[N,H,H,H];
        else if(has('N')) pieces=[N,O];
        else if(has('H')) pieces=[H,has('Cl')?Cl:I];
        else pieces=i%3===0?[O,O]:[O,O,O];
        floating(pieces,i,13,1,!has('C'));
      }
    } else {
      let color=result.color;
      if (effect==='glow') color=has('Fe')?'#303442':has('Na')&&has('O')?'#f0e8b0':'#eff2f6';
      if (has('Zn')&&has('O')&&t>2) color='#f3f3ef';
      pile(color,0,146,1,57);
    }
  }

  function transition(t) {
    if(t>=2.25) return;
    const active=effect==='glow';
    const amount=ease(t/.55)*(1-ease((t-.61)/(active?1.55:1.01)));
    const y=active?238:176;
    c.save(); c.globalAlpha=amount;
    light(0,y,120,104,glow,active ? .95 : .62);
    light(0,y,60,56,'#fffafa',active ? .91 : .36);
    if(active) {
      for(let i=0;i<33;i++) {
        const v=(hash(i+4)+t*(.53+hash(i+48)))%1;
        const x=124*(hash(i+93)-.5)+Math.sin(i+t*8)*8;
        light(x,y-v*106,6,14,glow,.74*(1-v));
        oval(x,y-v*106,1.5,2.4,alpha('#ffffeb',1-v));
      }
    }
    c.restore();
  }

  function draw() {
    if(!w||!h) return;
    const scale=Math.min(w/297,h/340);
    c.resetTransform();
    c.clearRect(0,0,w,h);
    c.setTransform(scale,0,0,scale,w*.5,h*.5-170*scale);
    const t=now-start;
    light(0,182,179,163,glow,.105+.02*Math.sin(now*1.57));
    base();
    glassBack();
    c.save();
    c.beginPath();
    c.ellipse(0,258,94,17,0,0,Math.PI);
    c.lineTo(-94,50);c.lineTo(94,50);c.closePath();c.clip();
    if(effect==='none') {
      drawSamples();
    } else {
      const p=ease((t-.39)/1.06);
      if(p<1) {
        c.globalAlpha=1-ease(t/.77);
        drawSamples();
      }
      if(p>0) { c.globalAlpha=p; drawProduct(p,t); }
      c.globalAlpha=1;
      transition(t);
    }
    c.restore();
    glassFront();
    lid();
  }

  function tick(ms) {
    frame=0;
    if(!visible||document.hidden||motion.matches) return;
    if(ms-previous>=32) {
      now+=Math.max(0,Math.min(.1,(ms-lastWall)/1000));
      previous=lastWall=ms;
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function redraw() {
    cancelAnimationFrame(frame);
    if(!visible||document.hidden) return;
    lastWall=performance.now();
    if(motion.matches) now=Math.max(now,start+4);
    draw();
    if(!motion.matches) frame=requestAnimationFrame(tick);
  }
  function resize(){
    const ratio=Math.min(devicePixelRatio||1,2.5);
    w=canvas.width=Math.floor(container.clientWidth*ratio);
    h=canvas.height=Math.floor(container.clientHeight*ratio);
    redraw();
  }
  new ResizeObserver(resize).observe(container);
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting; redraw();
  }).observe(container);
  document.addEventListener('visibilitychange',redraw);
  motion.addEventListener('change',redraw);
  if(container.clientWidth && container.clientHeight) {
    visible=true;
    resize();
  }
  return {
    set(elementsArray, outcome) {
      start=now;
      samples=elementsArray.map(e=>({
        ...e,birth:samples.find(x=>x.z===e.z)?.birth??start
      }));
      result=outcome;
      has=symbol=>samples.some(e=>e.symbol===symbol);
      effect=result?.effect || 'none';
      glow=effect==='none'?mint:result.color;
      redraw();
    }
  };
}
