/* Mozart conceptual: pentagrama de luz que gira, moño rojo de su coleta y notas que salen al hablar */
window.MOZART_BOW = (u)=>`<svg class="mz-bowsvg" viewBox="0 0 120 70" aria-hidden="true"><defs><linearGradient id="mzR${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f97ff"/><stop offset="1" stop-color="#3243a8"/></linearGradient></defs>
<path d="M60 35 C 40 8, 8 6, 6 22 C 4 40, 34 46, 60 35 Z" fill="url(#mzR${u})"/><path d="M60 35 C 80 8, 112 6, 114 22 C 116 40, 86 46, 60 35 Z" fill="url(#mzR${u})"/>
<path d="M56 38 L40 68 L50 62 L54 70 Z M64 38 L80 68 L70 62 L66 70 Z" fill="#3a4bb5"/><ellipse cx="60" cy="35" rx="9" ry="8" fill="#5a6fe0"/>
<path d="M14 20 C 24 16, 40 20, 52 30 M106 20 C 96 16, 80 20, 68 30" stroke="#c9d3ff" stroke-width="2" fill="none" opacity=".7"/></svg>`;
window.MOZART_HOLO = ()=>`<div class="mzc">
  <div class="mzstaff">${[0,1,2,3,4].map(i=>`<i style="--k:${i}"></i>`).join("")}</div>
  <div class="mzcore"></div>
  <div class="mzbowwrap">${window.MOZART_BOW("h")}</div>
  <div class="mznotes">${["♪","♫","♩","♬","♪","♫"].map((n,i)=>`<b style="--n:${i}">${n}</b>`).join("")}</div>
  <div class="mzeq">${Array.from({length:9},(_,i)=>`<i style="--e:${i}"></i>`).join("")}</div>
</div>`;
/* Esfera Mozart: orbe perla que se deforma con la voz, pentagrama que la rodea y notas que salen */
window.MOZART_HOLO = ()=>`<div class="mzc"><canvas class="mzorb" width="600" height="600"></canvas><div class="mzbowwrap">${window.MOZART_BOW("h")}</div></div>`;
window.MZ_ORB = (function(){
  let raf=null, notes=[], t0=performance.now(), smooth=0;
  function start(cv,getVol,getState){ const x=cv.getContext("2d"), W=cv.width, H=cv.height, cx=W/2, cy=H/2+10, R=150;
    const glyph=["♪","♫","♩","♬"];
    function frame(now){ if(!cv.isConnected){ raf=null; return; } const t=(now-t0)/1000, st=getState(), v=Math.min(1,getVol()); smooth+= (v-smooth)*0.25;
      const talk=st==="talk", amp=talk?6+smooth*46:3+Math.sin(t*1.3)*1.5;
      x.clearRect(0,0,W,H);
      // halo
      const hg=x.createRadialGradient(cx,cy,R*.6,cx,cy,R*1.9); hg.addColorStop(0,"rgba(140,220,255,"+(0.18+smooth*.35)+")"); hg.addColorStop(1,"rgba(140,220,255,0)"); x.fillStyle=hg; x.fillRect(0,0,W,H);
      // pentagrama trasero (mitad de atrás de las órbitas)
      const tilt=0.32+Math.sin(t*.4)*.06, rot=t*.6;
      function staff(front){ for(let k=0;k<5;k++){ const ry=(R+26+k*9)*tilt, rx=R+26+k*9; x.beginPath(); for(let a=0;a<=Math.PI*2+0.01;a+=0.05){ const s=Math.sin(a+rot); if(front?s<0:s>=0) { x.moveTo(cx+Math.cos(a+rot)*rx, cy+Math.sin(a+rot)*ry - (k-2)*4); continue; } x.lineTo(cx+Math.cos(a+rot)*rx, cy+Math.sin(a+rot)*ry -(k-2)*4); }
        x.strokeStyle="rgba(190,240,255,"+(front?0.75:0.25)+")"; x.lineWidth=front?2:1.4; x.stroke(); } }
      staff(false);
      // esfera deformada
      x.beginPath(); for(let a=0;a<=Math.PI*2+0.01;a+=0.04){ const d=Math.sin(a*3+t*4)*amp*.45+Math.sin(a*5-t*6.3)*amp*.3+Math.sin(a*2+t*2.1)*amp*.25; const r=R+d; const px=cx+Math.cos(a)*r, py=cy+Math.sin(a)*r; a===0?x.moveTo(px,py):x.lineTo(px,py); } x.closePath();
      const g=x.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R*1.05); g.addColorStop(0,"#ffffff"); g.addColorStop(.45,"#e9f4ff"); g.addColorStop(.8,"#9fc9ff"); g.addColorStop(1,"#5c7fd6");
      x.save(); x.shadowColor="rgba(150,220,255,.9)"; x.shadowBlur=30+smooth*40; x.fillStyle=g; x.globalAlpha=.92; x.fill(); x.restore();
      // brillo iridiscente interior (como la referencia)
      x.save(); x.clip(); x.globalCompositeOperation="screen"; const bandY=cy+Math.sin(t*1.7)*18; const ig=x.createLinearGradient(cx-R,0,cx+R,0); ig.addColorStop(0,"rgba(90,140,255,0)"); ig.addColorStop(.3,"rgba(110,160,255,.8)"); ig.addColorStop(.5,"rgba(200,140,255,.85)"); ig.addColorStop(.7,"rgba(255,180,140,.85)"); ig.addColorStop(1,"rgba(255,255,255,0)");
      x.strokeStyle=ig; x.lineWidth=10+smooth*26; x.lineCap="round"; x.beginPath(); for(let i=0;i<=40;i++){ const px=cx-R+i*(2*R/40), py=bandY+Math.sin(i*.35+t*3)*(10+smooth*30); i?x.lineTo(px,py):x.moveTo(px,py);} x.filter="blur(6px)"; x.stroke(); x.filter="none";
      // rizos de peluca: dos espirales blancas sutiles a los lados
      x.globalCompositeOperation="source-over"; x.strokeStyle="rgba(255,255,255,.55)"; x.lineWidth=3; [-1,1].forEach(sd=>{ x.beginPath(); for(let a=0;a<Math.PI*4;a+=0.15){ const rr=4+a*3.2; const px=cx+sd*R*.62+Math.cos(a+t)*rr, py=cy+R*.05+Math.sin(a+t)*rr; a?x.lineTo(px,py):x.moveTo(px,py);} x.stroke(); });
      x.restore();
      // banda roja (cuello de su casaca)
      x.save(); x.globalAlpha=.85; x.strokeStyle="#d81f45"; x.lineWidth=7; x.beginPath(); x.ellipse(cx,cy+R*.78,R*.62,R*.13,0,0,Math.PI); x.stroke(); x.restore();
      staff(true);
      // notas
      if(talk&&Math.random()<smooth*.5+.03) notes.push({x:cx+(Math.random()-.5)*R*1.4,y:cy-R*.6,vy:-(1+Math.random()*1.8),vx:(Math.random()-.5)*1.2,a:1,g:glyph[Math.random()*4|0],s:26+Math.random()*22});
      notes=notes.filter(n=>n.a>0.02); notes.forEach(n=>{ n.x+=n.vx; n.y+=n.vy; n.a*=0.985; x.globalAlpha=n.a; x.fillStyle="#dff7ff"; x.font=n.s+"px serif"; x.fillText(n.g,n.x,n.y); }); x.globalAlpha=1;
      raf=requestAnimationFrame(frame); }
    if(raf) cancelAnimationFrame(raf); raf=requestAnimationFrame(frame); }
  return {start};
})();
/* Versión fina: esfera en WebGL (raymarching con ruido 3D) + capa 2D para pentagrama y notas */
window.MOZART_HOLO = ()=>`<div class="mzc"><canvas class="mzhair" width="640" height="640"></canvas><canvas class="mzgl" width="480" height="480"></canvas><canvas class="mzorb" width="640" height="640"></canvas><div class="mzbowwrap">${window.MOZART_BOW("h")}</div></div>`;
window.MZ_ORB = (function(){
  const VS="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const FS=`precision highp float;uniform vec2 R;uniform float T,V,S;
  vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return -1.+2.*fract(sin(p)*43758.5453);}
  float n3(vec3 p){vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
   return mix(mix(mix(dot(h3(i),f),dot(h3(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),mix(dot(h3(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(h3(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),
              mix(mix(dot(h3(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(h3(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),mix(dot(h3(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(h3(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z);}
  float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n3(p);p*=2.03;a*=.5;}return s;}
  float map(vec3 p){float amp=.03+V*.09+S*.015;float d=fbm(p*1.3+vec3(0.,T*.35,T*.22))*amp+sin(p.y*5.+T*6.)*V*.035+sin(p.x*4.-T*4.)*V*.02;return length(p)-1.+d;}
  vec3 nor(vec3 p){vec2 e=vec2(.002,0.);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
  void main(){vec2 uv=(gl_FragCoord.xy*2.-R)/R.y;vec3 ro=vec3(0.,0.,3.6),rd=normalize(vec3(uv,-2.2));
   float t=0.,glow=0.,hit=0.;for(int i=0;i<72;i++){vec3 p=ro+rd*t;float d=map(p);glow+=.012/(.02+d*d*12.);if(d<.001){hit=1.;break;}t+=d*.8;if(t>6.)break;}
   vec4 col=vec4(0.);
   if(hit>.5){vec3 p=ro+rd*t,n=nor(p);float fr=pow(1.-max(dot(n,-rd),0.),2.2);
    vec3 base=mix(vec3(1.,.72,.86),vec3(.95,.38,.66),fr);
    vec3 iri=.5+.5*cos(6.2831*(fr*1.1+n.y*.25+T*.05+vec3(0.,.33,.67)));
    float band=smoothstep(.16,0.,abs(p.y+sin(p.x*3.+T*2.2)*(.12+V*.25)-.02*sin(T)));
    vec3 c=mix(base,iri,.35*fr+.55*band);
    vec3 L=normalize(vec3(-.5,.7,.8));float sp=pow(max(dot(reflect(-L,n),-rd),0.),48.);float df=.55+.45*max(dot(n,L),0.);
    c=c*df+sp*.9+fr*vec3(1.,.45,.7)*.6;
    float collar=0.;
    col=vec4(c,clamp(.5+fr*.6+band*.25+sp*.8,0.,1.));}
   vec3 g=vec3(1.,.55,.8)*glow*(.05+V*.12);col.rgb+=g*(1.-col.a);col.a=max(col.a,clamp(length(g)*1.4,0.,1.));
   gl_FragColor=vec4(col.rgb*col.a,col.a);}`;
  let raf=null, notes=[], sm=0, ss=0;
  function start(cvGL,cv2,getVol,getState){ const t0=performance.now();
    const gl=null; let prog=null,uR,uT,uV,uS; if(cvGL) cvGL.style.display="none";
    if(gl){ const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return s;}; prog=gl.createProgram(); gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS)); gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS)); gl.linkProgram(prog);
      if(!gl.getProgramParameter(prog,gl.LINK_STATUS)) prog=null; else { gl.useProgram(prog); const b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
        const loc=gl.getAttribLocation(prog,"p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0); uR=gl.getUniformLocation(prog,"R"); uT=gl.getUniformLocation(prog,"T"); uV=gl.getUniformLocation(prog,"V"); uS=gl.getUniformLocation(prog,"S"); } }
    const x=cv2.getContext("2d"), W=cv2.width, H=cv2.height, cx=W/2, cy=H/2, Rr=W*0.305, glyph=["♪","♫","♩","♬"];

    const hc=null, hx=null; { const hh=cv2.parentNode.querySelector(".mzhair"); if(hh) hh.style.display="none"; }
    const NP=5200, PT=[]; for(let i=0;i<NP;i++){ const y=1-2*Math.random(), r=Math.sqrt(1-y*y), th=Math.random()*6.283; PT.push({x:Math.cos(th)*r,y,z:Math.sin(th)*r,rad:.8+Math.pow(Math.random(),.6)*.3,j:Math.random()*6.28,k:.6+Math.random()*.8,c:Math.random(),f:.4+Math.random()*1.2}); }
    const ST=[]; for(let i=0;i<700;i++){ const y=1-2*Math.random(), r=Math.sqrt(1-y*y), th=Math.random()*6.283; ST.push({x:Math.cos(th)*r,y,z:Math.sin(th)*r,rad:1.08+Math.random()*.5,j:Math.random()*6.28,c:Math.random()}); }
    const QT=[]; for(let i=0;i<1700;i++){ const u=Math.pow(Math.random(),.9); QT.push({u,o:(Math.random()*2-1)*Math.sqrt(Math.random()),j:Math.random()*6.28,c:Math.random()}); }
    const WG=[], BW=[]; { const S=W/100, oc=document.createElement("canvas").getContext("2d");
      const cap=new Path2D("M19.5 49 C 17 30, 32 16.5, 51 16.5 C 70 16.5, 83.5 28, 82 47 C 81.5 55, 79 60, 75.5 62 L 69 53 C 66 41, 57 34.5, 46 34 C 34 34, 25 41, 19.5 49 Z");
      const strokes=["M24 42 C 30 29, 44 22, 60 23 C 70 24, 78 31, 80 41","M28 38 C 36 28, 48 25, 62 27 C 71 29, 77 35, 78.5 44","M33 35.5 C 41 29, 52 28, 64 31 C 71 33, 75 38, 76 47","M22 46 C 27 33, 40 25, 56 25.5","M40 20 C 52 18, 64 20, 74 27"].map(d=>new Path2D(d));
      const roll=(ex,ey,rx,ry)=>{ const p=new Path2D(); p.ellipse(ex,ey,rx,ry,0,0,6.283); return p; }; const rolls=[roll(73,47.5,8.6,4),roll(72,55.5,8,3.8)];
      let n=0; while(n<3400){ const X=15+Math.random()*72, Y=14+Math.random()*50; let hit=oc.isPointInPath(cap,X,Y), rl=false; for(const r of rolls) if(oc.isPointInPath(r,X,Y)){hit=true;rl=true;}
        if(!hit) continue; let st=false; oc.lineWidth=1.1; for(const k of strokes) if(oc.isPointInStroke(k,X,Y)) st=true; for(const r of rolls){ oc.lineWidth=1; if(oc.isPointInStroke(r,X,Y)) st=true; }
        WG.push({x:X*S,y:Y*S,b:st?1:rl?.7:.45+Math.random()*.25,j:Math.random()*6.28}); n++; }
      const bx=74, by=60.5; const lp=(cx0,cy0,rx,ry,rot)=>{ const p=new Path2D(); p.ellipse(cx0,cy0,rx,ry,rot,0,6.283); return p; };
      const parts=[lp(bx-4.2,by-.6,4.2,2.3,-.25),lp(bx+4.2,by-.6,4.2,2.3,.25),lp(bx,by,1.5,1.5,0),lp(bx-1.8,by+3.2,1,3,.35),lp(bx+1.8,by+3.2,1,3,-.35)];
      n=0; while(n<700){ const X=bx-9+Math.random()*18, Y=by-4+Math.random()*10; let side=0,hit=false; parts.forEach((q,ix)=>{ if(oc.isPointInPath(q,X,Y)){hit=true; side=ix;} }); if(!hit) continue; BW.push({x:X*S,y:Y*S,dx:(X-bx)*S,s:side,j:Math.random()*6.28}); n++; } }
    const RX=cx+Rr*.74, RY=cy+Rr*.14, NS=150, SEG=18, strands=[];
    for(let i=0;i<NS;i++){ const len=Rr*(.75+Math.random()*.45), sl=len/SEG, ox=(Math.random()-.5)*Rr*.14, oy=(Math.random()-.5)*Rr*.08, fan=(Math.random()-.5), ph=Math.random()*6.28, clump=(i%7)/7;
      const pts=[]; for(let k=0;k<=SEG;k++) pts.push({x:RX+ox+k*sl*.35,y:RY+oy+k*sl*.94,px:RX+ox+k*sl*.35,py:RY+oy+k*sl*.94});
      const w=.6+Math.random()*1.4, sh=Math.random(); strands.push({pts,sl,ox,oy,ph,clump,fan,w,a:.22+Math.random()*.5,c:sh>.85?"250,251,253":sh>.4?"222,226,233":"190,197,210"}); }
    function hair(t,talk,v){ if(!hx) return; hx.clearRect(0,0,W,H);
      const bob=Math.sin(t*1.25)*Rr*.012, rootX=RX+Math.sin(t*.9)*Rr*.01, rootY=RY+bob;
      for(const s of strands){ const P=s.pts; P[0].x=rootX+s.ox; P[0].y=rootY+s.oy;
        const wind=Math.sin(t*1.1+s.clump*2.2)*.22+Math.sin(t*2.7+s.ph)*.07+(talk?Math.sin(t*9+s.ph)*v*.9:0);
        for(let k=1;k<P.length;k++){ const q=P[k], vx=(q.x-q.px)*.955, vy=(q.y-q.py)*.955; q.px=q.x; q.py=q.y; const f=k/P.length; q.x+=vx+wind*f*1.2+(.32+s.fan*.55)*f*(1-f*.4); q.y+=vy+.30; }
        for(let it=0;it<3;it++) for(let k=1;k<P.length;k++){ const a=P[k-1], b=P[k]; let dx=b.x-a.x, dy=b.y-a.y, d=Math.hypot(dx,dy)||1, df=(d-s.sl)/d; if(k===1){ b.x-=dx*df; b.y-=dy*df; } else { a.x+=dx*df*.5; a.y+=dy*df*.5; b.x-=dx*df*.5; b.y-=dy*df*.5; } }
        hx.beginPath(); hx.moveTo(P[0].x,P[0].y); for(let k=1;k<P.length-1;k++){ const mx=(P[k].x+P[k+1].x)/2, my=(P[k].y+P[k+1].y)/2; hx.quadraticCurveTo(P[k].x,P[k].y,mx,my); }
        const L=P[P.length-1]; hx.lineTo(L.x,L.y);
        hx.strokeStyle="rgba("+s.c+","+s.a+")"; hx.lineWidth=s.w; hx.stroke(); }
      hx.save(); hx.strokeStyle="rgba(70,90,200,.95)"; hx.lineWidth=7; hx.beginPath(); hx.ellipse(rootX,rootY+Rr*.06,Rr*.09,Rr*.035,-.35,0,7); hx.stroke(); hx.restore(); }
    function frame(now){ if(!cv2.isConnected){ raf=null; return; } const t=(now-t0)/1000, talk=getState()==="talk", v=Math.min(1,getVol());
      sm+=((talk?v:0)-sm)*.18; ss+=((talk?1:0)-ss)*.05; hair(t,talk,sm);
      if(prog){ gl.viewport(0,0,cvGL.width,cvGL.height); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform2f(uR,cvGL.width,cvGL.height); gl.uniform1f(uT,t); gl.uniform1f(uV,sm); gl.uniform1f(uS,ss); gl.drawArrays(gl.TRIANGLE_STRIP,0,4); }
      x.clearRect(0,0,W,H);
      { const ry=t*.22+Math.sin(t*.31)*.4, rxa=.3+Math.sin(t*.4)*.1, c1=Math.cos(ry), s1=Math.sin(ry), c2=Math.cos(rxa), s2=Math.sin(rxa), br=1+Math.sin(t*1.6)*.02;
        const fl=.88+.12*Math.sin(t*23)*Math.sin(t*7.3), gy=(Math.random()<.04?(Math.random()*H):-99), gx=(Math.random()-.5)*14;
        const dot=(px,py,r,col,a)=>{ if(Math.abs(py-gy)<10) px+=gx; x.fillStyle="rgba("+col+","+(a*fl).toFixed(3)+")"; const z=r*1.5; x.fillRect(px-z/2,py-z/2,z,z); };
        x.globalCompositeOperation="lighter";
        const sph=(q,extra)=>{ const dx=Math.sin(t*.7*q.f+q.j)*.07, dy=Math.cos(t*.9*q.f+q.j*1.3)*.07, dz=Math.sin(t*.5*q.f+q.j*2.1)*.07;
          let X0=q.x+dx, Y0=q.y+dy, Z0=q.z+dz; let X=X0*c1+Z0*s1, Z=-X0*s1+Z0*c1, Y=Y0*c2-Z*s2; Z=Y0*s2+Z*c2;
          const n=Math.sin(q.x*5+t*5.5)*Math.sin(q.y*6-t*4.2)+Math.sin(q.z*7+t*7+q.j)*.6; const d=q.rad*br+sm*(.22*n+.12*(q.k||1)*Math.sin(t*13+q.j))+extra;
          const per=1/(1-Z*.18); return [cx+X*Rr*d*per, cy+Y*Rr*d*per, (Z+1)/2, per]; };
        for(const q of PT){ const [px,py,dep,per]=sph(q,0); const L=.7+dep*.3+sm*.1, pk=q.c<.33?1:q.c<.66?.4:0;
          dot(px,py,(.8+dep*1.5+sm*q.k)*per, Math.min(255,(214+pk*34)*L|0)+","+Math.min(255,(214-pk*40)*L|0)+","+Math.min(255,(224-pk*14)*L|0), (.14+dep*.75)*(.8+sm*.4)); }
        for(const q of ST){ const [px,py,dep]=sph(q,Math.sin(t*.6+q.j)*.15+sm*.3); dot(px,py,.8+dep, q.c<.4?"255,190,220":"220,224,235", .08+dep*.25); }
        // peluca de puntos
        const bob=Math.sin(t*1.25)*Rr*.012, tw=sm*2.2;
        for(const q of WG){ const px=q.x+Math.sin(t*2.1+q.j)*.9+Math.sin(t*17+q.j)*tw, py=q.y+bob+Math.cos(t*1.7+q.j)*.9+Math.cos(t*15+q.j)*tw;
          dot(px,py,.8+q.b*1.3, q.b>.9?"250,251,255":q.j<1.2?"255,214,232":"222,226,236", (.18+q.b*.55)); }
        // coletita de puntos
        { const sw=Math.sin(t*1.3)*.07+sm*Math.sin(t*9)*.09, rx0=W*.755, ry0=H*.62+bob;
          for(const q of QT){ const u=q.u, ang=.62+sw*u*1.8, L=Rr*.68*u, bx=rx0+Math.sin(ang)*L*.75+Math.sin(u*3.1+t*1.1)*Rr*.05, by=ry0+Math.cos(ang)*L;
            const wd=Rr*(.19*(1-u*.7))*(1+sm*.15), px=bx+Math.cos(ang)*q.o*wd+Math.sin(t*6+q.j)*(1+sm*2), py=by-Math.sin(ang)*q.o*wd*.4+Math.cos(t*5+q.j);
            dot(px,py,1+(1-u)*1.5, q.c<.3?"255,196,220":"228,231,240", (.35+.5*(1-Math.abs(q.o)))*(1-u*.35)); } }
        // moño azul de puntos
        { const wv=Math.sin(t*2.8)*.06+sm*Math.sin(t*11)*.12;
          for(const q of BW){ const px=q.x+q.dx*wv*.6+Math.sin(t*3+q.j)*.7, py=q.y+bob+Math.abs(q.dx)*wv*.5+Math.cos(t*2.6+q.j)*.7;
            dot(px,py,q.s==2?1.8:1.4, q.s==2?"170,195,255":"105,140,255", .55); } }
        x.globalCompositeOperation="source-over"; }
      x.shadowBlur=0;
      if(talk&&Math.random()<sm*.45+.02) notes.push({x:cx+(Math.random()-.5)*Rr*1.6,y:cy-Rr*.5,vy:-(.8+Math.random()*1.6),vx:(Math.random()-.5),a:1,r:(Math.random()-.5)*.6,g:glyph[Math.random()*4|0],s:22+Math.random()*20});
      notes=notes.filter(n=>n.a>.03); for(const n of notes){ n.x+=n.vx+Math.sin(n.y*.05)*.4; n.y+=n.vy; n.a*=.983; x.save(); x.globalAlpha=n.a; x.translate(n.x,n.y); x.rotate(n.r); x.fillStyle="#e6f9ff"; x.shadowColor="#9fe4ff"; x.shadowBlur=10; x.font=n.s+"px serif"; x.fillText(n.g,0,0); x.restore(); }
      raf=requestAnimationFrame(frame); }
    if(raf) cancelAnimationFrame(raf); raf=requestAnimationFrame(frame); }
  return {start};
})();

window.MOZART_WIG = ()=>`<svg class="mzwig" viewBox="0 0 100 100" aria-hidden="true"><defs>
<linearGradient id="wgA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e3e7ee"/><stop offset="1" stop-color="#b4bccb"/></linearGradient>
<radialGradient id="wgR" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#aeb6c6"/></radialGradient>
<filter id="wgS"><feDropShadow dx="0" dy="1.2" stdDeviation="1.2" flood-color="#5b4060" flood-opacity=".35"/></filter></defs>
<g filter="url(#wgS)">
<path d="M19.5 49 C 17 30, 32 16.5, 51 16.5 C 70 16.5, 83.5 28, 82 47 C 81.5 55, 79 60, 75.5 62 L 69 53 C 66 41, 57 34.5, 46 34 C 34 34, 25 41, 19.5 49 Z" fill="url(#wgA)"/>
<g fill="none" stroke="#c3cad7" stroke-width=".7" stroke-linecap="round" opacity=".9">
<path d="M24 42 C 30 29, 44 22, 60 23 C 70 24, 78 31, 80 41"/><path d="M28 38 C 36 28, 48 25, 62 27 C 71 29, 77 35, 78.5 44"/><path d="M33 35.5 C 41 29, 52 28, 64 31 C 71 33, 75 38, 76 47"/><path d="M22 46 C 27 33, 40 25, 56 25.5"/><path d="M40 20 C 52 18, 64 20, 74 27"/></g>
<g><ellipse cx="73" cy="47.5" rx="8.6" ry="4" fill="url(#wgR)"/><path d="M66 47.5 c 2 -2.6 9 -3.2 13 -1 c 1.6 .9 1.4 2.6 -.4 3.1" fill="none" stroke="#a9b2c3" stroke-width=".8"/>
<ellipse cx="72" cy="55.5" rx="8" ry="3.8" fill="url(#wgR)"/><path d="M65.5 55.5 c 2 -2.5 8.6 -3 12.4 -.9 c 1.5 .8 1.3 2.4 -.4 2.9" fill="none" stroke="#a9b2c3" stroke-width=".8"/></g>
</g></svg>`;
window.MOZART_HOLO = ()=>`<div class="mzc"><canvas class="mzhair" width="640" height="640"></canvas><canvas class="mzgl" width="480" height="480"></canvas><canvas class="mzorb" width="640" height="640"></canvas>${window.MOZART_WIG()}<div class="mzbowwrap">${window.MOZART_BOW("h")}</div></div>`;
