import{r as g,j as e}from"./design-preview-C-9K09D0.js";import{d as M}from"./drix-logo-white-DpQ1qzAK.js";import{s as L,a as C,P as w}from"./fiction-YdxGwteZ.js";const z={data_intelligence:"Dados",ai_analytics:"IA",process_automation:"Automação",digital_risk:"Risco",digital_leadership:"Liderança",digital_mindset:"Mentalidade Digital"},R={digital_leader:"Líder",digital_accelerator:"Acelerador",digital_structured:"Estruturado",digital_transitional:"Transição",digital_risk:"Risco"},D=["digital_leader","digital_accelerator","digital_structured","digital_transitional","digital_risk"],P=[{id:"data_intelligence",x:16,y:58},{id:"ai_analytics",x:34,y:24},{id:"process_automation",x:52,y:46},{id:"digital_risk",x:72,y:20},{id:"digital_leadership",x:86,y:56},{id:"digital_mindset",x:46,y:78}],G=[["data_intelligence","ai_analytics"],["ai_analytics","process_automation"],["process_automation","digital_risk"],["process_automation","digital_mindset"],["data_intelligence","digital_mindset"],["digital_risk","digital_leadership"],["digital_mindset","digital_leadership"],["ai_analytics","digital_risk"]],F=[["nota","Nota"],["classes","Classes"],["gap","Gap"],["pilares","Pilares"],["campo","Campo"],["pessoas","Pessoas"],["areas","Áreas"],["apendice","Apêndice"]];function k(a,o,c=1600){const x=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,[f,m]=g.useState(()=>x?a:0);return g.useEffect(()=>{const p=()=>m(a);if(window.addEventListener("beforeprint",p),window.matchMedia("(prefers-reduced-motion: reduce)").matches)return p(),()=>window.removeEventListener("beforeprint",p);if(!o)return()=>window.removeEventListener("beforeprint",p);const h=performance.now();let l=0;const d=s=>{const u=Math.min(1,(s-h)/c),v=1-Math.pow(1-u,3);m(Math.round(a*v)),u<1&&(l=requestAnimationFrame(d))};return l=requestAnimationFrame(d),()=>{cancelAnimationFrame(l),window.removeEventListener("beforeprint",p)}},[o,a,c]),f}function O(){const a=g.useRef(null);return g.useEffect(()=>{const o=a.current;if(!o)return;const c=o.getContext("2d");if(!c)return;const x=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let f=0;const m=Array.from({length:180},()=>({x:Math.random(),y:Math.random(),r:Math.random()<.08?1.8:.7,vx:(Math.random()-.5)*12e-5,vy:(Math.random()-.5)*8e-5})),p=()=>{const l=o.getBoundingClientRect(),d=Math.min(2,window.devicePixelRatio||1);o.width=l.width*d,o.height=l.height*d,c.setTransform(d,0,0,d,0,0)};p(),window.addEventListener("resize",p);const h=()=>{const l=o.clientWidth,d=o.clientHeight;c.clearRect(0,0,l,d),x||m.forEach(s=>{s.x+=s.vx,s.y+=s.vy,(s.x<0||s.x>1)&&(s.vx*=-1),(s.y<0||s.y>1)&&(s.vy*=-1)}),m.forEach(s=>{c.fillStyle=s.r>1?"rgba(111,182,233,0.9)":"rgba(244,241,234,0.5)",c.beginPath(),c.arc(s.x*l,s.y*d,s.r,0,Math.PI*2),c.fill()}),x||(f=requestAnimationFrame(h))};return h(),()=>{cancelAnimationFrame(f),window.removeEventListener("resize",p)}},[]),e.jsx("canvas",{ref:a,className:"conceito-canvas","aria-hidden":!0})}function B(a){return a>=85?"Líder":a>=70?"Acelerador":a>=55?"Estruturado":a>=40?"Transição":"Risco"}function W(){const a=g.useMemo(()=>{const i=new Map(L().map(t=>[t.id,t]));return C().map(t=>({r:t,p:i.get(t.participantId)})).filter(t=>t.p).sort((t,n)=>n.r.drfi-t.r.drfi)},[]),o=i=>Math.round(a.reduce((t,n)=>t+i(n),0)/a.length),c=o(i=>i.r.drfi),x=o(i=>i.r.declaredCapability),f=o(i=>i.r.appliedCapability),m=B(c),p=k(c,!0),[h,l]=g.useState({}),d=k(x,!!h.gap),s=k(f,!!h.gap),u=D.map(i=>({key:i,label:R[i],n:a.filter(t=>t.r.drfiClassification===i).length})),v=[...u].sort((i,t)=>t.n-i.n)[0],E=w.map(i=>({key:i,label:z[i],score:o(t=>{var n;return((n=t.r.pillarScores.find(r=>r.pillar===i))==null?void 0:n.score)||0})})),b=Object.fromEntries(P.map(i=>[i.id,i])),N=a.slice(0,3),_=[...a].reverse().slice(0,3),S=[...a.reduce((i,t)=>{const n=t.p.macroArea||"Sem área",r=i.get(n)||{key:n,n:0,sum:0};return r.n+=1,r.sum+=t.r.drfi,i.set(n,r),i},new Map).values()].map(i=>({...i,score:Math.round(i.sum/i.n)})).sort((i,t)=>t.score-i.score);return g.useEffect(()=>{const i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.documentElement.classList.toggle("conceito-motion",!i);const t=()=>{document.querySelectorAll("[data-reveal]").forEach(y=>y.classList.add("is-in")),l({classes:!0,gap:!0,sky:!0,campo:!0,pessoas:!0,areas:!0})};i&&t(),window.addEventListener("beforeprint",t);const n=document.querySelectorAll("[data-reveal]"),r=new IntersectionObserver(y=>{y.forEach(j=>{if(!j.isIntersecting)return;j.target.classList.add("is-in");const A=j.target.getAttribute("data-reveal")||"";A&&l(I=>({...I,[A]:!0}))})},{threshold:.28});return n.forEach(y=>r.observe(y)),()=>{r.disconnect(),window.removeEventListener("beforeprint",t)}},[]),e.jsxs("div",{className:"conceito",children:[e.jsxs("svg",{className:"conceito-grain","aria-hidden":!0,children:[e.jsx("filter",{id:"org-noise",children:e.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.85",numOctaves:"2",stitchTiles:"stitch"})}),e.jsx("rect",{width:"100%",height:"100%",filter:"url(#org-noise)"})]}),e.jsx("a",{className:"conceito-mark",href:"#nota","aria-label":"DRIX",children:e.jsx("img",{src:M,alt:"DRIX by FIND HR"})}),e.jsx("nav",{className:"conceito-index","aria-label":"Capítulos",children:F.map(([i,t])=>e.jsx("a",{href:`#${i}`,children:t},i))}),e.jsxs("header",{className:"conceito-hero",id:"nota",children:[e.jsx(O,{}),e.jsx("div",{className:"conceito-glow","aria-hidden":!0}),e.jsxs("div",{className:"conceito-hero-copy",children:[e.jsxs("h1",{className:"conceito-name",children:["Empresa",e.jsx("br",{}),"Exemplo"]}),e.jsxs("p",{className:"conceito-role",children:[a.length," executivos avaliados"]})]}),e.jsxs("div",{className:"conceito-instrument",children:[e.jsxs("svg",{className:"conceito-orbit",viewBox:"0 0 400 400","aria-hidden":!0,children:[e.jsx("defs",{children:e.jsx("path",{id:"org-orbit",d:"M200,200 m-158,0 a158,158 0 1,1 316,0 a158,158 0 1,1 -316,0"})}),e.jsx("text",{className:"conceito-orbit-text",children:e.jsx("textPath",{href:"#org-orbit",children:"DADOS · IA · RISCO · LIDERANÇA · MENTE · DADOS · IA · RISCO · LIDERANÇA · MENTE ·"})}),e.jsx("circle",{cx:"200",cy:"200",r:"118",fill:"none",stroke:"rgba(111,182,233,0.35)",strokeWidth:"1"})]}),e.jsxs("div",{className:"conceito-score-block",children:[e.jsx("div",{className:"conceito-score","aria-label":`DRIX ${c}`,children:p}),e.jsx("div",{className:"conceito-class",children:m})]})]})]}),e.jsxs("section",{className:"org-classes",id:"classes","data-reveal":"classes",children:[e.jsx("h2",{className:"conceito-name org-class-word",children:v.label}),e.jsxs("p",{className:"org-class-sentence",children:[v.n," das ",a.length," lideranças estão nesta faixa."]}),e.jsx("ul",{className:"org-band",children:u.map(i=>e.jsxs("li",{style:{opacity:i.n?.4+i.n/(v.n*2):.28},children:[e.jsx("span",{children:i.label}),e.jsx("em",{children:i.n})]},i.key))})]}),e.jsxs("section",{className:"conceito-gap",id:"gap","data-reveal":"gap",children:[e.jsxs("div",{className:"conceito-gap-declared",children:[e.jsx("div",{className:"conceito-giant",children:d}),e.jsx("div",{className:"conceito-giant-label",children:"declara"})]}),e.jsx("p",{className:"conceito-gap-sentence",children:"A empresa fala mais alto do que aplica. A distância é o trabalho."}),e.jsxs("div",{className:"conceito-gap-applied",children:[e.jsx("div",{className:"conceito-giant conceito-giant-dim",children:s}),e.jsx("div",{className:"conceito-giant-label",children:"aplica"})]})]}),e.jsxs("section",{className:"conceito-sky",id:"pilares","data-reveal":"sky",children:[e.jsx("h2",{className:"conceito-sky-title",children:"Seis pilares, uma figura."}),e.jsxs("svg",{className:"conceito-constellation",viewBox:"0 0 1000 720",role:"img","aria-label":"Constelação dos pilares da empresa",children:[G.map(([i,t])=>{const n=b[i],r=b[t];return e.jsx("line",{className:"conceito-link",x1:n.x*10,y1:n.y*6.6,x2:r.x*10,y2:r.y*6.6},`${i}-${t}`)}),E.map(i=>{const t=b[i.key];return e.jsxs("g",{children:[e.jsx("circle",{cx:t.x*10,cy:t.y*6.6,r:5+i.score/22,fill:"#6FB6E9"}),e.jsx("text",{x:t.x*10,y:t.y*6.6+34,textAnchor:"middle",className:"conceito-node-label",children:i.label}),e.jsx("text",{x:t.x*10,y:t.y*6.6+60,textAnchor:"middle",className:"conceito-node-score",children:i.score})]},i.key)})]})]}),e.jsxs("section",{className:"org-field",id:"campo","data-reveal":"campo",children:[e.jsx("h2",{className:"conceito-sky-title",children:"Cada ponto é uma pessoa."}),e.jsxs("svg",{className:"org-plot",viewBox:"0 0 1000 640",role:"img","aria-label":"Campo de pessoas por capacidade e mentalidade",children:[e.jsx("line",{x1:"80",y1:"560",x2:"940",y2:"560",stroke:"rgba(244,241,234,0.18)"}),e.jsx("line",{x1:"80",y1:"560",x2:"80",y2:"60",stroke:"rgba(244,241,234,0.18)"}),e.jsx("text",{x:"500",y:"610",textAnchor:"middle",className:"org-axis",children:"capacidade"}),e.jsx("text",{x:"36",y:"310",textAnchor:"middle",className:"org-axis",transform:"rotate(-90 36 310)",children:"mentalidade"}),a.map(i=>{const t=80+(.1*i.r.declaredCapability+.6*i.r.appliedCapability)/70*860,n=560-.3*i.r.digitalMindset/30*500,r=i===N[0]||_.includes(i);return e.jsxs("g",{children:[e.jsx("circle",{cx:t,cy:n,r:4+i.r.drfi/18,fill:i.r.drfi>=75?"#9fd4f5":i.r.drfi<50?"rgba(244,241,234,0.35)":"#6FB6E9"}),r&&e.jsx("text",{x:t+12,y:n-10,className:"org-dot-name",children:i.p.name.split(" ")[0]})]},i.p.id)})]})]}),e.jsxs("section",{className:"org-people",id:"pessoas","data-reveal":"pessoas",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"org-people-title",children:"Quem puxa"}),N.map(i=>e.jsxs("p",{className:"org-person",children:[e.jsx("span",{children:i.p.name}),e.jsx("em",{children:Math.round(i.r.drfi)})]},i.p.id))]}),e.jsxs("div",{className:"org-people-dim",children:[e.jsx("h2",{className:"org-people-title",children:"Quem pede cuidado"}),_.map(i=>e.jsxs("p",{className:"org-person",children:[e.jsx("span",{children:i.p.name}),e.jsx("em",{children:Math.round(i.r.drfi)})]},i.p.id))]})]}),e.jsxs("section",{className:"org-areas",id:"areas","data-reveal":"areas",children:[e.jsx("h2",{className:"conceito-sky-title",children:"Onde a nota mora."}),e.jsx("ol",{children:S.map((i,t)=>e.jsxs("li",{style:{marginLeft:`${t*4}vw`},children:[e.jsx("span",{children:i.score}),e.jsx("b",{children:i.key}),e.jsx("small",{children:i.n})]},i.key))})]}),e.jsxs("details",{className:"conceito-appendix",id:"apendice",children:[e.jsxs("summary",{children:["Apêndice · ",a.length," pessoas"]}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Pessoa"}),e.jsx("th",{children:"DRIX"}),e.jsx("th",{children:"Declara"}),e.jsx("th",{children:"Aplica"}),w.map(i=>e.jsx("th",{children:z[i]},i))]})}),e.jsx("tbody",{children:a.map(i=>e.jsxs("tr",{children:[e.jsxs("td",{children:[i.p.name,e.jsx("small",{children:i.p.role})]}),e.jsx("td",{children:Math.round(i.r.drfi)}),e.jsx("td",{children:Math.round(i.r.declaredCapability)}),e.jsx("td",{children:Math.round(i.r.appliedCapability)}),w.map(t=>{var n;return e.jsx("td",{children:Math.round(((n=i.r.pillarScores.find(r=>r.pillar===t))==null?void 0:n.score)||0)},t)})]},i.p.id))})]})]}),e.jsx("style",{children:q})]})}const q=`
.conceito { position: relative; min-height: 100vh; background: #050b14; color: #f4f1ea; font-family: Inter, system-ui, sans-serif; overflow-x: hidden; }
body:has(.conceito) { background: #050b14; }
.conceito-grain { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; opacity: 0.16; mix-blend-mode: overlay; z-index: 8; }
.conceito-mark { position: fixed; z-index: 9; top: 18px; left: 28px; }
.conceito-mark img { height: 64px; width: auto; display: block; }
.conceito-index {
  position: fixed; z-index: 9; left: 50%; bottom: 18px; transform: translateX(-50%);
  display: flex; flex-direction: row; gap: 16px;
  padding: 10px 16px; border-radius: 999px;
  background: rgba(5, 11, 20, 0.55); backdrop-filter: blur(14px);
  font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase;
}
.conceito-index a { color: rgba(244,241,234,0.42); text-decoration: none; }
.conceito-index a:hover, .conceito-index a:focus-visible { color: #f4f1ea; }
.conceito-hero {
  position: relative; min-height: 100vh; display: grid; grid-template-columns: 1.2fr 0.8fr;
  align-items: end; padding: 12vh 8vw 14vh 7vw; isolation: isolate;
}
.conceito-canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.conceito-glow {
  position: absolute; width: 62vw; height: 62vw; right: -8vw; top: -8vh; pointer-events: none;
  background: radial-gradient(circle at 40% 45%, rgba(111,182,233,0.5), rgba(21,59,115,0.12) 40%, transparent 70%);
}
.conceito-hero-copy, .conceito-instrument { position: relative; z-index: 1; }
.conceito-name {
  margin: 0; font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 300;
  font-size: 120px; letter-spacing: -0.065em; line-height: 0.84;
}
.conceito-role { margin: 22px 0 0; font-size: 18px; color: rgba(244,241,234,0.66); }
.conceito-instrument { justify-self: end; width: min(420px, 34vw); aspect-ratio: 1; display: grid; place-items: center; }
.conceito-orbit { position: absolute; inset: 0; width: 100%; height: 100%; animation: org-spin 90s linear infinite; }
.conceito-orbit-text { fill: rgba(214,232,248,0.9); font-family: 'Space Grotesk', sans-serif; font-size: 10px; letter-spacing: 2.4px; }
.conceito-score-block { text-align: center; }
.conceito-score {
  font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 300;
  font-size: clamp(120px, 12vw, 180px); letter-spacing: -0.07em; line-height: 0.8;
  font-variant-numeric: tabular-nums;
}
.conceito-class { margin-top: 14px; font-size: 12px; letter-spacing: 0.32em; text-transform: uppercase; }
.conceito-class::after { content: ''; display: block; width: 36px; height: 1px; margin: 12px auto 0; background: #d4af37; }
.org-classes { min-height: 100vh; padding: 18vh 8vw 12vh; }
.org-kicker-free { margin: 0 0 12px; color: rgba(244,241,234,0.55); letter-spacing: 0.18em; text-transform: uppercase; font-size: 13px; }
.org-class-word { font-size: clamp(72px, 10vw, 150px); }
.org-class-sentence { max-width: 22ch; font-size: 22px; color: rgba(244,241,234,0.72); }
.org-band { list-style: none; margin: 10vh 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 28px 48px; align-items: baseline; }
.org-band li { font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 300; font-size: 28px; letter-spacing: -0.04em; display: flex; gap: 10px; align-items: baseline; }
.org-band em { font-style: normal; font-size: 0.45em; }
.conceito-gap { min-height: 100vh; padding: 16vh 8vw; display: grid; grid-template-columns: 1fr 1fr; align-items: start; }
.conceito-gap-applied { align-self: end; text-align: right; }
.conceito-giant { font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 300; font-size: clamp(120px, 16vw, 240px); letter-spacing: -0.07em; line-height: 0.8; }
.conceito-giant-dim { color: rgba(244,241,234,0.42); }
.conceito-giant-label { margin-top: 8px; font-size: 13px; letter-spacing: 0.24em; text-transform: uppercase; color: rgba(244,241,234,0.5); }
.conceito-gap-sentence { grid-column: 1 / -1; max-width: 16ch; margin: 10vh 0 0 36%; font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 300; font-size: clamp(32px, 3.4vw, 52px); line-height: 1.05; letter-spacing: -0.04em; }
.conceito-sky { min-height: 100vh; padding: 12vh 6vw; display: grid; grid-template-columns: 0.7fr 1.3fr; align-items: center; gap: 4vw; }
.conceito-sky-title { margin: 0; max-width: 8ch; font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 300; font-size: clamp(48px, 5.5vw, 84px); letter-spacing: -0.05em; line-height: 0.92; }
.conceito-constellation, .org-plot { width: 100%; height: auto; }
.conceito-link { stroke: rgba(111,182,233,0.55); stroke-width: 1.25; }
html.conceito-motion .conceito-link { stroke-dasharray: 800; stroke-dashoffset: 800; }
html.conceito-motion .conceito-sky.is-in .conceito-link { stroke-dashoffset: 0; transition: stroke-dashoffset 2s cubic-bezier(.16,1,.3,1); }
.conceito-node-label, .conceito-node-score, .org-axis, .org-dot-name { fill: #f4f1ea; font-family: 'Space Grotesk', Inter, sans-serif; }
.conceito-node-label { font-size: 16px; }
.conceito-node-score { font-size: 26px; font-weight: 300; }
.org-axis { font-size: 14px; fill: rgba(244,241,234,0.45); letter-spacing: 0.14em; }
.org-dot-name { font-size: 14px; }
.org-field { min-height: 100vh; padding: 12vh 6vw; display: grid; grid-template-columns: 0.7fr 1.3fr; align-items: center; gap: 3vw; }
.org-people { min-height: 88vh; padding: 14vh 11vw 14vh 8vw; display: grid; grid-template-columns: 1fr 1fr; gap: 6vw; align-items: end; }
.org-people-title { margin: 0 0 28px; font-size: 13px; letter-spacing: 0.2em; text-transform: uppercase; color: rgba(244,241,234,0.5); font-weight: 500; }
.org-person { margin: 0 0 18px; display: flex; justify-content: space-between; gap: 18px; align-items: baseline; font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 300; font-size: clamp(28px, 3vw, 48px); letter-spacing: -0.04em; line-height: 1; }
.org-person em { font-style: normal; font-variant-numeric: tabular-nums; }
.org-people-dim { color: rgba(244,241,234,0.55); }
.org-areas { padding: 12vh 8vw 8vh; }
.org-areas ol { list-style: none; margin: 6vh 0 0; padding: 0; display: grid; gap: 18px; }
.org-areas li { display: flex; gap: 22px; align-items: baseline; }
.org-areas span { font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 300; font-size: clamp(48px, 6vw, 88px); letter-spacing: -0.06em; line-height: 0.9; font-variant-numeric: tabular-nums; }
.org-areas b { font-weight: 400; font-size: 28px; }
.org-areas small { color: rgba(244,241,234,0.45); font-size: 14px; }
.conceito-appendix { padding: 10vh 8vw 18vh; }
.conceito-appendix summary { cursor: pointer; list-style: none; font-family: 'Space Grotesk', Inter, sans-serif; font-weight: 300; font-size: clamp(40px, 5vw, 72px); letter-spacing: -0.05em; }
.conceito-appendix summary::-webkit-details-marker { display: none; }
.conceito-appendix table { width: 100%; margin-top: 36px; border-collapse: collapse; font-size: 14px; font-variant-numeric: tabular-nums; }
.conceito-appendix th, .conceito-appendix td { text-align: left; padding: 10px 8px 10px 0; border-bottom: 1px solid rgba(244,241,234,0.12); vertical-align: baseline; }
.conceito-appendix th { color: rgba(244,241,234,0.45); font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; font-weight: 500; }
.conceito-appendix small { display: block; color: rgba(244,241,234,0.45); font-size: 12px; }
html.conceito-motion [data-reveal] { opacity: 0; transform: translateY(24px); }
html.conceito-motion [data-reveal].is-in { opacity: 1; transform: none; transition: opacity .9s ease, transform .9s cubic-bezier(.16,1,.3,1); }
@keyframes org-spin { to { transform: rotate(360deg); } }
@media (max-width: 800px) {
  .conceito-mark img { height: 44px; }
  .conceito-mark { left: 16px; top: 12px; }
  .conceito-index { left: 12px; right: 12px; bottom: 10px; transform: none; overflow-x: auto; justify-content: flex-start; }
  .conceito-hero, .conceito-gap, .conceito-sky, .org-field, .org-people { grid-template-columns: 1fr; padding: 18vh 22px 14vh; min-height: auto; }
  .conceito-hero { min-height: 100vh; }
  .conceito-name { font-size: 64px; }
  .conceito-instrument { width: min(280px, 78vw); justify-self: start; margin-top: 4vh; }
  .conceito-gap-sentence { margin-left: 0; }
  .conceito-gap-applied { text-align: left; }
}
@media (prefers-reduced-motion: reduce), (scripting: none), print {
  .conceito-orbit { animation: none; }
  [data-reveal] { opacity: 1 !important; transform: none !important; }
  .conceito-link { stroke-dashoffset: 0 !important; }
}
`;export{W as default};
