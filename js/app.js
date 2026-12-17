(function(){
"use strict";
const T = window.TRIP, PASS = window.PASSPORT;
const {TRAVELERS,WHOK,P,NEAR,HI,BG,OPTBG,WX,DAYWX,FLIGHTS,SEATS,DAYS,OPTROUTES,DEFOPT,HOTELS,OPERA,POLLS,EX,EXCAT,BUDGET,INFO} = T;
const ALLK = ["theo","arel","fortuna","salo"];
const CITYCOL = {vie:"var(--vie)", bud:"var(--bud)", reg:"var(--reg)"};
const CITYHEX = {vie:"#b9a7ff", bud:"#5fe0c2", reg:"#ffc46b"};

/* ---------- utilidades ---------- */
const $ = s=>document.querySelector(s);
const esc = s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ls = {get(k,d){try{const v=localStorage.getItem("vb27."+k);return v==null?d:JSON.parse(v)}catch(e){return d}}, set(k,v){try{localStorage.setItem("vb27."+k,JSON.stringify(v))}catch(e){} try{ window.NUBE&&NUBE.mirror(k,v); }catch(e){}}};
const fmtE = n=>Math.round(n).toLocaleString("es-MX")+" €";
const km = (a,b)=>{const r=Math.PI/180,dLa=(b[0]-a[0])*r,dLo=(b[1]-a[1])*r;const h=Math.sin(dLa/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dLo/2)**2;return 12742*Math.asin(Math.sqrt(h));};
const gmSearch = (lat,lon,q)=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q?q:lat+","+lon);
const gmDir = (pts,mode)=>{ const e=encodeURIComponent; if(pts.length<2) return gmSearch(pts[0][0],pts[0][1]); return "https://www.google.com/maps/dir/?api=1&travelmode="+mode+"&origin="+e(pts[0].join(","))+"&destination="+e(pts[pts.length-1].join(","))+(pts.length>2?"&waypoints="+e(pts.slice(1,-1).slice(0,9).map(p=>p.join(",")).join("|")):""); };
function toast(t){ const d=document.createElement("div"); d.className="toast"; d.textContent=t; document.body.appendChild(d); setTimeout(()=>d.remove(),2600); }
const FLAGS={at:["Austria",["#C8102E","#FFFFFF","#C8102E"]],hu:["Hungría",["#CE2939","#FFFFFF","#477050"]],sk:["Eslovaquia",["#FFFFFF","#0B4EA2","#EE1C25"]],nl:["Países Bajos",["#AE1C28","#FFFFFF","#21468B"]],mx:["México",["#006847","#FFFFFF","#CE1126"],1]};
function flag(c,w,h){ const F=FLAGS[c]; if(!F&&c!=="gb") return ""; let r, name=F?F[0]:"Reino Unido";
  if(c==="gb"){ r='<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.6"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6.6"/><path d="M15 0v20M0 10h30" stroke="#C8102E" stroke-width="4"/>'; }
  else { const [a,b,d]=F[1], v=F[2];
    r=v?'<rect width="10" height="20" fill="'+a+'"/><rect x="10" width="10" height="20" fill="'+b+'"/><rect x="20" width="10" height="20" fill="'+d+'"/>':'<rect width="30" height="6.67" fill="'+a+'"/><rect y="6.67" width="30" height="6.67" fill="'+b+'"/><rect y="13.33" width="30" height="6.67" fill="'+d+'"/>';
    if(c==="mx") r+='<ellipse cx="15" cy="10" rx="2.6" ry="2.9" fill="#8a5a2b"/><path d="M11.8 11.6q3.2 3 6.4 0" fill="none" stroke="#3f7d3a" stroke-width="1.1"/>';
    if(c==="sk") r+='<path d="M5 5h8v6.2c0 3-2 4.6-4 5.3c-2-.7-4-2.3-4-5.3z" fill="#EE1C25" stroke="#fff" stroke-width=".9"/><path d="M9 6.6v8M7.2 8.6h3.6M6.6 10.8h4.8" stroke="#fff" stroke-width="1"/><path d="M5.6 13.4q1.7-1.9 3.4-.4q1.7-1.5 3.4.4q-1.2 2.3-3.4 2.9q-2.2-.6-3.4-2.9z" fill="#0B4EA2"/>'; }
  const id="fg"+c+w;
  return '<svg class="flag" viewBox="0 0 30 20" width="'+w+'" height="'+h+'" role="img" aria-label="'+name+'"><defs><clipPath id="'+id+'"><rect width="30" height="20" rx="3.5"/></clipPath><linearGradient id="'+id+'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs><g clip-path="url(#'+id+')">'+r+'<rect width="30" height="20" fill="url(#'+id+'g)"/></g><rect x=".5" y=".5" width="29" height="19" rx="3.2" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1"/></svg>'; }
const PHOTO={theo:"img/av/theo.webp",fortuna:"img/av/fortuna.webp",salo:"img/av/salo.webp",arel:"img/av/arel.webp"};
const avBg=k=>PHOTO[k]?'background:'+TRAVELERS[k].color+' url('+PHOTO[k]+') center/cover;color:transparent':'background:'+TRAVELERS[k].color;
function avatar(k,size){ const t=TRAVELERS[k]; return '<span class="av" style="'+avBg(k)+';'+(size?'width:'+size+'px;height:'+size+'px':'')+'">'+t.name[0]+'</span>'; }

/* ---------- estado ---------- */
let me = ls.get("me",null), curDay = (()=>{const t=new Date();return (t.getFullYear()===2027&&t.getMonth()===3&&t.getDate()>=6&&t.getDate()<=19)?t.getDate():7;})();
let sel = null;
let votes = ls.get("votes",{});           // {traveler:{pollId:value}}  — local hasta conectar la base compartida
let got = ls.get("got",{});               // {placeId: timestamp}
let demo = ls.get("demo",false);
let walk = ls.get("walk",{});              // {fecha:{km:0}}
let pos = null, watchId = null, lastPt = null;

/* ---------- fondo ---------- */
let bgFront = $("#bgA"), bgBack = $("#bgB"), bgCur = "";
function setBg(name){ if(!name||name===bgCur) return; bgCur=name; bgBack.style.backgroundImage='url("img/'+name+'.webp")';
  bgBack.classList.add("on"); bgFront.classList.remove("on"); [bgFront,bgBack]=[bgBack,bgFront]; }

/* ---------- bienvenida y PIN ---------- */
function hashPin(p){ let h=2166136261; for(const c of ("vb27"+p)){ h^=c.charCodeAt(0); h=Math.imul(h,16777619);} return (h>>>0).toString(36); }
function welcome(){
  const w=$("#welcome"); w.hidden=false;
  w.innerHTML='<svg class="d2t" viewBox="0 0 360 90" aria-hidden="true"><defs><linearGradient id="riv" x1="0" x2="1"><stop offset="0" stop-color="#5b8def" stop-opacity=".1"/><stop offset=".45" stop-color="#7fb2ff"/><stop offset=".8" stop-color="#b9a7ff"/><stop offset="1" stop-color="#ff8fb3" stop-opacity="0"/></linearGradient><mask id="rivm"><rect width="250" height="90" fill="url(#rivfade)"/></mask><linearGradient id="rivfade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".15" stop-color="#fff"/><stop offset=".85" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><g mask="url(#rivm)"><g class="wave w1"><path d="M-360 60 q 22.5 -10 45 0 q 22.5 10 45 0 q 22.5 -10 45 0 q 22.5 10 45 0 q 22.5 -10 45 0 q 22.5 10 45 0 q 22.5 -10 45 0 q 22.5 10 45 0 q 22.5 -10 45 0 q 22.5 10 45 0 q 22.5 -10 45 0 q 22.5 10 45 0 q 22.5 -10 45 0 q 22.5 10 45 0 q 22.5 -10 45 0 q 22.5 10 45 0" stroke="url(#riv)" stroke-width="3" fill="none"/></g><g class="wave w2"><path d="M-360 70 q 22.5 -7 45 0 q 22.5 7 45 0 q 22.5 -7 45 0 q 22.5 7 45 0 q 22.5 -7 45 0 q 22.5 7 45 0 q 22.5 -7 45 0 q 22.5 7 45 0 q 22.5 -7 45 0 q 22.5 7 45 0 q 22.5 -7 45 0 q 22.5 7 45 0 q 22.5 -7 45 0 q 22.5 7 45 0 q 22.5 -7 45 0 q 22.5 7 45 0" stroke="url(#riv)" stroke-width="2" fill="none" opacity=".6"/></g><g class="wave w3"><path d="M-360 50 q 22.5 -6 45 0 q 22.5 6 45 0 q 22.5 -6 45 0 q 22.5 6 45 0 q 22.5 -6 45 0 q 22.5 6 45 0 q 22.5 -6 45 0 q 22.5 6 45 0 q 22.5 -6 45 0 q 22.5 6 45 0 q 22.5 -6 45 0 q 22.5 6 45 0 q 22.5 -6 45 0 q 22.5 6 45 0 q 22.5 -6 45 0 q 22.5 6 45 0" stroke="url(#riv)" stroke-width="1.5" fill="none" opacity=".4"/></g></g><circle class="drift" r="3" fill="#fff"/><g class="tul" style="--d:0.00s;transform-origin:248px 86px"><path d="M248 86 V42" stroke="#5fbf7a" stroke-width="2.4" stroke-linecap="round"/><path d="M248 80 q -9 -6 -10 -16 q 8 3 10 12" fill="#4caf6e"/><path class="cup" d="M248 42 c -7 0 -9 -6 -9 -13 l 4 4 l 5 -7 l 5 7 l 4 -4 c 0 7 -2 13 -9 13z" fill="#ff5d8f"/></g><g class="tul" style="--d:0.35s;transform-origin:272px 86px"><path d="M272 86 V34" stroke="#5fbf7a" stroke-width="2.4" stroke-linecap="round"/><path d="M272 80 q -9 -6 -10 -16 q 8 3 10 12" fill="#4caf6e"/><path class="cup" d="M272 34 c -7 0 -9 -6 -9 -13 l 4 4 l 5 -7 l 5 7 l 4 -4 c 0 7 -2 13 -9 13z" fill="#ffd27a"/></g><g class="tul" style="--d:0.70s;transform-origin:296px 86px"><path d="M296 86 V46" stroke="#5fbf7a" stroke-width="2.4" stroke-linecap="round"/><path d="M296 80 q -9 -6 -10 -16 q 8 3 10 12" fill="#4caf6e"/><path class="cup" d="M296 46 c -7 0 -9 -6 -9 -13 l 4 4 l 5 -7 l 5 7 l 4 -4 c 0 7 -2 13 -9 13z" fill="#ff7a59"/></g><g class="tul" style="--d:1.05s;transform-origin:320px 86px"><path d="M320 86 V36" stroke="#5fbf7a" stroke-width="2.4" stroke-linecap="round"/><path d="M320 80 q -9 -6 -10 -16 q 8 3 10 12" fill="#4caf6e"/><path class="cup" d="M320 36 c -7 0 -9 -6 -9 -13 l 4 4 l 5 -7 l 5 7 l 4 -4 c 0 7 -2 13 -9 13z" fill="#c58cff"/></g><g class="tul" style="--d:1.40s;transform-origin:344px 86px"><path d="M344 86 V44" stroke="#5fbf7a" stroke-width="2.4" stroke-linecap="round"/><path d="M344 80 q -9 -6 -10 -16 q 8 3 10 12" fill="#4caf6e"/><path class="cup" d="M344 44 c -7 0 -9 -6 -9 -13 l 4 4 l 5 -7 l 5 7 l 4 -4 c 0 7 -2 13 -9 13z" fill="#ff5d8f"/></g></svg><h1 class="d2th"><span class="dan">Del Danubio</span> <span class="tul-t">a los tulipanes.</span></h1><p>Viena, Budapest, la ruta entre las dos y Keukenhof para cerrar. Elige tu nombre para entrar.</p><div class="people">'+ALLK.map(k=>'<button type="button" data-k="'+k+'">'+avatar(k,40)+'<span><b>'+TRAVELERS[k].name+'</b><small>'+TRAVELERS[k].note+'</small></span></button>').join("")+'</div>';
  w.querySelectorAll("[data-k]").forEach(b=>b.addEventListener("click",()=>pinScreen(b.dataset.k)));
  if(!$("#musBtn")){ w.insertAdjacentHTML("afterbegin",'<button type="button" class="chip mus" id="musBtn" aria-pressed="false">♪ Minueto</button>'); $("#musBtn").addEventListener("click",e=>{ e.stopPropagation(); if(MINUET.on) MINUET.stop(); else MINUET.start(); e.currentTarget.setAttribute("aria-pressed",MINUET.on); }); }
  if(!w.dataset.mus){ w.dataset.mus=1; w.addEventListener("pointerdown",ev=>{ if(ev.target.closest("#musBtn")){ w.dataset.played=1; return; } if(!w.dataset.played){ w.dataset.played=1; MINUET.start(); const b=$("#musBtn"); if(b) b.setAttribute("aria-pressed","true"); } },{once:false}); }
}
function pinScreen(k){
  const w=$("#welcome"), saved=ls.get("pin."+k,null), creating=!saved; let buf="", first=null;
  const draw=(msg)=>{ w.innerHTML='<div class="pin-pad"><p style="margin:0 0 4px">'+avatar(k,34)+'</p><h1 style="font-size:34px">'+(creating?(first?'Confirma tu PIN':'Crea tu PIN'):'Hola, '+TRAVELERS[k].name)+'</h1><p>'+(msg||(creating?'Cuatro números. Lo usarás cada vez que entres.':'Escribe tu PIN de cuatro números.'))+'</p><div class="pin-dots">'+[0,1,2,3].map(i=>'<i class="'+(i<buf.length?'f':'')+'"></i>').join("")+'</div><div class="keys">'+[1,2,3,4,5,6,7,8,9,"←",0,"×"].map(n=>'<button type="button" data-n="'+n+'" aria-label="'+n+'">'+n+'</button>').join("")+'</div><p class="note">Vista previa: el PIN se guarda solo en este teléfono. En la versión final llega la liga a tu correo y el PIN protege tus reservaciones y boletos.</p></div>';
    w.querySelectorAll("[data-n]").forEach(b=>b.addEventListener("click",()=>press(b.dataset.n))); };
  const press=n=>{ if(n==="×"){ welcome(); return; } if(n==="←"){ buf=buf.slice(0,-1); draw(); return; } if(buf.length<4) buf+=n; draw();
    if(buf.length===4) setTimeout(()=>{ if(creating){ if(!first){ first=buf; buf=""; draw(); } else if(first===buf){ ls.set("pin."+k,hashPin(buf)); enter(k); } else { first=null; buf=""; draw("No coinciden. Vuelve a crearlo."); } }
      else if(hashPin(buf)===saved) enter(k); else { buf=""; draw("PIN incorrecto. Intenta otra vez."); } },180); };
  draw();
}
function enter(k){ try{ MINUET.stop(); }catch(e){} me=k; ls.set("me",k); $("#welcome").hidden=true; sel=null; header(); renderAll(); }
function header(){ if(!me) return; const t=TRAVELERS[me]; $("#meAv").textContent=t.name[0]; $("#meAv").setAttribute("style",avBg(me)); $("#meName").textContent=t.name; }
$("#meBtn").addEventListener("click",welcome);

/* ---------- ruteo ---------- */
const TABS=["plan","mapa","pasaporte","explorar","votar","viaje"];
function route(){
  let h=(location.hash||"").slice(1); if(!TABS.includes(h)) h="plan";
  TABS.forEach(t=>$("#s-"+t).hidden=t!==h);
  document.querySelectorAll("nav.bar a").forEach(a=>a.getAttribute("href")==="#"+h?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  ({plan:renderPlan,mapa:renderMapa,pasaporte:renderPass,explorar:renderEx,votar:renderVotes,viaje:renderViaje})[h]();
  window.scrollTo(0,0); const ap=document.querySelector(".app"); if(ap) ap.scrollTop=0;
}
window.addEventListener("hashchange",()=>{ route(); try{ window.NUBE&&NUBE.ev("pantalla",(location.hash||"#plan").slice(1)); }catch(e){} });
function renderAll(){ route(); }

/* ---------- votos (locales por ahora) ---------- */
function allVotes(){ return Object.entries(votes).map(([k,v])=>Object.assign({traveler:k},v)); }
function tally(p){ const c={}; p.options.forEach(([id])=>c[id]=0); allVotes().forEach(v=>{ const x=v[p.id]; if(p.type==="single"){ if(x) c[x]++; } else (x||[]).forEach(y=>c[y]=(c[y]||0)+1); }); return c; }
function leading(pid){ const p=POLLS.find(x=>x.id===pid); if(!p) return null; const c=tally(p); let b=null,n=0; p.options.forEach(([id,l])=>{ if(c[id]>n){n=c[id];b={id,label:l,n};} }); return b; }
function dayChoice(d){ if(!d.poll) return null; const l=leading(d.poll); return l?l.id:DEFOPT[d.poll]; }

/* ---------- filtros del plan ---------- */
function selSet(){ return sel || new Set(me?[me]:ALLK); }
function visible(s){ const S=selSet(); return (WHOK[s.who]||ALLK).some(k=>S.has(k)); }
function dayStops(d){ let st=d.stops.filter(visible); if(d.poll){ const ch=dayChoice(d); st=st.filter(s=>s.opt===ch); } return st; }
function dayCost(d){ let s=0, any=false; dayStops(d).forEach(x=>{ if(typeof x.c==="number"){ s+=x.c; any=true; } }); return any?s:null; }
function dayBg(d){ if(d.poll){ const ch=dayChoice(d); return OPTBG[ch]||BG[d.d]; } return BG[d.d]; }

/* ---------- datos en vivo ---------- */
const WXCODE = c=>c===0?"Despejado":c<=2?"Parcialmente nublado":c===3?"Nublado":c<=48?"Niebla":c<=57?"Llovizna":c<=67?"Lluvia":c<=77?"Nieve":c<=82?"Chubascos":c<=86?"Nieve":"Tormenta";
const wxCache = {};
async function liveWx(key){
  if(wxCache[key]) return wxCache[key]; const w=WX[key];
  try{ const r=await fetch("https://api.open-meteo.com/v1/forecast?latitude="+w.lat+"&longitude="+w.lon+"&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_max&timezone=auto&forecast_days=16");
    const j=await r.json(); wxCache[key]=j; return j; }catch(e){ return null; }
}
let fx=null;
async function liveFx(){ if(fx) return fx;
  try{ const r=await fetch("https://api.frankfurter.app/latest?from=EUR&to=MXN,HUF,USD"); if(!r.ok) throw 0; fx=(await r.json()).rates; }
  catch(e){ try{ const r=await fetch("https://open.er-api.com/v6/latest/EUR"); const j=await r.json(); fx=j&&j.rates?{MXN:j.rates.MXN,HUF:j.rates.HUF,USD:j.rates.USD}:null; }catch(e2){ fx=null; } }
  return fx; }
function tripDate(d){ return "2027-04-"+String(d).padStart(2,"0"); }
async function fillWx(el, d){
  const key=DAYWX[d.d], w=WX[key], j=await liveWx(key); if(!el.isConnected) return;
  let fore=""; if(j&&j.daily){ const i=j.daily.time.indexOf(tripDate(d.d)); if(i>=0) fore='<div class="sub">Pronóstico: '+Math.round(j.daily.temperature_2m_max[i])+'° / '+Math.round(j.daily.temperature_2m_min[i])+'° · '+WXCODE(j.daily.weather_code[i])+'</div>'; }
  const now = j&&j.current ? '<div class="sub" style="margin-top:6px"><span class="live">Ahora en '+w.name+': '+Math.round(j.current.temperature_2m)+'° · '+WXCODE(j.current.weather_code)+'</span></div>' : '';
  el.innerHTML='<div class="lab">Clima · '+w.name+'</div><div class="big">'+w.avg[0]+'°<span style="font-size:18px;color:var(--muted)"> / '+w.avg[1]+'°</span></div>'+(fore||'<div class="sub">Promedio de abril</div>')+now;
}
let fxCur=null, fxPicked=false, fxAmt=ls.get("fxamt",10);
async function fillFx(el){ let r=await liveFx(); if(!el.isConnected) return; const live=!!r;
  if(r) ls.set("fxlast",{r,t:Date.now()}); else { const c=ls.get("fxlast",null); r=c?c.r:{MXN:20.5,HUF:395,USD:1.08}; }
  const d=DAYS.find(x=>x.d===curDay); if(!fxPicked) fxCur=(d&&[11,12,13,14,15,16,17].includes(d.d))?"HUF":"EUR";
  const C={EUR:["€","Euros",1],HUF:["Ft","Forintos (florín)",r.HUF],USD:["US$","Dólares",r.USD],MXN:["$","Pesos",r.MXN]};
  const toMxn=(a,c)=>a/C[c][2]*r.MXN, fmt=(n,c)=>(c==="HUF"?Math.round(n).toLocaleString("es-MX"):n.toLocaleString("es-MX",{minimumFractionDigits:2,maximumFractionDigits:2}));
  el.innerHTML='<div class="lab">Convertidor a pesos</div><div class="fxrow"><input id="fxIn" type="text" inputmode="decimal" value="'+fxAmt+'" aria-label="Cantidad"><div class="seg fxseg">'+["EUR","HUF","USD"].map(c=>'<button type="button" class="chip" data-fx="'+c+'" aria-pressed="'+(c===fxCur)+'">'+C[c][0]+' '+C[c][1]+'</button>').join("")+'</div></div>'+
    '<div class="fxres"><span class="big" id="fxOut"></span><span class="sub">pesos mexicanos</span></div>'+
    '<div class="fxquick" id="fxQuick"></div>'+
    '<div class="sub" style="margin-top:6px">1 € = '+r.MXN.toFixed(2)+' MXN · 1 € = '+Math.round(r.HUF)+' Ft · 1 US$ = '+(r.MXN/r.USD).toFixed(2)+' MXN'+(live?' · <span class="live">Tipo de cambio de hoy</span>':' · último tipo de cambio guardado')+'</div>';
  const inp=el.querySelector("#fxIn"), out=el.querySelector("#fxOut"), qk=el.querySelector("#fxQuick");
  const calc=()=>{ const a=parseFloat(String(inp.value).replace(/\s/g,"").replace(",","."))||0; fxAmt=inp.value; ls.set("fxamt",inp.value);
    out.textContent="$ "+fmt(toMxn(a,fxCur),"MXN");
    const ex=fxCur==="HUF"?[1000,5000,10000,20000]:[5,10,20,50]; qk.innerHTML=ex.map(v=>'<button type="button" class="fxq" data-v="'+v+'"><b>'+C[fxCur][0]+' '+v.toLocaleString("es-MX")+'</b><span>$ '+fmt(toMxn(v,fxCur),"MXN")+'</span></button>').join("");
    qk.querySelectorAll(".fxq").forEach(b=>b.onclick=()=>{ inp.value=b.dataset.v; calc(); }); };
  inp.addEventListener("input",calc);
  el.querySelectorAll("[data-fx]").forEach(b=>b.addEventListener("click",()=>{ fxCur=b.dataset.fx; fxPicked=true; el.querySelectorAll("[data-fx]").forEach(x=>x.setAttribute("aria-pressed",x===b)); calc(); }));
  calc(); }
function countdown(){ const ms=new Date(T.START)-new Date(); if(ms>0){ const d=Math.ceil(ms/864e5); return '<div class="lab">Faltan</div><div class="big">'+d+'</div><div class="sub">días para despegar · KL 686</div>'; }
  const end=new Date("2027-04-19T23:59:00-06:00"); if(new Date()<end){ return '<div class="lab">Día del viaje</div><div class="big">'+(Math.floor(-ms/864e5)+1)+' / 14</div><div class="sub">¡Disfrútenlo!</div>'; }
  return '<div class="lab">Viaje</div><div class="mid">Terminado</div><div class="sub">Que regresen las fotos.</div>'; }

/* ---------- pasos (GPS mientras la app está abierta) ---------- */
const today = ()=>new Date().toISOString().slice(0,10);
function walkToday(){ return walk[today()]||{km:0,manual:0}; }
function stepsToday(){ const w=walkToday(); return w.manual?w.manual:Math.round(w.km*1312); }
function kcal(steps){ return Math.round(steps*0.042); }
const GOAL=12000;
function stepsTile(){ const s=stepsToday(), pct=Math.min(100,Math.round(s/GOAL*100));
  return '<div class="lab">Reto del día · '+GOAL.toLocaleString("es-MX")+' pasos</div><div class="big">'+s.toLocaleString("es-MX")+'</div><div class="sub">≈ '+kcal(s)+' kcal · '+(walkToday().km||0).toFixed(1)+' km con la app abierta</div><div class="prog"><i style="width:'+pct+'%"></i></div><div class="row"><button type="button" class="chip '+(watchId!=null?'':'pri')+'" data-act="gps">'+(watchId!=null?'<span class="live">Explorando</span>':'Iniciar exploración')+'</button><button type="button" class="chip" data-act="steps">Anotar pasos del celular</button></div>'; }
function startGps(){
  if(!("geolocation" in navigator)){ toast("Este teléfono no comparte ubicación"); return; }
  if(watchId!=null){ navigator.geolocation.clearWatch(watchId); watchId=null; toast("Exploración en pausa"); refreshLive(); return; }
  watchId=navigator.geolocation.watchPosition(p=>{
    pos=[p.coords.latitude,p.coords.longitude];
    if(p.coords.accuracy<=35){ if(lastPt){ const d=km(lastPt,pos); if(d>0.006&&d<0.4){ const w=walkToday(); w.km=(w.km||0)+d; walk[today()]=w; ls.set("walk",walk); } } lastPt=pos; }
    checkNearby(); refreshLive();
  },e=>{ toast(e.code===1?"Permite la ubicación para sumar pasos y sellos":"No se pudo leer la ubicación"); watchId=null; refreshLive(); },{enableHighAccuracy:true,maximumAge:5000,timeout:20000});
  toast("Exploración activa: suma pasos y busca sellos cerca");
  refreshLive();
}
function stepsSheet(){
  sheet('<h2>Tus pasos de hoy</h2><p>Abre Salud (iPhone) o Fit (Android), copia los pasos de hoy y escríbelos aquí. Así el reto cuenta todo el día, aunque la app haya estado cerrada.</p><input id="stIn" inputmode="numeric" pattern="[0-9]*" placeholder="Por ejemplo 14 250" style="width:100%;padding:14px;border-radius:14px;border:1px solid var(--line);background:rgba(255,255,255,.06);font-size:20px;margin:8px 0"><div class="row"><button type="button" class="chip pri" id="stOk">Guardar</button></div>');
  $("#stOk").addEventListener("click",()=>{ const n=parseInt(($("#stIn").value||"").replace(/\D/g,""),10); if(n>0){ const w=walkToday(); w.manual=n; walk[today()]=w; ls.set("walk",walk); closeSheet(); toast("Pasos guardados"); refreshLive(); } });
}
function refreshLive(){ document.querySelectorAll("[data-live=steps]").forEach(el=>{ el.innerHTML=stepsTile(); bindActs(el); }); if(!$("#s-pasaporte").hidden) renderPass(); if(map.big&&!$("#s-mapa").hidden) drawMe(map.big); }
function bindActs(root){ root.querySelectorAll("[data-act=gps]").forEach(b=>b.addEventListener("click",startGps)); root.querySelectorAll("[data-act=steps]").forEach(b=>b.addEventListener("click",stepsSheet)); }

/* ---------- pasaporte ---------- */
const PMAP = Object.fromEntries(PASS.map(x=>[x.id,x]));
const RAR = {1:"Común",2:"Raro",3:"Legendario"};
function placeLL(id){ return P[id]?[P[id][1],P[id][2]]:null; }
function distTo(id){ if(!pos) return null; const ll=placeLL(id); return ll?km(pos,ll)*1000:null; }
function inRange(id){ const d=distTo(id), s=PMAP[id]; return d!=null&&s&&d<=s.r; }
let nearAnnounced = {};
function checkNearby(){ PASS.forEach(s=>{ if(!got[s.id]&&inRange(s.id)&&!nearAnnounced[s.id]){ nearAnnounced[s.id]=1; toast("¡Hay un sello cerca: "+P[s.id][0]+"!"); if(navigator.vibrate) navigator.vibrate([60,40,60]); } }); }
function initials(id){ return P[id][0].replace(/^(La |El |Los |Las )/,"").split(/\s+/).filter(w=>w.length>2).slice(0,2).map(w=>w[0]).join("").toUpperCase(); }
function catchStamp(id){ got[id]=Date.now(); ls.set("got",got); try{ window.NUBE&&NUBE.ev("sello",id); }catch(e){} }
function renderPass(){
  setBg("hero");
  const n=Object.keys(got).filter(k=>PMAP[k]).length, tot=PASS.length, leg=PASS.filter(s=>s.rar===3&&got[s.id]).length;
  const groups={}; PASS.forEach(s=>{ (groups[s.city]=groups[s.city]||[]).push(s); });
  let h='<h2 class="sec">Pasaporte</h2><div class="grid">'+
    '<div class="tile w2"><div class="lab">Colección</div><div class="big">'+n+' <span style="font-size:18px;color:var(--muted)">de '+tot+' sellos</span></div><div class="prog"><i style="width:'+Math.round(n/tot*100)+'%"></i></div><div class="sub" style="margin-top:8px">'+leg+' legendarios · Llega a cada lugar, abre la cámara y atrapa su sello. Cada uno trae su historia.</div></div>'+
    '<div class="tile w2" data-live="steps">'+stepsTile()+'</div>'+
    '<div class="tile w2" id="brGal"></div>'+
    '<div class="tile w2"><label style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:14px;font-weight:600"><span>Modo demostración<small class="sub" style="display:block;font-weight:400">Permite atrapar sellos sin estar en el lugar, para probar antes del viaje</small></span><input type="checkbox" id="demo" '+(demo?"checked":"")+' style="width:22px;height:22px;accent-color:#ffd27a"></label></div></div>';
  Object.entries(groups).forEach(([city,list])=>{ h+='<div class="citytitle">'+esc(city)+'</div><div class="stamps">'+list.map(s=>{ const has=!!got[s.id], near=!has&&inRange(s.id);
    return '<button type="button" class="stamp r'+s.rar+(has?'':' lock')+(near?' near':'')+'" data-s="'+s.id+'"><span class="rar">'+RAR[s.rar].toUpperCase()+'</span><span class="disc">'+initials(s.id)+'</span><b>'+esc(has?P[s.id][0]:P[s.id][0])+'</b></button>'; }).join("")+'</div>'; });
  const el=$("#s-pasaporte"); el.innerHTML=h; bindActs(el); breelGallery($("#brGal"));
  $("#demo").addEventListener("change",e=>{ demo=e.target.checked; ls.set("demo",demo); });
  el.querySelectorAll("[data-s]").forEach(b=>b.addEventListener("click",()=>stampSheet(b.dataset.s)));
}
function stampSheet(id){
  const s=PMAP[id], has=!!got[id], d=distTo(id);
  const dist = d==null?'Activa la exploración para saber qué tan lejos estás.':(d<=s.r?'<b style="color:var(--ok)">Estás aquí.</b> Ya puedes atraparlo.':'Estás a '+(d>1000?(d/1000).toFixed(1)+' km':Math.round(d)+' m')+'. Acércate a menos de '+s.r+' m.');
  sheet('<div class="lab" style="color:var(--r'+s.rar+')">'+RAR[s.rar]+' · '+esc(s.city)+'</div><h2>'+esc(P[id][0])+'</h2>'+(has?'<p class="story">'+esc(s.story)+'</p><p class="sub">Atrapado el '+new Date(got[id]).toLocaleDateString("es-MX",{day:"numeric",month:"long"})+'</p>':'<p>La historia de este lugar se desbloquea cuando atrapes su sello.</p><p class="sub">'+dist+'</p>')+
    '<div class="row"><button type="button" class="chip pri" id="goAr">'+(has?'Verlo en realidad aumentada':'Abrir cámara y atraparlo')+'</button>'+(has?'<button type="button" class="chip" id="hear">Escuchar la historia</button><button type="button" class="chip" id="hearMz">Que Mozart me la cuente</button>':'')+'<a class="chip" target="_blank" rel="noopener" href="'+gmSearch(P[id][1],P[id][2],P[id][0])+'">Cómo llegar</a></div>');
  $("#goAr").addEventListener("click",()=>{ closeSheet(); openAr(id); });
  if(has) $("#hear").addEventListener("click",()=>speak(s.story));
  if(has) $("#hearMz").addEventListener("click",()=>{ closeSheet(); openMozart("Estoy en "+P[id][0]+" (clave "+id+"). Cuéntame su historia."); });
}
function speak(text){ try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text); u.lang="es-MX"; const v=speechSynthesis.getVoices().find(v=>/^es(-|_)(MX|US|419)/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^es/i.test(v.lang)); if(v) u.voice=v; u.rate=.98; speechSynthesis.speak(u); }catch(e){ toast("Este teléfono no puede leer en voz alta"); } }
let arStream=null;
async function openAr(id){
  const s=PMAP[id], has=!!got[id], can=has||demo||inRange(id);
  const layer=$("#layer"); layer.innerHTML='<div class="ar r'+s.rar+'"><video id="arv" playsinline muted autoplay></video><div class="fallback" id="arf" style="background-image:url(img/'+(BG[Object.keys(BG).find(k=>DAYS.find(d=>d.d==k&&d.stops.some(x=>x.p===id)))]||"hero")+'.webp)" hidden></div><div class="burst" id="burst"></div>'+
    '<div class="hud"><div class="tile"><div class="lab" style="color:var(--r'+s.rar+')">'+RAR[s.rar]+'</div><b>'+esc(P[id][0])+'</b></div><button type="button" class="chip" id="arX" aria-label="Cerrar">Cerrar</button></div>'+
    '<div class="floater" id="coin"><div class="halo"></div><div class="coin"><div><span>'+esc(P[id][0])+'</span><small>'+esc(s.city)+' · 2027</small></div></div></div>'+
    '<div class="bar"><div class="msg" id="arMsg">'+(has?'Ya es tuyo. Toca para escuchar su historia.':can?'Toca el sello para atraparlo.':'Todavía estás lejos. Acércate para atraparlo.')+'</div>'+(has?'<button type="button" class="chip pri" id="arHear">Escuchar la historia</button>':can?'<button type="button" class="chip pri" id="arCatch">Atrapar sello</button>':'')+'</div></div>';
  try{ arStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false}); $("#arv").srcObject=arStream; }
  catch(e){ $("#arv").hidden=true; $("#arf").hidden=false; }
  const doCatch=()=>{ if(got[id]) { speak(s.story); return; } catchStamp(id); burst(); $("#arMsg").textContent="¡Atrapado! "+P[id][0]+" ya está en tu pasaporte."; const b=$("#arCatch"); if(b){ b.textContent="Escuchar la historia"; b.id="arHear"; b.onclick=()=>speak(s.story); } if(navigator.vibrate) navigator.vibrate([80,60,160]); setTimeout(()=>speak(s.story),900); const bb=$("#arMsg"); if(bb&&!$("#arMz")) bb.insertAdjacentHTML("afterend",'<button type="button" class="chip" id="arMz">Que Mozart me la cuente</button>'); const mzb=$("#arMz"); if(mzb) mzb.onclick=()=>{ try{ speechSynthesis.cancel(); }catch(e){} closeAr(); openMozart("Acabo de llegar a "+P[id][0]+" (clave "+id+") y atrapé su sello. Cuéntame su historia."); }; };
  $("#arX").addEventListener("click",closeAr);
  if($("#arCatch")) $("#arCatch").addEventListener("click",doCatch);
  if($("#arHear")) $("#arHear").addEventListener("click",()=>speak(s.story));
  $("#coin").addEventListener("click",()=>{ if(got[id]) speak(s.story); else if(can) doCatch(); else toast("Acércate más al lugar"); });
}
function burst(){ const b=$("#burst"); if(!b) return; b.innerHTML=Array.from({length:28},(_,i)=>{ const a=i/28*Math.PI*2, r=120+Math.random()*120; return '<i style="--dx:'+Math.cos(a)*r+'px;--dy:'+Math.sin(a)*r+'px;background:'+["#ffd27a","#5fe0c2","#b9a7ff","#fff"][i%4]+'"></i>'; }).join(""); }
function closeAr(){ try{ speechSynthesis.cancel(); }catch(e){} if(arStream){ arStream.getTracks().forEach(t=>t.stop()); arStream=null; } $("#layer").innerHTML=""; if(!$("#s-pasaporte").hidden) renderPass(); if(!$("#s-plan").hidden) renderPlan(); }

/* ---------- hoja inferior ---------- */
function sheet(html){ $("#layer").innerHTML='<div class="sheet-bg" id="sbg"><div class="sheet" role="dialog" aria-modal="true"><button type="button" class="x" id="sx" aria-label="Cerrar">×</button>'+html+'</div></div>';
  $("#sx").addEventListener("click",closeSheet); $("#sbg").addEventListener("click",e=>{ if(e.target.id==="sbg") closeSheet(); }); }
function closeSheet(){ try{ trStop(); }catch(e){} $("#layer").innerHTML=""; }
document.addEventListener("keydown",e=>{ if(e.key==="Escape"){ if(document.querySelector(".ar")) closeAr(); else closeSheet(); } });

/* ---------- mapas (Leaflet + calles reales) ---------- */
const map = {};
const TILE = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
function makeMap(el, opts){ if(!window.L) { el.innerHTML='<div class="sub" style="padding:14px">El mapa necesita conexión a internet.</div>'; return null; }
  const m=L.map(el,Object.assign({zoomControl:false,attributionControl:true},opts||{})); L.tileLayer(TILE,{attribution:ATTR,maxZoom:19}).addTo(m); return m; }
function pinIcon(n,col,lock){ return L.divIcon({className:"",html:'<div class="pin'+(lock?' lock':'')+'" style="background:'+col+'">'+n+'</div>',iconSize:[28,28],iconAnchor:[14,14]}); }
let meMarker={};
function drawMe(m){ if(!m||!pos) return; const k=m._leaflet_id; if(meMarker[k]) meMarker[k].setLatLng(pos); else meMarker[k]=L.marker(pos,{icon:L.divIcon({className:"",html:'<div class="me-dot"></div>',iconSize:[16,16],iconAnchor:[8,8]}),zIndexOffset:1000}).addTo(m); }
function dayPts(d){ const st=dayStops(d).filter(s=>s.p); const seq=[]; st.forEach(s=>{ if(seq[seq.length-1]!==s.p) seq.push(s.p); }); if(d.route&&!d.poll) return d.route; if(d.poll){ const r=OPTROUTES[dayChoice(d)]; if(r) return r; } return seq; }


/* ---------- widget de clima: los lugares de ese día ---------- */
const WXDAY={6:["mex"],7:["ams","vie"],8:["vie"],9:["vie"],10:["vie"],11:["vie","sop","gyr","bud"],12:["bud"],13:["bud"],17:["bud","bal","bts"],18:["bts","vie","ams"],19:["ams"]};
function wxPlaces(d){ if(d.poll){ const c=dayChoice(d); return WX[c]?["bud",c]:["bud"]; } return WXDAY[d.d]||[DAYWX[d.d]]; }
function wxIcon(c,size){ const z=size||26, k=c===0?"sun":c<=2?"part":c===3||c<=48?"cloud":c<=67||(c>=80&&c<=82)?"rain":c<=77||(c>=85&&c<=86)?"snow":"storm";
  const sun='<circle cx="12" cy="12" r="4.2" fill="#ffd27a"/><g stroke="#ffd27a" stroke-width="1.8" stroke-linecap="round"><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></g>';
  const cl='<path d="M7.5 18.5h9a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.4 1.6A3.3 3.3 0 0 0 7.5 18.5z" fill="#dfe6f5"/>';
  const g={sun, part:'<g transform="translate(-3 -3) scale(.8)">'+sun+'</g><g transform="translate(2 2) scale(.85)">'+cl+'</g>', cloud:cl,
    rain:cl+'<g stroke="#7fb2ff" stroke-width="1.8" stroke-linecap="round"><path d="M9 20.5l-1 2M13 20.5l-1 2M17 20.5l-1 2"/></g>',
    snow:cl+'<g fill="#fff"><circle cx="9" cy="21.5" r="1"/><circle cx="13" cy="22" r="1"/><circle cx="17" cy="21.5" r="1"/></g>',
    storm:cl+'<path d="M12.5 18l-2 3.5h2.4l-1.4 3" stroke="#ffd27a" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'}[k];
  return '<svg width="'+z+'" height="'+z+'" viewBox="0 0 24 25" aria-hidden="true">'+g+'</svg>'; }
function wxWidget(d){ const pl=wxPlaces(d);
  return '<details class="tile w2 wxw fold" id="wxWidget"><summary><span class="lab">Clima</span><span class="fsum">'+esc(pl.map(k=>WX[k].name).join(" · "))+'</span></summary><div id="wxBody" class="wxplaces">'+pl.map(k=>'<div class="wxp" data-wxk="'+k+'"><div class="sub">'+esc(WX[k].name)+'…</div></div>').join("")+'</div><p class="sub" style="margin:8px 0 0" id="wxNote"></p></details>'; }
async function fillWxWidget(d){ const box=$("#wxBody"); if(!box) return; const date=tripDate(d.d); let any=false;
  await Promise.all(wxPlaces(d).map(async k=>{ const w=WX[k], j=await liveWx(k), el=box.querySelector('[data-wxk="'+k+'"]'); if(!el||!el.isConnected) return;
    const i=j&&j.daily?j.daily.time.indexOf(date):-1, D=j&&j.daily;
    if(i>=0){ any=true; const c=D.weather_code[i], pr=D.precipitation_probability_max?D.precipitation_probability_max[i]:null;
      el.innerHTML=wxIcon(c,44)+'<div class="wxpn"><b>'+esc(w.name)+'</b><span>'+WXCODE(c)+(pr!=null?' · lluvia '+pr+'%':'')+'</span></div><div class="wxpt"><b>'+Math.round(D.temperature_2m_max[i])+'°</b><em>'+Math.round(D.temperature_2m_min[i])+'°</em></div>'; }
    else { el.innerHTML='<div class="wxpi">'+(j&&j.current?wxIcon(j.current.weather_code,44):wxIcon(2,44))+'</div><div class="wxpn"><b>'+esc(w.name)+'</b><span>Abril típico'+(j&&j.current?' · <span class="live">hoy '+Math.round(j.current.temperature_2m)+'°</span>':'')+'</span></div><div class="wxpt"><b>'+w.avg[0]+'°</b><em>'+w.avg[1]+'°</em></div>'; } }));
  const fs=document.querySelector('#wxWidget .fsum'), first=box.querySelector('.wxpt b'); if(fs&&first) fs.textContent=wxPlaces(d).map(k=>WX[k].name).join(' · ')+' · '+first.textContent;
  const n=$("#wxNote"); if(n&&n.isConnected) n.textContent=any?'Pronóstico de Open-Meteo para ese día.':'El pronóstico de ese día aparece 16 días antes; mientras, el clima típico de abril.'; }
function bindWxWidget(root,d){ fillWxWidget(d); }

/* ---------- PLAN ---------- */
function renderPlan(){
  const d=DAYS.find(x=>x.d===curDay); setBg(dayBg(d));
  const S=selSet(), stops=dayStops(d), dc=dayCost(d), cityHex=CITYHEX[d.city];
  let h='<div class="days" role="group" aria-label="Días">'+DAYS.map(x=>'<button type="button" class="dp" data-d="'+x.d+'" aria-pressed="'+(x.d===curDay)+'"><span>'+x.w+'</span><b>'+x.d+'</b><div class="fl">'+(x.flags||[]).map(c=>flag(c,21,14)).join("")+'</div></button>').join("")+'</div>';
  h+='<div class="grid">';
  h+='<div class="tile w2 hero"><div class="meta">'+(d.flags||[]).map(c=>flag(c,33,22)).join("")+'<span class="ctag" style="background:'+cityHex+'">'+esc(d.cityName)+'</span><span>'+d.w+' '+d.d+' de abril</span></div><h1>'+esc(d.title)+'</h1></div>';
  h+=wxWidget(d);
  h+='<div class="tile w2">'+countdown()+'</div>';
  h+=breelTile(d);
  if(d.poll){ const l=leading(d.poll), ch=dayChoice(d), lab=(POLLS.find(p=>p.id===d.poll).options.find(o=>o[0]===ch)||[])[1];
    h+='<div class="tile w2"><div class="lab">Excursión a elegir</div><div class="mid">'+(l?'Va ganando: '+esc(l.label):'Propuesta: '+esc(lab))+'</div><div class="sub">'+(l?l.n+' voto'+(l.n>1?'s':''):'Todavía nadie vota')+'</div><div class="row"><a class="chip pri" href="#votar">Votar</a></div></div>'; }
  { const np=dayPts(d).filter(id=>P[id]).length; h+='<details class="tile w2 fold" id="mapFold"><summary><span class="lab">Mapa del día</span><span class="fsum">'+np+' parada'+(np===1?'':'s')+(dc!=null?' · ≈ '+fmtE(dc)+' por persona':'')+'</span></summary><div class="mini" id="miniMap"></div><div class="row" id="dayLinks"></div></details>'; }
  h+='<div class="tile w2"><div class="who" role="group" aria-label="Ver el plan de"><span class="lab" style="margin-right:4px">Plan de</span>'+ALLK.map(k=>'<button type="button" class="wb" data-k="'+k+'" aria-pressed="'+S.has(k)+'" style="'+avBg(k)+'" aria-label="'+TRAVELERS[k].name+'" title="'+TRAVELERS[k].name+'">'+TRAVELERS[k].name[0]+'</button>').join("")+'<button type="button" class="wb all" data-k="*" aria-pressed="'+(S.size===4)+'">Todos</button></div></div>';
  h+=stops.length?stops.map(s=>stopTile(s,d)).join(""):'<div class="tile w2"><div class="sub">Nada para esta selección este día.</div></div>';
  h+='<div class="tile w2" data-live="steps">'+stepsTile()+'</div>';
  h+='<div class="tile w2" id="fxTile"><div class="lab">Convertidor a pesos</div><div class="sub">Cargando…</div></div>';
  h+='<div class="tile"><div class="lab">En vivo</div><div class="row" style="flex-direction:column;align-items:stretch">'+liveLinks(d)+'</div></div>';
  h+='</div>';
  const el=$("#s-plan"); el.innerHTML=h; brBind(el); bindWxWidget(el,d);
  el.querySelectorAll(".dp").forEach(b=>b.addEventListener("click",()=>{ curDay=+b.dataset.d; renderPlan(); }));
  el.querySelectorAll(".wb").forEach(b=>b.addEventListener("click",()=>{ const k=b.dataset.k; let S2=new Set(selSet()); if(k==="*") S2=S2.size===4&&me?new Set([me]):new Set(ALLK); else if(S2.has(k)){ if(S2.size>1) S2.delete(k); } else S2.add(k); sel=S2; renderPlan(); }));
  el.querySelectorAll("[data-stamp]").forEach(b=>b.addEventListener("click",e=>{ e.preventDefault(); stampSheet(b.dataset.stamp); }));
  bindActs(el);
  const pill=el.querySelector('.dp[aria-pressed="true"]'); if(pill) pill.scrollIntoView({block:"nearest",inline:"center"});
  fillFx($("#fxTile"));
  const mf=$("#mapFold"); mf.addEventListener("toggle",()=>{ if(mf.open&&!map.mini) dayMap(d); });
  if(map.mini){ map.mini.remove(); map.mini=null; }
}
function dayMap(d){
  const ids=dayPts(d), pts=ids.map(placeLL).filter(Boolean);
  const links=$("#dayLinks"); if(pts.length){ const mode=d.city==="reg"?"driving":"walking"; links.innerHTML='<a class="chip pri" target="_blank" rel="noopener" href="'+gmDir(pts,mode)+'">'+(mode==="driving"?"Ruta con tráfico en vivo":"Ruta a pie en Google Maps")+'</a>'; } else links.innerHTML='<span class="sub">Día de vuelo: consulta el estado en la pestaña Viaje.</span>';
  if(map.mini){ map.mini.remove(); map.mini=null; }
  const mm=$("#miniMap"); if(!pts.length){ mm.style.display="none"; return; }
  const m=makeMap(mm,{dragging:!L.Browser.mobile,scrollWheelZoom:false}); if(!m) return; map.mini=m;
  ids.forEach((id,i)=>{ if(!P[id]) return; L.marker(placeLL(id),{icon:pinIcon(i+1,CITYHEX[d.city])}).addTo(m).bindPopup('<b>'+esc(P[id][0])+'</b>'); });
  if(pts.length>1) L.polyline(pts,{color:CITYHEX[d.city],weight:4,opacity:.9,dashArray:d.city==="reg"?null:"2 8",lineCap:"round"}).addTo(m);
  m.fitBounds(L.latLngBounds(pts).pad(.25),{maxZoom:15}); drawMe(m);
}
function stopTile(s,d){
  const stamp=s.p&&PMAP[s.p], has=stamp&&got[s.p];
  const meta = s.fl ? (me&&SEATS[me]&&SEATS[me][s.fl]?'Tu asiento '+SEATS[me][s.fl]:FLIGHTS[s.fl].rows[1][1]) : (s.cl||(s.f&&s.f[0]?s.f[0][1]:s.desc||''));
  let b='';
  if(s.who!=="all") b+='<p><span class="who-tag">'+(s.who==="tour"?"Theo y For":"Salo y Areli")+'</span></p>';
  if(s.p&&HI[s.p]) b+='<ul class="hl">'+HI[s.p].map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>';
  if(s.desc) b+='<p>'+esc(s.desc)+'</p>';
  if(s.fl){ const F=FLIGHTS[s.fl]; b+='<div class="facts">'+F.rows.map(([k,v])=>'<b>'+k+'</b><span>'+esc(v)+'</span>').join("")+'</div><table class="tbl">'+ALLK.map(k=>'<tr class="'+(k===me?'me':'')+'"><td>'+TRAVELERS[k].name+'</td><td>'+(SEATS[k][s.fl]||'Por confirmar')+'</td></tr>').join("")+'</table><div class="row"><a class="chip" target="_blank" rel="noopener" href="https://www.flightradar24.com/data/flights/kl'+s.fl.replace(/\D/g,"")+'"><span class="live">Flightradar24</span></a><a class="chip" target="_blank" rel="noopener" href="https://www.klm.com/information/flight-status">Estado en KLM</a></div>'; }
  if(s.tix) b+='<p class="sub">Los códigos QR de las entradas aparecen aquí cuando entres con tu PIN en la versión final.</p>';
  if(s.cl) b+='<span class="price">'+esc(s.cl)+'</span>';
  if(s.f) b+='<div class="facts">'+s.f.map(([k,v])=>'<b>'+esc(k)+'</b><span>'+esc(v)+'</span>').join("")+'</div>';
  if(s.p&&NEAR[s.p]) b+='<div class="facts"><b>Transporte</b><span>'+esc(NEAR[s.p])+'</span></div>';
  b+='<div class="row">'+(s.p?'<a class="chip" target="_blank" rel="noopener" href="'+gmSearch(P[s.p][1],P[s.p][2],P[s.p][0])+'">Cómo llegar</a>':'')+(s.link?'<a class="chip pri" target="_blank" rel="noopener" href="'+esc(s.link[0])+'">'+esc(s.link[1])+'</a>':'')+(stamp?'<button type="button" class="chip" data-stamp="'+s.p+'">'+(has?'Sello atrapado':'Sello por atrapar')+'</button>':'')+'</div>';
  return '<details class="tile w2 stop"><summary><span class="tm">'+esc(s.t)+(s.pend?'<br><span class="pend" style="font-size:11px">por confirmar</span>':'')+'</span><span class="nm"><b>'+esc(s.name)+'</b><small>'+esc(meta)+'</small></span>'+(stamp?'<span class="seal'+(has?' got':'')+'" title="'+(has?'Sello atrapado':'Sello por atrapar')+'">'+(has?'★':'')+'</span>':'')+'</summary><div class="body">'+b+'</div></details>';
}
function liveLinks(d){ const L2=[];
  if(d.city==="vie"||d.d<=10&&d.d>=7) L2.push(["https://www.wienerlinien.at/","Metro de Viena"]);
  if(d.city==="bud"||(d.d>=12&&d.d<=16)) L2.push(["https://futar.bkk.hu/","Transporte Budapest"]);
  if(d.city==="reg") L2.push(["https://www.google.com/maps/@47.8,18.0,7z/data=!5m1!1e1","Tráfico en carretera"]);
  if(d.stops.some(s=>s.fl)) L2.push(["https://www.flightradar24.com/","Vuelos en vivo"]);
  if(!L2.length) L2.push(["https://www.google.com/maps","Google Maps"]);
  return L2.map(([u,t])=>'<a class="chip" target="_blank" rel="noopener" href="'+u+'"><span class="live">'+t+'</span></a>').join(""); }

/* ---------- MAPA ---------- */
let mapZone="vie", mapDay=null;
function renderMapa(){
  setBg(mapZone==="vie"?"d09":mapZone==="bud"?"d13":"d11");
  const daysHere=DAYS.filter(d=>dayStops(d).some(s=>s.p&&P[s.p][3]===mapZone)||(mapZone==="reg"&&d.route));
  const el=$("#s-mapa");
  el.innerHTML='<h2 class="sec">Mapa</h2><div class="seg">'+[["vie","Viena"],["bud","Budapest"],["reg","Ruta en coche"]].map(([k,l])=>'<button type="button" class="chip" data-z="'+k+'" aria-pressed="'+(mapZone===k)+'"><span class="dot" style="background:'+CITYHEX[k]+'"></span>'+l+'</button>').join("")+'</div>'+
   '<div class="seg"><button type="button" class="chip" data-md="" aria-pressed="'+(mapDay===null)+'">Todos los días</button>'+daysHere.map(d=>'<button type="button" class="chip" data-md="'+d.d+'" aria-pressed="'+(mapDay===d.d)+'">'+d.w+' '+d.d+'</button>').join("")+'</div>'+
   '<div class="bigmap" id="bigMap"></div><div class="grid" style="margin-top:10px"><div class="tile w2" id="mapList"></div><div class="tile w2" data-live="steps">'+stepsTile()+'</div></div>';
  el.querySelectorAll("[data-z]").forEach(b=>b.addEventListener("click",()=>{ mapZone=b.dataset.z; mapDay=null; renderMapa(); }));
  el.querySelectorAll("[data-md]").forEach(b=>b.addEventListener("click",()=>{ mapDay=b.dataset.md?+b.dataset.md:null; renderMapa(); }));
  bindActs(el);
  if(map.big){ map.big.remove(); map.big=null; meMarker={}; }
  const m=makeMap($("#bigMap")); if(!m) return; map.big=m; L.control.zoom({position:"topright"}).addTo(m);
  const ids=[]; const list=[];
  const days = mapDay!=null?DAYS.filter(d=>d.d===mapDay):DAYS;
  days.forEach(d=>{ const seq=dayPts(d).filter(id=>P[id]&&P[id][3]===mapZone||mapZone==="reg"&&P[id]); if(mapZone==="reg"&&!(d.route||d.poll)) return;
    if(seq.length>1) L.polyline(seq.map(placeLL),{color:CITYHEX[mapZone],weight:4,opacity:mapDay!=null?.95:.55,dashArray:mapZone==="reg"?null:"2 8",lineCap:"round"}).addTo(m);
    seq.forEach(id=>{ if(!ids.includes(id)){ ids.push(id); list.push([id,d]); } }); });
  if(mapZone==="bud"&&mapDay==null) HOTELS.forEach(hh=>L.marker([hh.lat,hh.lon],{icon:L.divIcon({className:"",html:'<div class="pin" style="background:#fff">H</div>',iconSize:[28,28],iconAnchor:[14,14]})}).addTo(m).bindPopup('<b>'+esc(hh.name)+'</b><br>'+esc(hh.area)+'<br><a target="_blank" rel="noopener" href="'+gmSearch(hh.lat,hh.lon,hh.name)+'">Google Maps</a>'));
  ids.forEach((id,i)=>{ const has=got[id]; L.marker(placeLL(id),{icon:pinIcon(mapDay!=null?i+1:(has?"★":""),CITYHEX[mapZone],PMAP[id]&&!has&&mapDay==null)}).addTo(m)
    .bindPopup('<b>'+esc(P[id][0])+'</b>'+(PMAP[id]?'<br>'+(has?'Sello atrapado':'Sello por atrapar'):'')+'<br><a target="_blank" rel="noopener" href="'+gmSearch(P[id][1],P[id][2],P[id][0])+'">Abrir en Google Maps</a>'); });
  const pts=ids.map(placeLL); if(pts.length) m.fitBounds(L.latLngBounds(pts).pad(.15),{maxZoom:15}); else m.setView(mapZone==="vie"?[48.2082,16.3738]:mapZone==="bud"?[47.4979,19.0402]:[47.6,18],12);
  drawMe(m);
  $("#mapList").innerHTML='<div class="lab">'+(mapDay!=null?'Paradas en orden':'Lugares del plan')+'</div>'+(ids.length?'<table class="tbl">'+list.map(([id,d],i)=>'<tr><td>'+(mapDay!=null?(i+1)+'. ':'')+esc(P[id][0])+'<small>'+d.w+' '+d.d+'</small></td><td><a class="chip" target="_blank" rel="noopener" href="'+gmSearch(P[id][1],P[id][2],P[id][0])+'">Ir</a></td></tr>').join("")+'</table>':'<div class="sub">Sin paradas para esta selección.</div>')+(pts.length>1?'<div class="row"><a class="chip pri" target="_blank" rel="noopener" href="'+gmDir(pts,mapZone==="reg"?"driving":"walking")+'">Abrir la ruta en Google Maps</a></div>':'');
}

/* ---------- EXPLORAR ---------- */
let exCity="vie", exFilter="all", exRoute=null;
const EXDAY={6:"vie",7:"vie",8:"vie",9:"vie",10:"vie",11:"camino",12:"bud",13:"bud",17:"tihany",18:"bratislava",19:"holanda"};
function exZone(d){ if(d.poll){ const c=dayChoice(d); return EX[c]?c:"bud"; } return EXDAY[d.d]||"vie"; }
function exAll(c){ const E=EX[c]; const a=E.items.map(([n,name,cat,la,lo,why,near,web])=>({n:String(n),name,cat,la,lo,why,near,web}));
  let r=0; E.food.forEach(([type,list])=>list.forEach(([name,addr,la,lo,note,k])=>{ r++; a.push({n:"R"+r,name,cat:"food",type,addr,la,lo,why:note,k}); })); return a; }
function renderEx(){
  const d=DAYS.find(x=>x.d===curDay), z=exZone(d); if(z!==exCity){ exCity=z; exRoute=null; exFilter="all"; }
  const E=EX[exCity]; setBg(E.bg||dayBg(d));
  const all=exAll(exCity), rt=E.routes.find(r=>r.id===exRoute);
  const shown=all.filter(o=>exFilter==="all"||o.cat===exFilter), cats=Object.keys(EXCAT).filter(k=>all.some(o=>o.cat===k));
  let h='<div class="days" role="group" aria-label="Días">'+DAYS.map(x=>'<button type="button" class="dp" data-d="'+x.d+'" aria-pressed="'+(x.d===curDay)+'"><span>'+x.w+'</span><b>'+x.d+'</b><div class="fl">'+(x.flags||[]).map(c=>flag(c,21,14)).join("")+'</div></button>').join("")+'</div>';
  h+='<h2 class="sec">Explorar · '+esc(E.name)+'</h2><p class="sub" style="margin:-6px 0 12px">'+d.w+' '+d.d+' de abril · '+esc(d.title)+(d.poll?' · según la excursión que va ganando':'')+'</p>';
  h+='<div class="grid"><div class="tile w2"><div class="lab">Cómo moverse</div><p style="margin:6px 0">'+esc(E.transit.rec)+'</p><table class="tbl">'+E.transit.rows.map(([k,v])=>'<tr><td>'+k+'</td><td>'+v+'</td></tr>').join("")+'</table>'+((E.transit.buy||E.transit.live)?'<div class="row">'+(E.transit.buy?'<a class="chip pri" target="_blank" rel="noopener" href="'+E.transit.buy[0]+'">'+E.transit.buy[1]+'</a>':'')+(E.transit.live?'<a class="chip" target="_blank" rel="noopener" href="'+E.transit.live[0]+'"><span class="live">'+E.transit.live[1]+'</span></a>':'')+'</div>':'')+'</div>';
  if(E.guru){ const G=E.guru;
  h+='<div class="tile w2"><div class="lab">Free tours a pie · GuruWalk</div><p style="margin:6px 0">Reservas gratis y al final le das al guía lo que te parezca justo. '+G[2]+'.</p><div class="row"><a class="chip pri" target="_blank" rel="noopener" href="'+G[1]+'">Ver tour en español</a><a class="chip" target="_blank" rel="noopener" href="'+G[0]+'">Todos los tours en '+E.name+'</a></div></div>'; }
  h+='<div class="tile w2"><div class="lab">'+(E.routes.length?'Rutas a pie':'Mapa')+'</div><div class="seg" style="margin:8px -15px 0;padding:0 15px'+(E.routes.length?'':';display:none')+'"><button type="button" class="chip" data-r="" aria-pressed="'+(!rt)+'">Todos los lugares</button>'+E.routes.map(r=>'<button type="button" class="chip" data-r="'+r.id+'" aria-pressed="'+(exRoute===r.id)+'">'+esc(r.name)+'</button>').join("")+'</div><div class="mini" id="exMap" style="height:240px"></div><div id="exRouteInfo"></div></div>';
  h+='<div class="tile w2"><div class="seg" style="margin:0 -15px;padding:0 15px"><button type="button" class="chip" data-f="all" aria-pressed="'+(exFilter==="all")+'">Todo</button>'+cats.map(k=>[k,EXCAT[k]]).map(([k,[l,c]])=>'<button type="button" class="chip" data-f="'+k+'" aria-pressed="'+(exFilter===k)+'"><span class="dot" style="background:'+c+'"></span>'+l+'</button>').join("")+'</div></div>';
  h+=shown.map(o=>'<div class="tile w2"><div class="ex"><span class="n" style="background:'+EXCAT[o.cat][1]+'">'+o.n+'</span><div style="min-width:0"><h3>'+esc(o.name)+'</h3><span class="sub">'+(o.cat==="food"?esc(o.type)+' · '+esc(o.addr):esc(EXCAT[o.cat][0]))+(o.k?' · '+esc(o.k):'')+'</span><p>'+esc(o.why)+'</p>'+(o.near?'<div class="facts"><b>Transporte</b><span>'+esc(o.near)+'</span></div>':'')+'<div class="row"><a class="chip" target="_blank" rel="noopener" href="'+gmSearch(o.la,o.lo,o.name+(o.addr?', '+o.addr:'')+', '+E.name)+'">Google Maps</a>'+(o.web?'<a class="chip pri" target="_blank" rel="noopener" href="'+o.web+'">Sitio oficial</a>':'')+'</div></div></div></div>').join("");
  h+='</div>';
  const el=$("#s-explorar"); el.innerHTML=h;
  el.querySelectorAll(".dp").forEach(b=>b.addEventListener("click",()=>{ curDay=+b.dataset.d; renderEx(); }));
  el.querySelectorAll("[data-r]").forEach(b=>b.addEventListener("click",()=>{ exRoute=b.dataset.r||null; renderEx(); }));
  el.querySelectorAll("[data-f]").forEach(b=>b.addEventListener("click",()=>{ exFilter=b.dataset.f; renderEx(); }));
  if(map.ex){ map.ex.remove(); map.ex=null; }
  const m=makeMap($("#exMap"),{scrollWheelZoom:false}); if(!m) return; map.ex=m;
  if(rt){ const seq=[{name:rt.start[0],la:rt.start[1],lo:rt.start[2],n:"★",cat:"start"}].concat(rt.stops.map(s=>all.find(o=>o.n===String(s))).filter(Boolean)); const pts=seq.map(o=>[o.la,o.lo]);
    L.polyline(pts,{color:"#ffd27a",weight:4,dashArray:"2 8",lineCap:"round"}).addTo(m);
    seq.forEach(o=>L.marker([o.la,o.lo],{icon:pinIcon(o.n,o.cat==="start"?"#fff":EXCAT[o.cat][1])}).addTo(m).bindPopup('<b>'+esc(o.name)+'</b>'));
    m.fitBounds(L.latLngBounds(pts).pad(.2)); let tot=0; for(let i=1;i<pts.length;i++) tot+=km(pts[i-1],pts[i])*1.3;
    $("#exRouteInfo").innerHTML='<p style="margin:8px 0 0"><b>'+esc(rt.name)+'</b> · '+tot.toFixed(1)+' km · unos '+Math.round(tot/4.8*60)+' min caminando, sin contar visitas (≈ '+Math.round(tot*1312).toLocaleString("es-MX")+' pasos)</p><p class="sub">'+esc(rt.tip)+'</p><div class="row"><a class="chip pri" target="_blank" rel="noopener" href="'+gmDir(pts,"walking")+'">Abrir la ruta a pie en Google Maps</a></div>';
  } else { shown.forEach(o=>L.marker([o.la,o.lo],{icon:pinIcon(o.n,EXCAT[o.cat][1])}).addTo(m).bindPopup('<b>'+esc(o.name)+'</b><br><a target="_blank" rel="noopener" href="'+gmSearch(o.la,o.lo,o.name+', '+E.name)+'">Google Maps</a>')); if(shown.length) m.fitBounds(L.latLngBounds(shown.map(o=>[o.la,o.lo])).pad(.1)); }
  drawMe(m);
}

/* ---------- VOTAR ---------- */
function renderVotes(){
  setBg("d10");
  const mine=(me&&votes[me])||{}, n=Math.max(1,Object.keys(votes).length);
  let h='<h2 class="sec">Votaciones</h2><div class="grid"><div class="tile w2 solid"><div class="sub">Vista previa: los votos se guardan en este teléfono. En la versión final se comparten entre los cuatro en tiempo real.</div></div>';
  POLLS.forEach(p=>{ const c=tally(p);
    h+='<fieldset class="tile w2" style="margin:0"><legend class="lab" style="float:left;width:100%;padding:0">'+esc(p.q)+'</legend>'+(p.sub?'<div class="sub" style="clear:both">'+esc(p.sub)+'</div>':'')+p.options.map(([id,l])=>{ const on=p.type==="single"?mine[p.id]===id:(mine[p.id]||[]).includes(id);
      const who=Object.entries(votes).filter(([k,v])=>p.type==="single"?v[p.id]===id:(v[p.id]||[]).includes(id)).map(([k])=>TRAVELERS[k].name);
      const extra=p.id==="opera"&&OPERA.find(o=>o[0]===id)?OPERA.find(o=>o[0]===id)[2]:p.id==="hotel"?(h=>h?h.area+' · '+h.price+' · '+h.park:'')(HOTELS.find(x=>x.id===id)):'';
      return '<label class="opt'+(on?' on':'')+'"><input type="'+(p.type==="single"?"radio":"checkbox")+'" name="'+p.id+'" value="'+id+'"'+(on?" checked":"")+'><span style="font-weight:600">'+esc(l)+'</span>'+(extra?'<small>'+esc(extra)+'</small>':'')+'<span class="meter"><i style="width:'+Math.round((c[id]||0)/n*100)+'%"></i></span><small>'+(who.length?esc(who.join(", ")):"Sin votos")+'</small></label>'; }).join("")+'</fieldset>'; });
  h+='</div>';
  const el=$("#s-votar"); el.innerHTML=h;
  el.querySelectorAll("fieldset input").forEach(i=>i.addEventListener("change",e=>{ if(!me){ welcome(); return; } const p=POLLS.find(x=>x.id===e.target.name); const v=votes[me]||{};
    v[p.id]=p.type==="single"?e.target.value:[...el.querySelectorAll('input[name="'+p.id+'"]:checked')].map(x=>x.value); votes[me]=v; ls.set("votes",votes); renderVotes(); }));
}

/* ---------- VIAJE ---------- */
function renderViaje(){
  setBg("d06");
  const role=me?TRAVELERS[me].role:"tour"; let act=0;
  DAYS.forEach(d=>{ d.stops.forEach(s=>{ if(typeof s.c!=="number") return; if(!(s.who==="all"||s.who===role)) return; if(d.poll&&s.opt!==dayChoice(d)) return; act+=s.c; }); });
  const rows=[["Entradas y salidas sugeridas",(me?"Tu plan como "+TRAVELERS[me].name:"Plan de Theo y For"),act,act]].concat(BUDGET);
  const lo=rows.reduce((a,r)=>a+r[2],0), hi=rows.reduce((a,r)=>a+r[3],0);
  let h='<h2 class="sec">Viaje</h2><div class="grid">';
  h+='<div class="tile w2"><div class="lab">Vuelos KLM · los cuatro juntos</div>'+Object.entries(FLIGHTS).map(([k,F])=>'<div style="margin-top:12px"><b>'+esc(F.title)+'</b><div class="sub">'+esc(F.rows[0][1])+' → '+esc(F.rows[1][1])+(me?' · Tu asiento '+SEATS[me][k]:'')+'</div><div class="row" style="margin-top:6px"><a class="chip" target="_blank" rel="noopener" href="https://www.flightradar24.com/data/flights/kl'+k.replace(/\D/g,"")+'"><span class="live">Estado en vivo</span></a></div></div>').join("")+'<p class="sub" style="margin-top:12px">Los códigos de reservación y los boletos aparecerán aquí, protegidos con tu PIN, en la versión final.</p></div>';
  h+='<div class="tile w2"><div class="lab">¿Cuánto cuesta?</div><div class="big" style="font-size:28px">'+fmtE(lo)+' – '+fmtE(hi)+'</div><div class="sub">Por persona, sin vuelos ni hotel de Viena</div><table class="tbl" style="margin-top:8px">'+rows.map(r=>'<tr><td>'+esc(r[0])+'<small>'+esc(r[1])+'</small></td><td>'+(r[2]===r[3]?'≈ '+fmtE(r[2]):fmtE(r[2])+'–'+fmtE(r[3]))+'</td></tr>').join("")+'</table></div>';
  h+='<div class="tile w2"><div class="lab">Hotel en Viena</div><div class="mid">Hotel Royal</div><div class="sub">Singerstraße 3 · a 2 minutos de la catedral · U1 · U3 Stephansplatz</div><div class="row"><a class="chip" target="_blank" rel="noopener" href="'+gmSearch(48.2079,16.3724,"Hotel Royal Singerstraße 3 Wien")+'">Google Maps</a></div></div>';
  h+='<div class="tile w2"><div class="lab">Hoteles en Budapest · a votar</div>'+HOTELS.map(x=>'<div style="margin-top:12px"><b>'+esc(x.name)+'</b><div class="sub">'+esc(x.area)+'</div><div class="facts"><b>Garaje</b><span>'+esc(x.park)+'</span><b>Precio</b><span>'+esc(x.price)+'</span><b>Transporte</b><span>'+esc(x.near)+'</span></div><div class="row"><a class="chip" target="_blank" rel="noopener" href="'+x.link+'">Ver hotel</a><a class="chip" target="_blank" rel="noopener" href="'+gmSearch(x.lat,x.lon,x.name)+'">Google Maps</a></div></div>').join("")+'</div>';
  h+=INFO.map(([t,l])=>'<div class="tile w2"><div class="lab">'+esc(t)+'</div><ul class="plain">'+l.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>').join("");
  h+='<div class="tile w2 solid"><div class="sub">Horarios y precios de 2026; pueden cambiar para 2027. Fotos: Magnific (Freepik); los paisajes de las excursiones son ilustrativos.</div></div></div>';
  $("#s-viaje").innerHTML=h;
}

/* ---------- B-Reel: dos cámaras, dos veces al día ---------- */
const BR = window.BREEL||[], BRWIN = 15*60e3, BRLATE = 6*3600e3;
let brMeta = ls.get("brmeta",{}), brCam = null, brTick = null, brShots = [], brCur = null, brNotified = ls.get("brnot",{});
const brId = b=>b.d+"-"+b.n+"-"+b.who;
const brAt = b=>new Date("2027-04-"+String(b.d).padStart(2,"0")+"T"+b.t.padStart(5,"0")+":00"+(b.tz||"+02:00"));
function brMine(){ const S=new Set(me?[me]:ALLK); return BR.filter(b=>(WHOK[b.who]||ALLK).some(k=>S.has(k))); }
function brDemoId(){ const l=brMine().filter(b=>!brMeta[brId(b)]); return l.length?brId(l[0]):null; }
function brState(b){ const id=brId(b); if(brMeta[id]) return "done"; if(demo&&id===brDemoId()) return "open";
  const now=Date.now(), at=+brAt(b); if(now<at) return "soon"; if(now<at+BRWIN) return "open"; if(now<at+BRLATE) return "late"; return "missed"; }
function brLeft(b){ const ms=demo&&brId(b)===brDemoId()&&Date.now()<+brAt(b)?BRWIN:(+brAt(b)+BRWIN-Date.now()); const s=Math.max(0,Math.round(ms/1000)); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); }
const brWhen = b=>parseInt(b.t,10)<14?"en la mañana":"en la tarde";
const brPlace = b=>b.p&&P[b.p]?P[b.p][0]:"Donde estén";
function brOpenNow(){ return brMine().find(b=>{ const s=brState(b); return s==="open"||s==="late"; }); }

function breelTile(d){
  const mine=brMine().filter(b=>b.d===d.d); if(!mine.length) return "";
  const rows=mine.map(b=>{ const s=brState(b), id=brId(b);
    const tag={done:brMeta[id]?'<span class="brtag ok">'+(brMeta[id].onTime?"A tiempo":"Tarde")+(brMeta[id].here?" · en el lugar":"")+'</span>':'',open:'<span class="brtag live">Abierto · quedan <b data-brleft="'+id+'">'+brLeft(b)+'</b></span>',late:'<span class="brtag">Llegó tarde, todavía cuenta</span>',missed:'<span class="brtag off">Se fue</span>',soon:'<span class="brtag">A una hora sorpresa '+brWhen(b)+'</span>'}[s];
    const btn=(s==="open"||s==="late")?'<button type="button" class="chip pri" data-br="'+id+'">Abrir las dos cámaras</button>':s==="done"?'<button type="button" class="chip" data-brv="'+id+'">Ver</button>':"";
    return '<div class="brrow'+(s==="open"?" hot":"")+'"><div style="min-width:0"><b>B-Reel '+b.n+'</b> · '+esc(s==="soon"?brPlace(b):b.hint)+((s==="open"||s==="late")&&b.shot?'<div class="brshot">Fotografíen: '+esc(b.shot)+'</div>':'')+'<div>'+tag+'</div></div>'+btn+'</div>'; }).join("");
  return '<div class="tile w2 brtile"><div class="lab">Reto B-Reel · dos cámaras</div><p class="sub" style="margin:4px 0 8px">Dos veces al día se abre por 15 minutos. Una foto con la cámara de atrás y otra de su cara, en el lugar donde deberían estar.</p>'+rows+("Notification" in window&&Notification.permission==="default"?'<div class="row"><button type="button" class="chip" data-brnot>Avisarme cuando se abra</button></div><p class="sub">El aviso llega mientras la app esté abierta o en segundo plano.</p>':'')+'</div>';
}
function brBind(root){ root.querySelectorAll("[data-brnot]").forEach(x=>x.addEventListener("click",async()=>{ try{ await Notification.requestPermission(); }catch(e){} refreshBr(); })); root.querySelectorAll("[data-br]").forEach(x=>x.addEventListener("click",()=>openBreel(x.dataset.br))); root.querySelectorAll("[data-brv]").forEach(x=>x.addEventListener("click",()=>viewBreel(x.dataset.brv))); }

/* almacenamiento de fotos en el teléfono (IndexedDB) */
function brDb(){ return new Promise((res,rej)=>{ const r=indexedDB.open("vb27",1); r.onupgradeneeded=()=>r.result.createObjectStore("br"); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }); }
async function brPut(id,blob){ const db=await brDb(); return new Promise((res,rej)=>{ const t=db.transaction("br","readwrite"); t.objectStore("br").put(blob,id); t.oncomplete=res; t.onerror=()=>rej(t.error); }); }
async function brGet(id){ const db=await brDb(); return new Promise(res=>{ const q=db.transaction("br").objectStore("br").get(id); q.onsuccess=()=>res(q.result||null); q.onerror=()=>res(null); }); }

async function brStart(face){ if(brCam){ brCam.getTracks().forEach(t=>t.stop()); brCam=null; }
  try{ brCam=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:face},width:{ideal:1440},height:{ideal:1920}},audio:false}); const v=$("#brv"); v.srcObject=brCam; v.classList.toggle("mirror",face==="user"); $("#brNoCam").hidden=true; v.hidden=false; }
  catch(e){ $("#brv").hidden=true; $("#brNoCam").hidden=false; } }
function brFrame(){ const v=$("#brv"), c=document.createElement("canvas"); c.width=v.videoWidth; c.height=v.videoHeight; const x=c.getContext("2d"); if(v.classList.contains("mirror")){ x.translate(c.width,0); x.scale(-1,1); } x.drawImage(v,0,0); return c; }
function brFileImg(f){ return new Promise(res=>{ const i=new Image(); i.onload=()=>res(i); i.src=URL.createObjectURL(f); }); }
function cover(x,img,X,Y,W,H){ const iw=img.width||img.videoWidth, ih=img.height||img.videoHeight, s=Math.max(W/iw,H/ih), w=iw*s, h=ih*s; x.drawImage(img,X+(W-w)/2,Y+(H-h)/2,w,h); }
function rr(x,X,Y,W,H,r){ x.beginPath(); x.moveTo(X+r,Y); x.arcTo(X+W,Y,X+W,Y+H,r); x.arcTo(X+W,Y+H,X,Y+H,r); x.arcTo(X,Y+H,X,Y,r); x.arcTo(X,Y,X+W,Y,r); x.closePath(); }
function brCompose(back,front,b,meta){ const c=document.createElement("canvas"); c.width=1080; c.height=1440; const x=c.getContext("2d");
  cover(x,back,0,0,1080,1440);
  const g=x.createLinearGradient(0,1080,0,1440); g.addColorStop(0,"rgba(0,0,0,0)"); g.addColorStop(1,"rgba(0,0,0,.75)"); x.fillStyle=g; x.fillRect(0,1080,1080,360);
  x.save(); rr(x,40,40,300,400,34); x.fillStyle="#000"; x.fill(); x.lineWidth=10; x.strokeStyle="#000"; x.stroke(); x.clip(); cover(x,front,40,40,300,400); x.restore();
  x.fillStyle="#fff"; x.font="700 58px Fraunces, Georgia, serif"; x.fillText(brPlace(b),56,1330);
  x.font="600 32px Outfit, system-ui, sans-serif"; x.fillStyle="rgba(255,255,255,.85)";
  x.fillText(TRAVELERS[me].name+" · "+b.d+" de abril · "+new Date(meta.ts).toLocaleTimeString("es-MX",{hour:"2-digit",minute:"2-digit"})+(meta.onTime?" · a tiempo":" · tarde")+(meta.here?" · en el lugar":""),56,1388);
  return new Promise(res=>c.toBlob(res,"image/jpeg",.86)); }
function brHere(b){ return new Promise(res=>{ if(!b.p||!P[b.p]) return res(true); if(!("geolocation" in navigator)) return res(false);
  navigator.geolocation.getCurrentPosition(p=>{ pos=[p.coords.latitude,p.coords.longitude]; res(km(pos,[P[b.p][1],P[b.p][2]])*1000<=450); },()=>res(false),{enableHighAccuracy:true,timeout:8000,maximumAge:60000}); }); }

async function openBreel(id){
  const b=BR.find(x=>brId(x)===id); if(!b) return; brCur=b; brShots=[];
  const herePromise=brHere(b);
  $("#layer").innerHTML='<div class="ar brcam"><video id="brv" playsinline muted autoplay></video><div class="brnocam" id="brNoCam" hidden><p>No se pudo abrir la cámara aquí. Toma la foto con tu teléfono:</p><label class="chip pri">Elegir foto<input type="file" accept="image/*" id="brFile" hidden></label></div>'+
    '<div class="hud"><div class="tile"><div class="lab">B-Reel '+b.n+' · quedan <span data-brleft="'+id+'">'+brLeft(b)+'</span></div><b>'+esc(b.shot||b.hint)+'</b>'+(b.shot?'<div class="sub">'+esc(b.hint)+'</div>':'')+'</div><button type="button" class="chip" id="brX">Cerrar</button></div>'+
    '<div class="brthumb" id="brThumb" hidden></div>'+
    '<div class="bar"><div class="msg" id="brMsg">1 de 2 · La cámara de atrás: el lugar.</div><button type="button" class="shutter" id="brShot" aria-label="Tomar foto"></button></div></div>';
  $("#brX").addEventListener("click",closeBreel);
  const step=async img=>{ brShots.push(img);
    if(brShots.length===1){ const t=$("#brThumb"); t.hidden=false; t.innerHTML=""; const cv=img instanceof HTMLCanvasElement?img:(()=>{const c=document.createElement("canvas");c.width=img.width;c.height=img.height;c.getContext("2d").drawImage(img,0,0);return c;})(); t.appendChild(cv); $("#brMsg").textContent="2 de 2 · Ahora tu cara."; await brStart("user"); return; }
    $("#brMsg").textContent="Guardando…"; if(brCam){ brCam.getTracks().forEach(t=>t.stop()); brCam=null; }
    const at=+brAt(b), onTime=demo&&id===brDemoId()?true:Date.now()<=at+BRWIN, here=await herePromise, meta={ts:Date.now(),onTime,here};
    const blob=await brCompose(brShots[0],brShots[1],b,meta); try{ await brPut(id,blob); }catch(e){} try{ if(window.NUBE){ NUBE.photo(id,blob); NUBE.ev("breel",{id,onTime,here}); } }catch(e){}
    brMeta[id]=meta; ls.set("brmeta",brMeta); if(navigator.vibrate) navigator.vibrate([80,60,160]);
    closeBreel(); toast(onTime?"¡B-Reel a tiempo!":"B-Reel guardado"); viewBreel(id); };
  $("#brShot").addEventListener("click",()=>{ const v=$("#brv"); if(!v.hidden&&v.videoWidth) step(brFrame()); else $("#brFile").click(); });
  $("#brFile").addEventListener("change",async e=>{ const f=e.target.files[0]; e.target.value=""; if(f) step(await brFileImg(f)); });
  await brStart("environment");
}
function closeBreel(){ if(brCam){ brCam.getTracks().forEach(t=>t.stop()); brCam=null; } $("#layer").innerHTML=""; refreshBr(); }
async function viewBreel(id){ const b=BR.find(x=>brId(x)===id), m=brMeta[id]; const blob=await brGet(id);
  if(!blob){ sheet('<h2>B-Reel '+(b?b.n:"")+'</h2><p>La foto se guardó en otro teléfono o se borró de este navegador.</p>'); return; }
  const url=URL.createObjectURL(blob), name="breel-"+id+".jpg";
  sheet('<div class="lab">B-Reel '+b.n+' · '+b.d+' de abril</div><h2>'+esc(brPlace(b))+'</h2><img src="'+url+'" alt="B-Reel en '+esc(brPlace(b))+'" style="width:100%;border-radius:18px;margin:6px 0 10px"><div class="row"><button type="button" class="chip pri" id="brShare">Compartir</button><a class="chip" href="'+url+'" download="'+name+'">Guardar en el teléfono</a></div>');
  $("#brShare").addEventListener("click",async()=>{ try{ const f=new File([blob],name,{type:"image/jpeg"}); if(navigator.canShare&&navigator.canShare({files:[f]})) await navigator.share({files:[f],title:"B-Reel · "+brPlace(b)}); else toast("Usa «Guardar en el teléfono» y compártelo por WhatsApp"); }catch(e){} }); }
async function breelGallery(el){ const done=brMine().filter(b=>brMeta[brId(b)]);
  el.innerHTML='<div class="lab">Mis B-Reels</div><div class="big">'+done.length+' <span style="font-size:18px;color:var(--muted)">de '+brMine().length+'</span></div><div class="sub">'+done.filter(b=>brMeta[brId(b)].onTime).length+' a tiempo · '+done.filter(b=>brMeta[brId(b)].here).length+' en el lugar</div><div class="brgal"></div>'+(window.NUBE&&NUBE.on?'<button type="button" class="chip" id="brGroup" style="margin-top:10px">Ver los B-Reels del grupo</button>':'');
  const g=el.querySelector(".brgal"); const gb=el.querySelector("#brGroup"); if(gb) gb.addEventListener("click",openGroupBreels);
  for(const b of done){ const blob=await brGet(brId(b)); if(!blob||!el.isConnected) continue; const im=document.createElement("button"); im.type="button"; im.className="brg"; im.style.backgroundImage='url("'+URL.createObjectURL(blob)+'")'; im.setAttribute("aria-label","B-Reel en "+brPlace(b)); im.addEventListener("click",()=>viewBreel(brId(b))); g.appendChild(im); } }

function refreshBr(){ if(!$("#s-plan").hidden) renderPlan(); if(!$("#s-pasaporte").hidden) renderPass(); }
let brKey="";
function brLoop(){ const b=brOpenNow(); const k=brMine().map(brState).join(); if(brKey&&k!==brKey) refreshBr(); brKey=k;
  document.querySelectorAll("[data-brleft]").forEach(el=>{ const x=BR.find(y=>brId(y)===el.dataset.brleft); if(x) el.textContent=brLeft(x); });
  let bn=$("#brBanner"); if(b&&brState(b)==="open"&&!$("#layer").innerHTML){ if(!bn){ bn=document.createElement("button"); bn.type="button"; bn.id="brBanner"; bn.className="brbanner"; document.body.appendChild(bn); }
      bn.innerHTML='<b>¡Es hora del B-Reel!</b><span>'+esc(b.shot||b.hint)+' · quedan '+brLeft(b)+'</span>'; bn.onclick=()=>{ bn.remove(); openBreel(brId(b)); };
      const id=brId(b); if(!brNotified[id]&&!demo){ brNotified[id]=1; ls.set("brnot",brNotified); if(navigator.vibrate) navigator.vibrate([200,100,200]); try{ if("Notification" in window&&Notification.permission==="granted") new Notification("¡Es hora del B-Reel!",{body:(b.shot||b.hint)+" · tienen 15 minutos"}); }catch(e){} }
  } else if(bn) bn.remove(); }
setInterval(brLoop,1000);


/* ---------- traductor: frases, conversación con voz y fotos de letreros ---------- */
const TR=window.TRAD; let trLang=null, trTab="conv", trRec=null, trTimer=null, trLog=[], trSpeakOn=true, trLive=false, trWorker=null;
const trDayLangs=()=>TR.day[curDay]||["de"];
function trVoiceFor(code){ return code==="es"?"es-MX":TR.langs[code].voice; }
function trSpeak(text,lang,done){ try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text); u.lang=lang; const v=speechSynthesis.getVoices().find(v=>v.lang.replace("_","-").toLowerCase()===lang.toLowerCase())||speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith(lang.slice(0,2).toLowerCase())); if(v) u.voice=v; u.rate=.95; if(done) u.onend=done; speechSynthesis.speak(u); }catch(e){ if(done) done(); } }
async function trApi(q,from,to){ try{ const r=await fetch("https://api.mymemory.translated.net/get?q="+encodeURIComponent(q.slice(0,480))+"&langpair="+from+"|"+to); const j=await r.json(); return j&&j.responseData&&j.responseData.translatedText||null; }catch(e){ return null; } }
function trBig(text,lang){ $("#layer").insertAdjacentHTML("beforeend",'<div class="trbig" id="trBig" role="dialog" aria-modal="true"><p lang="'+lang+'">'+esc(text)+'</p><div class="row"><button type="button" class="chip pri" id="trBigHear">Escuchar</button><button type="button" class="chip" id="trBigX">Cerrar</button></div></div>');
  $("#trBigHear").addEventListener("click",()=>trSpeak(text,trVoiceFor(lang))); $("#trBigX").addEventListener("click",()=>$("#trBig").remove()); }
function trStop(){ try{ elStop(); }catch(e){} if(trRec){ try{ trRec.onend=null; trRec.stop(); }catch(e){} trRec=null; } trLive=false; }
function openTrad(){ trStop(); const dl=trDayLangs(); if(!trLang||!TR.langs[trLang]) trLang=dl[0]; const L1=TR.langs[trLang];
  const order=[...dl,"en",...Object.keys(TR.langs).filter(k=>!dl.includes(k)&&k!=="en")].filter((k,i,a)=>a.indexOf(k)===i);
  sheet('<div class="lab">Traductor · '+DAYS.find(x=>x.d===curDay).w+' '+curDay+' de abril</div><h2>Español ⇄ '+L1.name+'</h2>'+
   '<div class="seg" style="margin:4px -4px 8px">'+order.map(k=>{ const l=TR.langs[k]; return '<button type="button" class="chip" data-tl="'+k+'" aria-pressed="'+(k===trLang)+'">'+flag(l.flag,21,14)+l.name+(dl.includes(k)?' <small class="hoy">hoy</small>':'')+'</button>'; }).join("")+'</div>'+
   '<div class="trtabs" role="tablist">'+[["conv","Conversación"],["foto","Foto de letrero"],["frases","Frases"]].map(([k,l])=>'<button type="button" role="tab" class="chip" data-tt="'+k+'" aria-pressed="'+(trTab===k)+'">'+l+'</button>').join("")+'</div><div id="trPane"></div>');
  document.querySelectorAll("[data-tl]").forEach(b=>b.addEventListener("click",()=>{ trLang=b.dataset.tl; trLog=[]; openTrad(); }));
  document.querySelectorAll("[data-tt]").forEach(b=>b.addEventListener("click",()=>{ trStop(); trTab=b.dataset.tt; openTrad(); }));
  $("#sx").addEventListener("click",trStop);
  ({conv:trConv,foto:trFoto,frases:trFrases})[trTab](L1);
}
/* Conversación con el intérprete de IA (agente de ElevenLabs con la voz de Polar) */
const EL_AGENT="agent_9801ma0pw91se29vkw85dcxhbrn9"; let elConv=null, elLib=null;
const LNAME={de:"alemán",hu:"húngaro",sk:"eslovaco",nl:"neerlandés",en:"inglés"};
async function elStop(){ if(elConv){ const c=elConv; elConv=null; try{ await c.endSession(); }catch(e){} } }
function trConv(L1){ const pane=$("#trPane"), d=DAYS.find(x=>x.d===curDay), place=(EX[exZone(d)]||{}).name||d.cityName;
  pane.innerHTML='<div class="trlog" id="trLog" aria-live="polite">'+(trLog.length?'':'<p class="sub">Toca el botón y hablen con naturalidad. Lo que diga en español lo dice en '+LNAME[trLang]+', y lo que le digan se lo dice en español. Todo queda escrito aquí.</p>')+'</div>'+
   '<div class="trnow" id="trNow"></div>'+
   '<div class="trtalk one"><button type="button" class="chip pri" id="elGo">'+(elConv?'Terminar intérprete':'Iniciar intérprete')+'<small>Español ⇄ '+L1.name+'</small></button></div>'+
   '<div class="row"><button type="button" class="chip" id="elMute" '+(elConv?'':'hidden')+'>Silenciar micrófono</button><button type="button" class="chip" id="trClear">Borrar</button></div>'+
   '<div class="trbox"><textarea id="trIn" rows="2" placeholder="O escribe aquí en español y toca Enter…"></textarea></div>';
  const logEl=$("#trLog"), now=$("#trNow"), go=$("#elGo"), mute=$("#elMute");
  const draw=()=>{ if(!trLog.length) return; logEl.innerHTML=trLog.map(m=>'<div class="msg2 '+(m.role==="user"?"tthem":"tme")+'"><small>'+(m.role==="user"?"Se escuchó":"Intérprete")+'</small><p class="'+(m.role==="user"?"":"tr")+'">'+esc(m.text)+'</p>'+(m.role!=="user"?'<button type="button" class="mini-b" data-big="'+esc(m.text)+'">En grande</button>':'')+'</div>').join(""); logEl.scrollTop=logEl.scrollHeight;
    logEl.querySelectorAll("[data-big]").forEach(b=>b.addEventListener("click",()=>trBig(b.dataset.big,trLang))); };
  draw();
  const start=async()=>{ go.disabled=true; now.textContent="Conectando con el intérprete…";
    try{ if(!elLib) elLib=await import("https://cdn.jsdelivr.net/npm/@elevenlabs/client@1.39.0/+esm");
      await navigator.mediaDevices.getUserMedia({audio:true});
      elConv=await elLib.Conversation.startSession({agentId:EL_AGENT, connectionType:"webrtc",
        dynamicVariables:{nombre:me?TRAVELERS[me].name:"viajero", lugar:place, idioma:LNAME[trLang]},
        onMessage:m=>{ if(!m||!m.message) return; try{ window.NUBE&&NUBE.ev("interprete",{rol:m.role,txt:String(m.message).slice(0,400)}); }catch(e){} trLog.push({role:m.role==="user"?"user":"agent",text:m.message}); if($("#trLog")) draw(); },
        onModeChange:m=>{ const n=$("#trNow"); if(n) n.textContent=m.mode==="speaking"?"Hablando…":"Escuchando…"; },
        onDisconnect:()=>{ elConv=null; const g=$("#elGo"); if(g){ g.firstChild.textContent="Iniciar intérprete"; $("#elMute").hidden=true; $("#trNow").textContent=""; } },
        onError:()=>{ const n=$("#trNow"); if(n) n.textContent="Hubo un problema con la conexión. Intenta de nuevo."; } });
      go.firstChild.textContent="Terminar intérprete"; mute.hidden=false; now.textContent="Escuchando…";
    }catch(e){ elConv=null; now.textContent=e&&e.name==="NotAllowedError"?"Permite el micrófono para usar el intérprete.":"No se pudo conectar. Revisa tu internet e intenta de nuevo."; }
    go.disabled=false; };
  go.addEventListener("click",async()=>{ if(elConv){ await elStop(); go.firstChild.textContent="Iniciar intérprete"; mute.hidden=true; now.textContent=""; } else start(); });
  let muted=false; mute.addEventListener("click",()=>{ muted=!muted; try{ elConv&&elConv.setMicMuted(muted); }catch(e){} mute.textContent=muted?"Activar micrófono":"Silenciar micrófono"; });
  $("#trClear").addEventListener("click",()=>{ trLog=[]; logEl.innerHTML=""; });
  const inp=$("#trIn"); inp.addEventListener("keydown",async e=>{ if(e.key!=="Enter"||e.shiftKey) return; e.preventDefault(); const q=inp.value.trim(); if(!q) return; inp.value="";
    if(elConv){ try{ elConv.sendUserMessage(q); }catch(err){} return; }
    trLog.push({role:"user",text:q}); draw(); const t=await trApi(q,"es",trLang); trLog.push({role:"agent",text:t||"(sin conexión para traducir)"}); draw(); if(t) trSpeak(t,trVoiceFor(trLang)); });
}
/* Foto de un letrero: lee el texto (OCR en el teléfono) y lo traduce */
function trLoadOcr(){ return window.Tesseract?Promise.resolve():new Promise((res,rej)=>{ const sc=document.createElement("script"); sc.src="https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js"; sc.onload=res; sc.onerror=rej; document.head.appendChild(sc); }); }
function trFoto(L1){ const pane=$("#trPane");
  pane.innerHTML='<p class="sub">Toma una foto de un letrero, un menú o un aviso en '+L1.name.toLowerCase()+'. La app lee el texto y lo traduce al español.</p><div class="row"><label class="chip pri">Tomar foto<input type="file" accept="image/*" capture="environment" id="trCam" hidden></label><label class="chip">Elegir de la galería<input type="file" accept="image/*" id="trGal" hidden></label></div><div id="trFotoOut"></div>';
  const go=async f=>{ if(!f) return; const out=$("#trFotoOut"), url=URL.createObjectURL(f);
    out.innerHTML='<img src="'+url+'" alt="Foto del letrero" class="trimg"><p class="sub" id="trOcrMsg">Leyendo el texto…</p>';
    try{ await trLoadOcr(); const w=await Tesseract.createWorker(TR.ocr[trLang],1,{logger:m=>{ const el=$("#trOcrMsg"); if(el&&m.status==="recognizing text") el.textContent="Leyendo el texto… "+Math.round(m.progress*100)+"%"; }});
      const {data}=await w.recognize(f); await w.terminate(); const txt=(data.text||"").replace(/\s+\n/g,"\n").trim(); if(!out.isConnected) return;
      if(!txt){ $("#trOcrMsg").textContent="No se alcanzó a leer texto. Acércate más o toma la foto de frente."; return; }
      $("#trOcrMsg").outerHTML='<div class="trout"><small class="sub">Dice ('+L1.name.toLowerCase()+'):</small><p lang="'+trLang+'" style="white-space:pre-wrap;margin:4px 0 10px">'+esc(txt)+'</p><small class="sub">En español:</small><p class="trres" id="trFotoEs">Traduciendo…</p><div class="row"><button type="button" class="chip" id="trFotoHear">Escuchar en español</button></div></div>';
      const es=await trApi(txt.replace(/\n+/g,". "),trLang,"es"); const el=$("#trFotoEs"); if(el){ el.textContent=es||"Sin conexión para traducir."; $("#trFotoHear").addEventListener("click",()=>trSpeak(el.textContent,"es-MX")); }
    }catch(e){ const m=$("#trOcrMsg"); if(m) m.textContent="No se pudo leer la foto. Revisa la conexión e intenta de nuevo."; } };
  $("#trCam").addEventListener("change",e=>go(e.target.files[0])); $("#trGal").addEventListener("change",e=>go(e.target.files[0]));
}
/* Frases listas: sin internet, con inglés de respaldo */
function trFrases(L1){ const pane=$("#trPane");
  pane.innerHTML='<p class="sub">Funcionan sin internet. Tócalas para oírlas y mostrarlas en grande.</p><div class="trph">'+TR.phrases.map(([es,t],i)=>'<button type="button" class="trp" data-ph="'+i+'"><b>'+esc(es)+'</b><span lang="'+trLang+'">'+esc(t[trLang])+'</span>'+(trLang!=="en"?'<em lang="en">'+esc(t.en)+'</em>':'')+'</button>').join("")+'</div><p class="sub">Emergencias en toda Europa: 112.</p>';
  pane.querySelectorAll("[data-ph]").forEach(b=>b.addEventListener("click",()=>{ const t=TR.phrases[+b.dataset.ph][1][trLang]; trSpeak(t,L1.voice); trBig(t,trLang); }));
}
(function(){ const b=document.createElement("button"); b.type="button"; b.className="trfab"; b.setAttribute("aria-label","Traductor"); b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h10M8 3v2M5 5c1 4 4 7 7 8M11 5c-1 4-4 7-7 8"/><path d="M13 21l4-10 4 10M14.5 17.5h5"/></svg><span>Traducir</span>'; b.addEventListener("click",openTrad); document.body.appendChild(b); })();


/* ---------- Mozart: concierge con voz, holograma y widgets ---------- */
const MZ_AGENT="agent_0301ma0rkjk5fxjtadtvn30xw02r"; let mzConv=null, mzRaf=null, mzMuted=false;
function mzHoy(){ const t=new Date(); if(t.getFullYear()===2027&&t.getMonth()===3&&t.getDate()>=6&&t.getDate()<=19){ const d=DAYS.find(x=>x.d===t.getDate()); return d.w+" "+d.d+" de abril (día "+d.d+"), en "+d.cityName; }
  const d=DAYS.find(x=>x.d===curDay); return "antes del viaje (hoy es "+t.toLocaleDateString("es-MX",{day:"numeric",month:"long",year:"numeric"})+"); en la app está viendo el día "+d.d+" de abril, "+d.cityName; }
function mzVotos(){ return POLLS.map(p=>{ const l=leading(p.id); return p.q+": "+(l?l.label:"sin votos"); }).join("; "); }
function placeImg(id){ const k=Object.keys(BG).find(k=>DAYS.find(d=>d.d==k&&d.stops.some(x=>x.p===id))); return k?BG[k]:null; }
async function dayImages(d){ const imgs=[]; const bg=dayBg(d); if(bg) imgs.push({src:"img/"+bg+".webp",cap:d.title});
  const seen=new Set([bg]); dayStops(d).forEach(s=>{ const im=s.p&&placeImg(s.p); if(im&&!seen.has(im)){ seen.add(im); imgs.push({src:"img/"+im+".webp",cap:P[s.p][0]}); } });
  for(const b of BR.filter(b=>b.d===d.d&&brMeta[brId(b)])){ try{ const bl=await brGet(brId(b)); if(bl) imgs.push({src:URL.createObjectURL(bl),cap:"Tu B-Reel · "+brPlace(b)}); }catch(e){} }
  return imgs; }
function mzGallery(list,i){ i=i||0; const o=document.createElement("div"); o.className="mzgal"; o.innerHTML='<button type="button" class="chip mzgx">Cerrar</button><div class="mzgs">'+list.map(g=>'<figure><img src="'+g.src+'" alt=""><figcaption>'+esc(g.cap)+'</figcaption></figure>').join("")+'</div>';
  document.body.appendChild(o); o.querySelector(".mzgx").onclick=()=>o.remove(); const sc=o.querySelector(".mzgs"); requestAnimationFrame(()=>sc.scrollTo({left:sc.clientWidth*i})); }
function mzCard(tipo,clave){ clave=String(clave||"").trim(); let h="", title="", cls="";
  if(tipo==="dia"||tipo==="ruta"){ const d=DAYS.find(x=>x.d===parseInt(clave,10)); if(!d) return null;
    const st=dayStops(d), pts=dayPts(d).map(placeLL).filter(Boolean), dc=dayCost(d); title=d.w+" "+d.d+" · "+d.cityName; cls="wd";
    h='<div class="wimg" style="background-image:url(img/'+dayBg(d)+'.webp)"><span class="ctag" style="background:'+CITYHEX[d.city]+'">'+esc(d.cityName)+'</span><div><small>'+d.w+' '+d.d+' de abril</small><b>'+esc(d.title)+'</b></div></div>'+
      (tipo==="dia"?'<ol class="wtl">'+st.slice(0,8).map(s=>'<li><span>'+esc(s.t)+'</span><div><b>'+esc(s.name)+'</b>'+(s.who!=="all"?'<em>'+(s.who==="tour"?"Theo y For":"Salo y Areli")+'</em>':'')+(s.cl?'<small>'+esc(s.cl)+'</small>':'')+'</div></li>').join("")+'</ol>':'<p class="sub">'+pts.length+' paradas'+(dc!=null?' · ≈ '+fmtE(dc)+' por persona':'')+'</p>')+
      '<div class="row"><button type="button" class="chip" data-mzimg="'+d.d+'">Ver imágenes</button><button type="button" class="chip" data-mzday="'+d.d+'">Abrir el día</button>'+(pts.length?'<a class="chip pri" target="_blank" rel="noopener" href="'+gmDir(pts,d.city==="reg"?"driving":"walking")+'">Ruta en Maps</a>':'')+'</div>'; }
  else if(tipo==="lugar"){ const p=P[clave]; if(!p) return null; const st=PMAP[clave], dd=distTo(clave), im=placeImg(clave); title=p[0]; cls="wl";
    h=(im?'<div class="wimg" style="background-image:url(img/'+im+'.webp)">'+(st?'<span class="ctag r'+st.rar+'">Sello '+RAR[st.rar].toLowerCase()+(got[clave]?' · atrapado':'')+'</span>':'')+'<div><small>Lugar</small><b>'+esc(p[0])+'</b></div></div>':'<div class="lab">Lugar</div><b class="wt">'+esc(p[0])+'</b>')+
      (HI[clave]?'<ul class="wbul">'+HI[clave].slice(0,3).map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>':'')+(dd!=null?'<p class="wdist">'+(dd>1000?(dd/1000).toFixed(1)+' km':Math.round(dd)+' m')+' de ti</p>':'')+
      '<div class="row"><a class="chip pri" target="_blank" rel="noopener" href="'+gmSearch(p[1],p[2],p[0])+'">Cómo llegar</a>'+(im?'<button type="button" class="chip" data-mzpimg="'+clave+'">Ver imagen</button>':'')+(st?'<button type="button" class="chip" data-mzstamp="'+clave+'">Ver sello</button>':'')+'</div>'; }
  else if(tipo==="vuelo"){ const k=clave.toUpperCase().replace(/\s/g,""), f=FLIGHTS[k]; if(!f) return null; title=f.title.split(" · ")[0]; cls="wv";
    const [code,route]=f.title.split(" · "), [a,b]=(route||"").split(" → "), sale=(f.rows[0]||[])[1]||"", llega=(f.rows[1]||[])[1]||"", hr=x=>(x.match(/\d{1,2}:\d{2}/)||[""])[0];
    h='<div class="lab">Vuelo '+esc(code)+'</div><div class="wfl"><div><b>'+esc(hr(sale))+'</b><span>'+esc(a||"")+'</span></div><div class="wpath"><i></i><svg viewBox="0 0 24 24"><path d="M2 16l20-8-6 12-3-5-5 3z" fill="currentColor"/></svg></div><div><b>'+esc(hr(llega))+'</b><span>'+esc(b||"")+'</span></div></div>'+
      '<table class="tbl">'+f.rows.map(r=>'<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>').join("")+'</table>'+(me&&SEATS[me]&&SEATS[me][k]?'<div class="wseat">Tu asiento <b>'+SEATS[me][k]+'</b></div>':'')+
      '<div class="row"><a class="chip" target="_blank" rel="noopener" href="https://www.flightradar24.com/data/flights/'+k.toLowerCase()+'"><span class="live">Estado en vivo</span></a></div>'; }
  else if(tipo==="hotel"){ const ho=clave==="hotelroyal"?{name:"Hotel Royal",area:"Singerstraße 3, Viena",note:"Noches del 7 al 10, a 2 minutos de la catedral.",lat:48.2079,lon:16.3724,img:"d07"}:HOTELS.find(x=>x.id===clave); if(!ho) return null; title=ho.name; cls="wh";
    h='<div class="wimg" style="background-image:url(img/'+(ho.img||"libre")+'.webp)"><span class="ctag">Hotel</span><div><small>'+esc(ho.area)+'</small><b>'+esc(ho.name)+'</b></div></div><p>'+esc(ho.note)+'</p>'+(ho.price?'<p class="sub">'+esc(ho.price)+(ho.park?' · '+esc(ho.park):'')+'</p>':'')+'<div class="row"><a class="chip pri" target="_blank" rel="noopener" href="'+gmSearch(ho.lat,ho.lon,ho.name)+'">Cómo llegar</a></div>'; }
  else if(tipo==="clima"){ const [c,dn]=clave.split(":"); const w=WX[c]; if(!w) return null; const id="mzwx"+Math.random().toString(36).slice(2); title="Clima · "+w.name; cls="wc";
    h='<div class="lab">Clima · '+esc(w.name)+(dn?' · '+dn+' de abril':'')+'</div><div id="'+id+'" class="wwx">'+wxIcon(2,84)+'<div><b>'+w.avg[0]+'°</b><span>mín '+w.avg[1]+'° · abril típico</span></div></div>';
    setTimeout(async()=>{ const j=await liveWx(c), el=document.getElementById(id); if(!el||!j||!j.daily) return; const i=dn?j.daily.time.indexOf(tripDate(+dn)):-1;
      if(i>=0) el.innerHTML=wxIcon(j.daily.weather_code[i],84)+'<div><b>'+Math.round(j.daily.temperature_2m_max[i])+'°</b><span>mín '+Math.round(j.daily.temperature_2m_min[i])+'° · '+WXCODE(j.daily.weather_code[i])+(j.daily.precipitation_probability_max?' · lluvia '+j.daily.precipitation_probability_max[i]+'%':'')+'</span></div>';
      else if(j.current) el.querySelector("span").innerHTML='mín '+w.avg[1]+'° · abril típico · <span class="live">hoy '+Math.round(j.current.temperature_2m)+'°</span>'; },0); }
  else if(tipo==="votacion"){ const p=POLLS.find(x=>x.id===clave); if(!p) return null; const c=tally(p), mx=Math.max(1,...Object.values(c)); title="Votación"; cls="wp";
    h='<div class="lab">Votación</div><b class="wt">'+esc(p.q)+'</b><div class="wbars">'+p.options.map(([id,l])=>'<div><span>'+esc(l)+'</span><i style="width:'+Math.round((c[id]||0)/mx*100)+'%"></i><b>'+(c[id]||0)+'</b></div>').join("")+'</div><div class="row"><a class="chip pri" href="#votar" data-mzclose>Votar</a></div>'; }
  else if(tipo==="presupuesto"){ const mx=Math.max(...BUDGET.map(b=>b[3])); title="Presupuesto"; cls="wp";
    h='<div class="lab">Presupuesto por persona</div><div class="wbars">'+BUDGET.map(b=>'<div><span>'+esc(b[0])+'</span><i style="width:'+Math.round(b[3]/mx*100)+'%"></i><b>'+b[2]+'–'+b[3]+' €</b></div>').join("")+'</div><p class="sub">Total ≈ '+BUDGET.reduce((a,b)=>a+b[2],0)+'–'+BUDGET.reduce((a,b)=>a+b[3],0)+' € por persona</p>'; }
  else if(tipo==="info"){ title="Datos útiles"; cls="wi"; h='<div class="lab">Datos útiles</div>'+INFO.map(([t,l])=>'<details><summary>'+esc(t)+'</summary><ul class="wbul">'+l.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></details>').join(""); }
  return h?{title,html:'<div class="mzcard '+cls+'">'+h+'</div>'}:null; }
let mzHist=[];
function mzShow(i){ const stg=$("#mzStage"), hs=$("#mzHist"); if(!stg) return; const w=mzHist[i]; if(!w) return;
  stg.innerHTML=w.html; stg.scrollTop=0; document.querySelector(".mzov").classList.add("hasw");
  hs.innerHTML=mzHist.map((x,j)=>'<button type="button" class="mzh'+(j===i?' on':'')+'" data-h="'+j+'">'+esc(x.title)+'</button>').join(""); hs.querySelectorAll("[data-h]").forEach(b=>b.onclick=()=>mzShow(+b.dataset.h));
  const on=hs.querySelector(".on"); if(on) on.scrollIntoView({inline:"center",block:"nearest"});
  stg.querySelectorAll("[data-mzday]").forEach(b=>b.onclick=()=>{ curDay=+b.dataset.mzday; closeMozart(); location.hash="plan"; renderPlan(); });
  stg.querySelectorAll("[data-mzstamp]").forEach(b=>b.onclick=()=>{ const k=b.dataset.mzstamp; closeMozart(); stampSheet(k); });
  stg.querySelectorAll("[data-mzimg]").forEach(b=>b.onclick=async()=>{ const d=DAYS.find(x=>x.d===+b.dataset.mzimg); mzGallery(await dayImages(d)); });
  stg.querySelectorAll("[data-mzpimg]").forEach(b=>b.onclick=()=>{ const k=b.dataset.mzpimg; mzGallery([{src:"img/"+placeImg(k)+".webp",cap:P[k][0]}]); });
  stg.querySelectorAll("[data-mzclose]").forEach(b=>b.onclick=()=>closeMozart()); }
function mzWidget(tipo,clave){ const w=mzCard(tipo,clave); if(!w) return; const k=tipo+":"+clave; const ex=mzHist.findIndex(x=>x.k===k); if(ex>=0){ mzShow(ex); return; } w.k=k; mzHist.push(w); mzShow(mzHist.length-1); }
window.__mzTest={mzWidget:(...a)=>mzWidget(...a),mzSub:(...a)=>mzSub(...a)};
/* subtítulos en pedazos */
let mzSubQ=[], mzSubT=null;
function mzChunks(txt){ const words=txt.replace(/\s+/g," ").trim().split(" "); const out=[]; let cur=[];
  words.forEach(w=>{ cur.push(w); if(cur.length>=10||(/[.!?;:]$/.test(w)&&cur.length>=4)){ out.push(cur.join(" ")); cur=[]; } }); if(cur.length) out.push(cur.join(" ")); return out; }
function mzSub(txt,who){ const el=$("#mzSub"); if(!el) return; if(who==="user"){ el.innerHTML='<small>Tú</small> '+esc(txt); return; }
  clearTimeout(mzSubT); mzSubQ=mzChunks(txt); const next=()=>{ const s=$("#mzSub"); if(!s||!mzSubQ.length) return; const c=mzSubQ.shift(); s.innerHTML='<span>'+esc(c)+'</span>'; mzSubT=setTimeout(next,Math.max(1600,c.split(" ").length*400)); }; next(); }
function mzAnim(){ const fig=document.querySelector(".mzholo"); if(!fig){ mzRaf=null; return; } let v=0; try{ if(mzConv) v=mzConv.getOutputVolume(); }catch(e){}
  window.__mzv=Math.min(1,v*2.2); fig.style.setProperty("--v",window.__mzv.toFixed(3)); mzRaf=requestAnimationFrame(mzAnim); }
async function mzStop(){ if(mzConv){ const c=mzConv; mzConv=null; try{ await c.endSession(); }catch(e){} } }
function closeMozart(){ mzStop(); clearTimeout(mzSubT); cancelAnimationFrame(mzRaf); mzRaf=null; const o=$("#mozart"); if(o) o.remove(); }
function openMozart(intro){ closeMozart();
  document.body.insertAdjacentHTML("beforeend",'<div id="mozart" class="mzov" role="dialog" aria-modal="true" aria-label="Mozart, su concierge"><div class="mztop"><div><b>Mozart</b><small>Su concierge vienés</small></div><button type="button" class="chip" id="mzX">Cerrar</button></div>'+
   '<div class="mzholo idle"><div class="mzbeam"></div>'+window.MOZART_HOLO()+'<div class="mzscan"></div><div class="mzbase"></div></div>'+
   '<div class="mzstate" id="mzState">Toca para hablar con Mozart</div><div class="mzstage" id="mzStage"><p class="mzhint">Pregúntele lo que quiera del viaje: «¿Qué hacemos mañana?», «¿A qué hora sale el vuelo?», «¿Dónde comemos kosher?»</p></div><div class="mzhist" id="mzHist"></div><div class="mzsub" id="mzSub" aria-live="polite"></div>'+
   '<div class="mzbar"><button type="button" class="chip pri" id="mzGo">Hablar con Mozart</button><button type="button" class="chip mzmute" id="mzMute" hidden aria-pressed="false">Silenciar mi micrófono</button><input id="mzIn" placeholder="O escríbele aquí…" enterkeyhint="send"></div></div>');
  $("#mzX").addEventListener("click",closeMozart);
  if(mzHist.length) mzShow(mzHist.length-1);
  window.__mzv=0; MZ_ORB.start(document.querySelector(".mzgl"),document.querySelector(".mzorb"),()=>window.__mzv||0,()=>document.querySelector(".mzholo.talk")?"talk":"idle");
  const holo=document.querySelector(".mzholo"), st=$("#mzState"), go=$("#mzGo"), log=$("#mzLog");
  const start=async(text)=>{ go.disabled=true; st.textContent="Mozart afina su violín…";
    try{ if(!elLib) elLib=await import("https://cdn.jsdelivr.net/npm/@elevenlabs/client@1.39.0/+esm");
      await navigator.mediaDevices.getUserMedia({audio:true});
      mzConv=await elLib.Conversation.startSession({agentId:MZ_AGENT, connectionType:"webrtc",
        dynamicVariables:{nombre:me?TRAVELERS[me].name:"viajero", grupo:me?(TRAVELERS[me].role==="tour"?"Theo y For (tour)":"Salo y Areli (congreso)"):"los cuatro", hoy:mzHoy(), votos:mzVotos()},
        clientTools:{ mostrar_widget:({tipo,clave})=>{ mzWidget(tipo,clave); return "mostrado"; } },
        onMessage:m=>{ if(!m||!m.message) return; try{ if(m.role==="user"&&window.NUBE) NUBE.ev("mozart",String(m.message).slice(0,400)); }catch(e){} mzSub(m.message,m.role==="user"?"user":"agent"); },
        onModeChange:m=>{ holo.classList.toggle("talk",m.mode==="speaking"); holo.classList.remove("idle"); st.textContent=m.mode==="speaking"?"Mozart está hablando…":(mzMuted?"Micrófono en silencio · escríbale o actívelo":"Mozart le escucha…"); },
        onDisconnect:()=>{ mzConv=null; mzMuted=false; if(go.isConnected){ const mb=$("#mzMute"); mb.hidden=true; mb.setAttribute("aria-pressed","false"); mb.textContent="Silenciar mi micrófono"; go.textContent="Hablar con Mozart"; holo.classList.add("idle"); holo.classList.remove("talk"); st.textContent="Toca para hablar con Mozart"; } },
        onError:()=>{ st.textContent="Se cayó la conexión. Intente otra vez."; } });
      go.textContent="Terminar"; $("#mzMute").hidden=false; st.textContent="Mozart le escucha…"; if(!mzRaf) mzAnim();
      if(text) setTimeout(()=>{ try{ mzConv&&mzConv.sendUserMessage(text); }catch(e){} },900);
    }catch(e){ mzConv=null; st.textContent=e&&e.name==="NotAllowedError"?"Permita el micrófono para hablar con Mozart.":"No se pudo conectar. Revise su internet."; }
    go.disabled=false; };
  go.addEventListener("click",()=>{ if(mzConv){ mzStop(); } else start(); });
  $("#mzMute").addEventListener("click",e=>{ mzMuted=!mzMuted; try{ mzConv&&mzConv.setMicMuted(mzMuted); }catch(err){} const b=e.currentTarget; b.setAttribute("aria-pressed",mzMuted); b.textContent=mzMuted?"Activar mi micrófono":"Silenciar mi micrófono"; holo.classList.toggle("muted",mzMuted); if(!holo.classList.contains("talk")) st.textContent=mzMuted?"Micrófono en silencio · escríbale o actívelo":"Mozart le escucha…"; });
  $("#mzIn").addEventListener("keydown",e=>{ if(e.key!=="Enter") return; const q=e.target.value.trim(); if(!q) return; e.target.value=""; try{ window.NUBE&&NUBE.ev("mozart",q.slice(0,400)); }catch(e){} if(mzConv){ try{ mzConv.sendUserMessage(q); }catch(err){} } else start(q); });
  if(intro) start(intro);
}
(function(){ const b=document.getElementById("mzNav"); if(!b) return; b.addEventListener("click",()=>openMozart());
  const cv=b.querySelector("canvas"), x=cv.getContext("2d"), W=cv.width, c=W/2, R=W*.34, P=[]; for(let i=0;i<340;i++){ const y=1-2*(i+.5)/340, r=Math.sqrt(1-y*y), th=i*2.399963; P.push([Math.cos(th)*r,y,Math.sin(th)*r,Math.random()]); }
  const t0=performance.now(); (function fr(now){ const t=(now-t0)/1000; if(!document.hidden&&!document.querySelector(".mzov")){ x.clearRect(0,0,W,W); const a=t*.5, ca=Math.cos(a), sa=Math.sin(a), br=1+Math.sin(t*1.7)*.05; x.globalCompositeOperation="lighter";
    for(const q of P){ const X=q[0]*ca+q[2]*sa, Z=-q[0]*sa+q[2]*ca, Y=q[1]*.95-Z*.3, d=(Z+1)/2, pk=q[3]<.35; x.fillStyle=pk?"rgba(255,180,212,"+(.25+d*.7)+")":"rgba(226,228,236,"+(.2+d*.7)+")"; x.beginPath(); x.arc(c+X*R*br,c+Y*R*br,1+d*1.6,0,6.283); x.fill(); }
    x.globalCompositeOperation="source-over"; } requestAnimationFrame(fr); })(t0); })();

/* ---------- Minueto de bienvenida (sintetizado en el navegador) ---------- */
const MINUET=(()=>{ const N={D3:146.83,G3:196,A3:220,B3:246.94,C4:261.63,D4:293.66,E4:329.63,"F#4":369.99,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,"F#5":739.99,G5:783.99};
  const A=[["D5",1],["G4",.5],["A4",.5],["B4",.5],["C5",.5],["D5",1],["G4",1],["G4",1],["E5",1],["C5",.5],["D5",.5],["E5",.5],["F#5",.5],["G5",1],["G4",1],["G4",1],["C5",1],["D5",.5],["C5",.5],["B4",.5],["A4",.5],["B4",1],["C5",.5],["B4",.5],["A4",.5],["G4",.5]];
  const mel=[...A,["F#4",1],["G4",.5],["A4",.5],["B4",.5],["G4",.5],["A4",3],...A,["A4",1],["B4",.5],["A4",.5],["G4",.5],["F#4",.5],["G4",3]].map(([n,d])=>[N[n],d]);
  const bar=["G3","B3","C4","B3","A3","G3","D4","D3"], bass=[...bar,...bar.slice(0,6),"D4","G3"].map(n=>[N[n],3]);
  let ctx=null, playing=false, timers=[];
  function pluck(f,t,dur,vol,type){ const o=ctx.createOscillator(), g=ctx.createGain(), fl=ctx.createBiquadFilter(); o.type=type; o.frequency.value=f; fl.type="lowpass"; fl.frequency.value=2600;
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.008); g.gain.exponentialRampToValueAtTime(.0008,t+Math.max(.25,dur*1.6)); o.connect(fl).connect(g).connect(ctx.destination); o.start(t); o.stop(t+dur*1.7+.05); }
  function once(t0){ const q=.5; let t=t0; mel.forEach(([f,d])=>{ pluck(f,t,d*q,.16,"sawtooth"); pluck(f*2,t,d*q,.03,"triangle"); t+=d*q; }); let tb=t0; bass.forEach(([f,d])=>{ pluck(f,tb,1.2,.12,"triangle"); tb+=d*q; }); return t-t0; }
  function loop(){ if(!playing) return; const len=once(ctx.currentTime+.05); timers.push(setTimeout(loop,(len+1.2)*1000)); }
  return { start(){ if(playing) return; try{ ctx=ctx||new (window.AudioContext||window.webkitAudioContext)(); ctx.resume(); playing=true; loop(); }catch(e){} },
    stop(){ playing=false; timers.forEach(clearTimeout); timers=[]; try{ ctx&&ctx.suspend(); }catch(e){} }, get on(){ return playing; } };
})();

/* ---------- puente con la nube ---------- */
async function openGroupBreels(){
  $("#layer").innerHTML='<div class="mzgal"><div class="mztop" style="padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 8px"><div><b>B-Reels del grupo</b><small>Los cuatro viajeros</small></div><button type="button" class="chip mzgx">Cerrar</button></div><div class="grpgal" id="grpGal"><p class="sub" style="padding:14px">Cargando…</p></div></div>';
  $("#layer .mzgx").addEventListener("click",()=>{ $("#layer").innerHTML=""; });
  let list=[]; try{ list=await NUBE.groupPhotos(); }catch(e){}
  const g=$("#grpGal"); if(!g) return; if(!list.length){ g.innerHTML='<p class="sub" style="padding:14px">Todavía nadie ha subido B-Reels.</p>'; return; } g.innerHTML="";
  for(const it of list){ if(!TRAVELERS[it.who]) continue; const f=document.createElement("figure"); const b=BR.find(x=>brId(x)===it.id); f.innerHTML='<div class="grpimg"></div><figcaption>'+avatar(it.who,22)+' <b>'+esc(TRAVELERS[it.who].name)+'</b> · '+esc(b?brPlace(b):"")+(it.meta&&it.meta.onTime?' · a tiempo':'')+'</figcaption>'; g.appendChild(f);
    NUBE.photoData(it.who,it.id).then(d=>{ if(d) f.querySelector(".grpimg").style.backgroundImage='url("'+d+'")'; }).catch(()=>{}); } }
window.__app={
  enterCloud(k){ if(!TRAVELERS[k]) return; if(me!==k||!$("#welcome").hidden){ me=k; ls.set("me",k); $("#welcome").hidden=true; try{ MINUET.stop(); }catch(e){} sel=null; header(); renderAll(); } },
  mergeVotes(o){ for(const [k,v] of Object.entries(o)) if(k!==me) votes[k]=v; if((location.hash||"").slice(1)==="votar") renderVotes(); }
};
window.avatar=avatar; window.TRAVELERS=TRAVELERS;

/* ---------- arranque ---------- */
try{ speechSynthesis.getVoices(); }catch(e){}
const nubeWho=(()=>{ try{ return localStorage.getItem("vb27.nube.who"); }catch(e){ return null; } })(), inUrl=/[?&](inv|oobCode)=/.test(location.search);
if(inUrl){ renderAll(); }
else if(nubeWho&&TRAVELERS[nubeWho]){ me=nubeWho; header(); renderAll(); }
else if(me&&TRAVELERS[me]&&ls.get("pin."+me,null)){ header(); renderAll(); } else { renderAll(); welcome(); }
})();
