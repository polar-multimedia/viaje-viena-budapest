/* Mozart · holograma de nube de puntos en 3D (WebGL).
   Cabeza esférica desordenada + peluca empolvada con rizos laterales + coletita corta + moño azul.
   Todo gira suave sobre el eje Y, flota, y se agita con la voz. */
window.MOZART_BOW = ()=>"";
window.MOZART_WIG = ()=>"";
window.MOZART_HOLO = ()=>`<div class="mzc"><canvas class="mzgl"></canvas><canvas class="mzorb" width="640" height="640"></canvas></div>`;

window.MZ_ORB = (function(){
  let raf=null;
  const R=Math.random, TAU=Math.PI*2;
  const ss=(a,b,x)=>{ x=Math.min(1,Math.max(0,(x-a)/(b-a))); return x*x*(3-2*x); };
  const dir=()=>{ const y=1-2*R(), r=Math.sqrt(1-y*y), a=R()*TAU; return [Math.cos(a)*r,y,Math.sin(a)*r]; };

  /* ---------- geometría ---------- */
  function build(){
    const P=[],S=[],C=[];
    const add=(x,y,z,kind,u,b,c)=>{ P.push(x,y,z); S.push(R(),kind,u,b); C.push(c[0],c[1],c[2]); };
    const skin=()=>{ const q=R(); return q<.5?[1,.55,.78]:q<.8?[1,.74,.88]:q<.93?[.86,.86,.95]:[1,1,1]; };
    const powder=()=>{ const q=R(); return q<.12?[1,.86,.93]:q<.5?[.9,.92,.97]:[1,1,1]; };
    // cabeza: cáscara difusa + interior ralo
    for(let i=0;i<9500;i++){ const d=dir(), sh=R()<.72, r=sh?(.84+Math.pow(R(),.5)*.17):Math.cbrt(R())*.84; add(d[0]*r,d[1]*r,d[2]*r,0,0,sh?(.55+R()*.45):.3+R()*.3,skin()); }
    // partículas sueltas alrededor
    for(let i=0;i<1100;i++){ const d=dir(), r=1.08+Math.pow(R(),1.6)*.42; add(d[0]*r,d[1]*r,d[2]*r,1,0,.25+R()*.4,skin()); }
    // peluca: casquete peinado hacia atrás, copete al frente
    let n=0; while(n<10500){ const d=dir(), hl=-.5+.95*ss(-.3,.75,d[2]); if(d[1]<hl) continue;
      const pomp=ss(.15,1,d[1])*ss(-.35,.65,d[2]), r=1.09+.17*pomp+R()*.05;
      const st=Math.pow(.5+.5*Math.sin(d[0]*24+Math.sin(d[2]*3.2)*1.4),3), edge=1-ss(0,.1,d[1]-hl);
      add(d[0]*r,d[1]*r,d[2]*r,2,0,.3+.7*Math.max(st,edge*.8),powder()); n++; }
    // rizos laterales: dos rollos por lado, eje de frente hacia atrás
    for(const sg of [-1,1]) for(let k=0;k<2;k++) for(let i=0;i<1000;i++){
      const a=R()*TAU, zz=R(), rr=(.125-k*.012)*(.62+.38*Math.sin(Math.PI*zz)), r=rr*(.88+R()*.14), z=-.3+zz*.5;
      const sp=Math.pow(.5+.5*Math.sin(zz*26+a*2),2);
      add(sg*(1.12+Math.cos(a)*r), -.02-k*.25+Math.sin(a)*r, z-.04, 3,0,.22+.5*sp,powder()); }
    // coletita corta: nace en la nuca, cae y se riza al final
    for(let i=0;i<3600;i++){ const u=Math.pow(R(),.85), a=R()*TAU, rad=Math.sqrt(R());
      const rr=(.155*(1-.6*u)+.03*Math.sin(u*3.1))*rad, cy=-.42-.92*u, cz=-1.03-.2*Math.sin(u*2.5);
      const st=Math.pow(.5+.5*Math.sin(a*8+u*5),2);
      add(Math.cos(a)*rr, cy, cz+Math.sin(a)*rr, 4,u,(.35+.65*st)*(1-u*.25),powder()); }
    // moño azul: dos lazos, nudo y dos listones
    const BL=[.36,.52,1], BL2=[.62,.76,1], bx=0, by=-.47, bz=-1.2;
    for(const sg of [-1,1]){ for(let i=0;i<850;i++){ const t=Math.pow(R(),.7), h=.17*Math.pow(Math.sin(Math.PI*Math.pow(t,.62)),.8)+.02, v=(R()*2-1), e=Math.abs(v)>.82||t>.93;
        add(bx+sg*t*.36, by+v*h+ t*.04, bz-(1-Math.abs(v))*.06*Math.sin(Math.PI*t)+ (R()-.5)*.02, 5,t,e?1:.45+R()*.3,e?BL2:BL); }
      for(let i=0;i<320;i++){ const v=R(), w=(R()-.5)*.07*(1+v); add(bx+sg*(.03+.13*v)+w, by-.05-.34*v, bz+(R()-.5)*.02, 5,v*.8,.5+R()*.4,BL); } }
    for(let i=0;i<260;i++){ const d=dir(), r=.06*Math.cbrt(R()); add(bx+d[0]*r,by+d[1]*r,bz+d[2]*r,5,0,1,BL2); }
    // destellos en órbita
    for(let i=0;i<260;i++){ add(1.34+R()*.1,(R()-.5)*.1,0,6,R()*TAU,.5+R()*.5,R()<.5?[1,.8,.9]:[.85,.9,1]); }
    return {P:new Float32Array(P),S:new Float32Array(S),C:new Float32Array(C),n:P.length/3};
  }

  const VS=`attribute vec3 aP; attribute vec4 aS; attribute vec3 aC;
uniform float T,V,A,F,PX; uniform vec2 G; varying vec4 vC;
void main(){ float sd=aS.x, k=aS.y, u=aS.z; vec3 p=aP;
  if(k>5.5){ float a=u+T*(.35+sd*.5); p=vec3(cos(a)*aP.x, aP.y+sin(a*2.+sd*9.)*.12, sin(a)*aP.x); p.y+=p.x*.32; }
  vec3 j=vec3(sin(T*.7*(.5+sd)+sd*40.),cos(T*.9*(.4+sd)+sd*70.),sin(T*.5*(.6+sd)+sd*110.));
  float amp= k<.5?.055: k<1.5?.16: k<5.5?.012:.03;
  p+=j*amp;
  float n=sin(aP.x*5.+T*5.5)*sin(aP.y*6.-T*4.2)+sin(aP.z*7.+T*7.+sd*6.28)*.6;
  if(k<1.5){ p*=1.+sin(T*1.6)*.02+V*(.2*n+.1*sin(T*13.+sd*50.)); }
  else if(k<5.5){ p+=normalize(aP)*V*.05*n+j*V*.035; }
  if(k>3.5&&k<4.5){ float w=u*u; p.x+=sin(T*1.5+u*2.4)*w*(.15+V*.25); p.z+=cos(T*1.15+u*1.8)*w*.08; }
  if(k>4.5&&k<5.5){ float w=abs(aP.x)*2.6+u*.3; p.z+=sin(T*3.2+w*3.)*w*(.05+V*.12); p.y+=sin(T*2.4+w*2.)*w*(.02+V*.05); }
  float c=cos(A), s=sin(A); p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);
  float tx=.2+sin(T*.43)*.07, ct=cos(tx), st=sin(tx); p=vec3(p.x,p.y*ct-p.z*st,p.y*st+p.z*ct);
  p.y+=sin(T*.95)*.085+.2;
  float w=4.3-p.z; vec2 q=p.xy*1.72/w;
  if(abs(q.y-G.x)<.035) q.x+=G.y;
  gl_Position=vec4(q,0.,1.);
  float dep=clamp((p.z+1.5)/3.,0.,1.);
  float sweep=fract(T*.22)*3.4-1.6, sw=exp(-pow((p.y-sweep)*7.,2.));
  float sz= k<.5?1.5: k<1.5?1.2: k<4.5?1.35: k<5.5?1.5:1.7;
  gl_PointSize=PX*sz*(.55+dep*.9)*(1.+V*.35*sd)*(4.3/w)*.8;
  float al=aS.w*(.12+dep*dep*.95)*F*(1.+sw*1.4)*(k<1.5?(.75+V*.5):1.);
  if(k>5.5) al*=.6+.4*sin(T*5.+sd*30.);
  vC=vec4(aC*(1.+sw*.5),al);
}`;
  const FS=`precision mediump float; varying vec4 vC;
void main(){ float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.08,d)*vC.a; gl_FragColor=vec4(vC.rgb*a,a); }`;

  function start(cvGL,cv2,getVol,getState){
    const t0=performance.now(), geo=build();
    const box=cvGL.parentNode, dpr=Math.min(window.devicePixelRatio||1,2.5);
    const fit=()=>{ const s=Math.max(240,Math.min(1100,Math.round(box.clientWidth*1.7*dpr))); if(cvGL.width!==s){ cvGL.width=cvGL.height=s; } };
    fit();
    let gl=null,prog=null,U={};
    try{ gl=cvGL.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false}); }catch(e){}
    if(gl){ const sh=(ty,src)=>{ const s=gl.createShader(ty); gl.shaderSource(s,src); gl.compileShader(s); return s; };
      prog=gl.createProgram(); gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS)); gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS)); gl.linkProgram(prog);
      if(!gl.getProgramParameter(prog,gl.LINK_STATUS)) prog=null;
      else { gl.useProgram(prog);
        const buf=(name,data,size)=>{ const b=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,b); gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW); const l=gl.getAttribLocation(prog,name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l,size,gl.FLOAT,false,0,0); };
        buf("aP",geo.P,3); buf("aS",geo.S,4); buf("aC",geo.C,3);
        for(const k of ["T","V","A","F","PX","G"]) U[k]=gl.getUniformLocation(prog,k);
        gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE); } }
    const x=cv2.getContext("2d"), W=cv2.width, H=cv2.height, glyph=["♪","♫","♩","♬"];
    let notes=[], sm=0, gT=0, gy=-9, gx=0, ang=0, last=t0;
    function frame(now){ if(!cv2.isConnected){ raf=null; return; }
      const t=(now-t0)/1000, dt=Math.min(.05,(now-last)/1000); last=now;
      const talk=getState()==="talk", v=Math.min(1,getVol()); sm+=((talk?v:0)-sm)*.2;
      ang+=dt*(.42+sm*.25);
      if(t>gT){ if(gy<-2&&Math.random()<.5){ gy=Math.random()*1.6-.8; gx=(Math.random()-.5)*.09; gT=t+.09; } else { gy=-9; gT=t+1.2+Math.random()*3; } }
      const fl=.9+.1*Math.sin(t*23)*Math.sin(t*7.3);
      x.clearRect(0,0,W,H);
      if(prog){ if((now|0)%60<17) fit(); gl.viewport(0,0,cvGL.width,cvGL.height); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(U.T,t); gl.uniform1f(U.V,sm); gl.uniform1f(U.A,ang); gl.uniform1f(U.F,fl); gl.uniform1f(U.PX,cvGL.width/300); gl.uniform2f(U.G,gy,gx);
        gl.drawArrays(gl.POINTS,0,geo.n); }
      else { // respaldo sin WebGL: mismos puntos, menos densidad
        const c=Math.cos(ang), s=Math.sin(ang), bob=Math.sin(t*.95)*.085+.2; x.globalCompositeOperation="lighter";
        for(let i=0;i<geo.n;i+=5){ let px=geo.P[i*3], py=geo.P[i*3+1], pz=geo.P[i*3+2]; const k=geo.S[i*4+1], u=geo.S[i*4+2]; if(k>5.5) continue;
          if(k>3.5&&k<4.5) px+=Math.sin(t*1.5+u*2.4)*u*u*(.15+sm*.25); if(k<1.5){ const e=1+sm*.15*Math.sin(t*9+i); px*=e; py*=e; pz*=e; }
          const X=px*c+pz*s, Z=-px*s+pz*c, w=4.3-Z, dep=(Z+1.5)/3, sx=W/2+X*1.72/w*W*.8, sy=H/2-(py+bob)*1.72/w*H*.8;
          x.fillStyle="rgba("+(geo.C[i*3]*255|0)+","+(geo.C[i*3+1]*255|0)+","+(geo.C[i*3+2]*255|0)+","+(geo.S[i*4+3]*(.12+dep*dep*.9)*fl).toFixed(3)+")"; x.fillRect(sx,sy,2.2,2.2); }
        x.globalCompositeOperation="source-over"; }
      if(talk&&Math.random()<sm*.4+.015) notes.push({x:W/2+(Math.random()-.5)*W*.5,y:H*.3,vy:-(.8+Math.random()*1.5),vx:(Math.random()-.5),a:1,r:(Math.random()-.5)*.6,g:glyph[Math.random()*4|0],s:22+Math.random()*18});
      notes=notes.filter(n=>n.a>.03); for(const n of notes){ n.x+=n.vx+Math.sin(n.y*.05)*.4; n.y+=n.vy; n.a*=.982; x.save(); x.globalAlpha=n.a*.9; x.translate(n.x,n.y); x.rotate(n.r); x.fillStyle="#fff0f7"; x.shadowColor="#ffb3d6"; x.shadowBlur=10; x.font=n.s+"px serif"; x.fillText(n.g,0,0); x.restore(); }
      raf=requestAnimationFrame(frame); }
    if(raf) cancelAnimationFrame(raf); raf=requestAnimationFrame(frame);
  }
  return {start};
})();
