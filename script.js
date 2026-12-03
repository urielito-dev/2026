/* ===== PERSONALIZA AQUÍ ===== */
const CFG={
  nombre:"Mi amor",
  fecha:new Date(2026,11,24,0,0,0), // 24 de diciembre de 2026, 00:00 (hora del dispositivo)
  planetas:[
    {n:"Mercurio",c:"#b7a99a",s:4,t:7,m:"El más pequeño, como lo rápido que me haces sonreír."},
    {n:"Venus",c:"#e8c27a",s:7,t:11,m:"Escribe aquí algo que amas de ella."},
    {n:"Tierra",c:"#4f9bff",s:7.5,t:15,m:"Aquí estás tú. Y aquí quiero estar yo, a tu lado."},
    {n:"Marte",c:"#d9644a",s:5.5,t:20,m:"Un recuerdo que guardo de nosotros."},
    {n:"Júpiter",c:"#d8a77a",s:13,t:28,m:"Te quiero más grande que este planeta."},
    {n:"Saturno",c:"#e6d29a",s:11,t:38,anillo:1,m:"Un plan que quiero hacer contigo."},
    {n:"Urano",c:"#8fe0e6",s:8,t:50,m:"Mi deseo para tu nuevo año."},
    {n:"Neptuno",c:"#5f7dff",s:8,t:62,m:"Ninguna distancia es tan grande como lo que siento por ti."}
  ]
};
/* ============================ */
const $=q=>document.querySelector(q),pad=n=>String(n).padStart(2,"0");
const stages=[...document.querySelectorAll(".st")];
const show=id=>stages.forEach(s=>s.classList.toggle("on",s.id===id));
$("#hb").textContent="Feliz cumpleaños, "+CFG.nombre;

/* 1. cuenta regresiva (toca el título 5 veces para saltarla y probar) */
let tick,taps=0;
function upd(){
  const d=CFG.fecha-Date.now();
  if(d<=0){clearInterval(tick);show("s-letter");return}
  const s=Math.floor(d/1000);
  $("#d").textContent=Math.floor(s/86400);
  $("#h").textContent=pad(Math.floor(s%86400/3600));
  $("#m").textContent=pad(Math.floor(s%3600/60));
  $("#s").textContent=pad(s%60);
}
upd();tick=setInterval(upd,1000);
$("#ttl").onclick=()=>{if(++taps>=5){clearInterval(tick);show("s-letter")}};

/* 2. carta */
$("#close").onclick=()=>{$(".paper").classList.add("away");setTimeout(()=>show("s-cake"),900)};

/* 3. pastel */
const cols=["#ff5d8f","#5dc7ff","#ffd35d","#8dff7a","#c08bff"];
let left=cols.length;
$("#cake").innerHTML=
 '<ellipse cx="150" cy="262" rx="135" ry="14" fill="#cfc8e8"/>'+
 '<rect x="45" y="190" width="210" height="68" rx="10" fill="#ff9ec7"/>'+
 '<rect x="78" y="135" width="144" height="58" rx="10" fill="#ffc2dc"/>'+
 '<path d="M78 148q12 16 24 0t24 0 24 0 24 0 24 0 24 0v-13H78z" fill="#fff5fa"/>'+
 '<path d="M45 205q17 18 35 0t35 0 35 0 35 0 35 0 35 0v-15H45z" fill="#fff0f6"/>'+
 cols.map((c,i)=>{const x=100+i*25;return `<g class="cd"><rect x="${x-16}" y="55" width="32" height="85" fill="transparent"/><rect x="${x-4}" y="98" width="8" height="38" rx="2" fill="${c}"/><circle class="sm" cx="${x}" cy="92" r="6"/><path class="fl" d="M${x} 72c8 8 8 16 0 22-8-6-8-14 0-22z" fill="#ffc94d"/></g>`}).join("");
const cds=[...document.querySelectorAll(".cd")];
function out(g){
  if(g.classList.contains("off"))return;
  g.classList.add("off");
  if(--left===0)setTimeout(oscuro,2000); // dura lo mismo que la animación del humo
}
cds.forEach(g=>g.onclick=()=>out(g));
$("#blow").onclick=()=>cds.forEach(g=>out(g));
function oscuro(){
  stages.forEach(s=>s.style.transition="none"); // corte instantáneo a negro
  show("");
  setTimeout(()=>stages.forEach(s=>s.style.transition=""),100);
  setTimeout(()=>{show("s-warp");warp()},1800);
}

/* 4. viaje por el espacio (4.5 s) */
function warp(){
  const c=$("#warp"),x=c.getContext("2d");
  const w=c.width=innerWidth,h=c.height=innerHeight,cx=w/2,cy=h/2;
  const mk=()=>({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()*.9+.1});
  const S=Array.from({length:450},mk),t0=performance.now();
  (function f(t){
    const e=t-t0;
    if(e>4500){show("s-solar");solar();return}
    x.fillStyle="rgba(0,0,0,.32)";x.fillRect(0,0,w,h);
    const v=.004+Math.min(e/3500,1)*.03;
    for(const s of S){
      const pz=s.z;s.z-=v;
      if(s.z<=.02){Object.assign(s,mk());s.z=1;continue}
      const k=Math.min(w,h)*.5;
      x.strokeStyle=`hsl(${210+s.x*30},90%,${70+(1-s.z)*30}%)`;
      x.lineWidth=Math.max(.6,1.6/s.z*.6);
      x.beginPath();x.moveTo(cx+s.x/pz*k,cy+s.y/pz*k);x.lineTo(cx+s.x/s.z*k,cy+s.y/s.z*k);x.stroke();
    }
    requestAnimationFrame(f);
  })(t0);
}

/* 5. sistema solar interactivo */
function solar(){
  const c=$("#sol"),x=c.getContext("2d"),dpr=devicePixelRatio||1;
  let w,h;
  const fit=()=>{w=innerWidth;h=innerHeight;c.width=w*dpr;c.height=h*dpr;x.setTransform(dpr,0,0,dpr,0,0)};
  fit();addEventListener("resize",fit);
  const bg=Array.from({length:170},()=>[Math.random(),Math.random(),Math.random()*1.3+.2]);
  const P=CFG.planetas.map(p=>({...p,a:Math.random()*6.28,px:0,py:0}));
  let sel=null,last=performance.now();
  const info=$("#info");
  function pick(e){
    let best=null,bd=1e9;
    for(const p of P){const d=Math.hypot(e.clientX-p.px,e.clientY-p.py);if(d<bd){bd=d;best=p}}
    return bd<(best?best.rs+18:0)?best:null;
  }
  c.onpointerdown=e=>{
    sel=pick(e);
    info.classList.toggle("on",!!sel);
    if(sel){$("#pn").textContent=sel.n;$("#pm").textContent=sel.m}
  };
  c.onpointermove=e=>{c.style.cursor=pick(e)?"pointer":"default"};
  (function f(t){
    const dt=Math.min((t-last)/1000,.1);last=t;
    const m=Math.min(w,h),cx=w/2,cy=h/2+m*.03,r0=m*.14,r1=m*.45,sun=m*.065,k=Math.max(.8,m/420);
    const sp=(+$("#spd").value)*(sel?.15:1);
    x.fillStyle="#04050f";x.fillRect(0,0,w,h);
    for(const b of bg){x.fillStyle=`rgba(255,255,255,${.3+b[2]*.3})`;x.fillRect(b[0]*w,b[1]*h,b[2],b[2])}
    const g=x.createRadialGradient(cx,cy,0,cx,cy,sun*2.6);
    g.addColorStop(0,"#fff6c8");g.addColorStop(.35,"#ffb93d");g.addColorStop(1,"rgba(255,140,40,0)");
    x.fillStyle=g;x.beginPath();x.arc(cx,cy,sun*2.6,0,6.283);x.fill();
    P.forEach((p,i)=>{
      const r=r0+i*(r1-r0)/(P.length-1);
      x.strokeStyle="rgba(255,255,255,.12)";x.lineWidth=1;x.beginPath();x.arc(cx,cy,r,0,6.283);x.stroke();
      p.a+=dt*sp*6.283/p.t;
      p.px=cx+Math.cos(p.a)*r;p.py=cy+Math.sin(p.a)*r;p.rs=p.s*k;
      if(p.anillo){x.strokeStyle="rgba(230,210,154,.7)";x.lineWidth=2;x.beginPath();x.ellipse(p.px,p.py,p.rs*1.9,p.rs*.6,-.4,0,6.283);x.stroke()}
      const pg=x.createRadialGradient(p.px-p.rs*.3,p.py-p.rs*.3,0,p.px,p.py,p.rs);
      pg.addColorStop(0,"#fff");pg.addColorStop(.25,p.c);pg.addColorStop(1,"#000");
      x.fillStyle=pg;x.beginPath();x.arc(p.px,p.py,p.rs,0,6.283);x.fill();
      if(p===sel){x.strokeStyle="#ffd27a";x.lineWidth=2;x.beginPath();x.arc(p.px,p.py,p.rs+7,0,6.283);x.stroke()}
    });
    requestAnimationFrame(f);
  })(last);
}
