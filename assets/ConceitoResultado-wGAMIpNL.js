import{r as p,j as e}from"./design-preview-DGR2JvpQ.js";import{d as b}from"./drix-logo-white-DpQ1qzAK.js";const x=[{id:"dados",label:"Dados",score:64,x:18,y:62},{id:"ia",label:"IA",score:58,x:36,y:28},{id:"auto",label:"Automação",score:76,x:54,y:48},{id:"risco",label:"Risco",score:61,x:74,y:22},{id:"lider",label:"Liderança",score:70,x:86,y:58},{id:"mente",label:"Mentalidade Digital",score:68,x:48,y:78}],w=[["dados","ia"],["ia","auto"],["auto","risco"],["auto","mente"],["dados","mente"],["risco","lider"],["mente","lider"],["ia","risco"]],y=[["Queda de Performance",72],["Implementação de IA",64],["Automação de Processo",81],["Parceria Tecnológica",58],["Resistência à Transformação",70],["Abertura à Inovação",66],["Tolerância à Ambiguidade",74],["Adaptabilidade Tecnológica",61],["Aprendizado Contínuo",69],["Orientação à Experimentação",77]];function g(r,c,a=1600){const m=typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,[h,d]=p.useState(()=>m?r:0);return p.useEffect(()=>{const s=()=>d(r);if(window.addEventListener("beforeprint",s),window.matchMedia("(prefers-reduced-motion: reduce)").matches)return s(),()=>window.removeEventListener("beforeprint",s);if(!c)return()=>window.removeEventListener("beforeprint",s);const t=performance.now();let o=0;const n=i=>{const l=Math.min(1,(i-t)/a),f=1-Math.pow(1-l,3);d(Math.round(r*f)),l<1&&(o=requestAnimationFrame(n))};return o=requestAnimationFrame(n),()=>{cancelAnimationFrame(o),window.removeEventListener("beforeprint",s)}},[c,r,a]),h}function j(){const r=p.useRef(null);return p.useEffect(()=>{const c=r.current;if(!c)return;const a=c.getContext("2d");if(!a)return;const m=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let h=0;const d=Array.from({length:220},()=>({x:Math.random(),y:Math.random(),r:Math.random()<.08?1.8:.7,vx:(Math.random()-.5)*12e-5,vy:(Math.random()-.5)*8e-5})),s=()=>{const o=c.getBoundingClientRect(),n=Math.min(2,window.devicePixelRatio||1);c.width=o.width*n,c.height=o.height*n,a.setTransform(n,0,0,n,0,0)};s(),window.addEventListener("resize",s);const t=()=>{const o=c.clientWidth,n=c.clientHeight;a.clearRect(0,0,o,n),m||d.forEach(i=>{i.x+=i.vx,i.y+=i.vy,(i.x<0||i.x>1)&&(i.vx*=-1),(i.y<0||i.y>1)&&(i.vy*=-1)}),d.forEach(i=>{a.fillStyle=i.r>1?"rgba(111,182,233,0.9)":"rgba(244,241,234,0.55)",a.beginPath(),a.arc(i.x*o,i.y*n,i.r,0,Math.PI*2),a.fill()}),m||(h=requestAnimationFrame(t))};return t(),()=>{cancelAnimationFrame(h),window.removeEventListener("resize",s)}},[]),e.jsx("canvas",{ref:r,className:"conceito-canvas","aria-hidden":!0})}function A(){const r=p.useRef(null),[c,a]=p.useState({}),m=g(68,!0,1800),h=g(80,!!c.gap,1400),d=g(60,!!c.gap,1700);p.useEffect(()=>{const t=window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.documentElement.classList.toggle("conceito-motion",!t);const o=()=>{document.querySelectorAll("[data-reveal]").forEach(l=>l.classList.add("is-in")),a({gap:!0,arch:!0,sky:!0,cases:!0,recs:!0})};t&&o(),window.addEventListener("beforeprint",o);const n=document.querySelectorAll("[data-reveal]"),i=new IntersectionObserver(l=>{l.forEach(f=>{if(!f.isIntersecting)return;const u=f.target.getAttribute("data-reveal")||"";f.target.classList.add("is-in"),u&&a(v=>({...v,[u]:!0}))})},{threshold:.28});return n.forEach(l=>i.observe(l)),()=>{i.disconnect(),window.removeEventListener("beforeprint",o)}},[]);const s=Object.fromEntries(x.map(t=>[t.id,t]));return e.jsxs("div",{className:"conceito",children:[e.jsxs("svg",{className:"conceito-grain","aria-hidden":!0,children:[e.jsx("filter",{id:"conceito-noise",children:e.jsx("feTurbulence",{type:"fractalNoise",baseFrequency:"0.85",numOctaves:"2",stitchTiles:"stitch"})}),e.jsx("rect",{width:"100%",height:"100%",filter:"url(#conceito-noise)"})]}),e.jsx("a",{className:"conceito-mark",href:"#helena","aria-label":"DRIX",children:e.jsx("img",{src:b,alt:"DRIX by FIND HR"})}),e.jsx("nav",{className:"conceito-pill","aria-label":"Relatório",children:e.jsx("span",{children:"Empresa Exemplo"})}),e.jsxs("header",{className:"conceito-hero",id:"helena",ref:r,children:[e.jsx(j,{}),e.jsx("div",{className:"conceito-glow","aria-hidden":!0}),e.jsxs("div",{className:"conceito-hero-copy",children:[e.jsxs("h1",{className:"conceito-name",children:["Helena",e.jsx("br",{}),"Vasconcelos"]}),e.jsx("p",{className:"conceito-role",children:"Diretora de Operações"})]}),e.jsxs("div",{className:"conceito-instrument",children:[e.jsxs("svg",{className:"conceito-orbit",viewBox:"0 0 400 400","aria-hidden":!0,children:[e.jsx("defs",{children:e.jsx("path",{id:"conceito-orbit-path",d:"M200,200 m-158,0 a158,158 0 1,1 316,0 a158,158 0 1,1 -316,0"})}),e.jsx("text",{className:"conceito-orbit-text",children:e.jsx("textPath",{href:"#conceito-orbit-path",children:"DADOS · IA · RISCO · LIDERANÇA · MENTE · DADOS · IA · RISCO · LIDERANÇA · MENTE ·"})}),e.jsx("circle",{cx:"200",cy:"200",r:"118",fill:"none",stroke:"rgba(111,182,233,0.35)",strokeWidth:"1"}),Array.from({length:48}).map((t,o)=>{const n=o/48*Math.PI*2,i=118;return e.jsx("circle",{cx:200+Math.cos(n)*i,cy:200+Math.sin(n)*i,r:o%8===0?2.2:1,fill:"#6FB6E9"},o)})]}),e.jsxs("div",{className:"conceito-score-block",children:[e.jsx("div",{className:"conceito-score","aria-label":"Índice DRIX 68",children:m}),e.jsx("div",{className:"conceito-class",children:"Estruturado"})]})]})]}),e.jsxs("section",{className:"conceito-gap","data-reveal":"gap",children:[e.jsxs("div",{className:"conceito-gap-declared",children:[e.jsx("div",{className:"conceito-giant",children:h}),e.jsx("div",{className:"conceito-giant-label",children:"declara"})]}),e.jsx("p",{className:"conceito-gap-sentence",children:"Vinte pontos separam o que ela afirma do que os cases mostram."}),e.jsxs("div",{className:"conceito-gap-applied",children:[e.jsx("div",{className:"conceito-giant conceito-giant-dim",children:d}),e.jsx("div",{className:"conceito-giant-label",children:"aplica"})]})]}),e.jsxs("section",{className:"conceito-chapter","data-reveal":"arch",children:[e.jsx("p",{className:"conceito-index",children:"01"}),e.jsx("blockquote",{className:"conceito-quote",children:"Cobra evidência antes de mudar o processo."}),e.jsxs("div",{className:"conceito-aside",children:[e.jsx("p",{children:"Abre espaço para um piloto e segura a escala até ver o dono do risco."}),e.jsx("p",{children:"Confia mais no time próximo do que no número que chega de outra diretoria."}),e.jsx("p",{children:"O salto é levar a mesma régua para a IA."})]})]}),e.jsxs("section",{className:"conceito-sky","data-reveal":"sky",children:[e.jsx("h2",{className:"conceito-sky-title",children:"Seis pilares, uma figura."}),e.jsxs("svg",{className:"conceito-constellation",viewBox:"0 0 1000 680",role:"img","aria-label":"Constelação dos seis pilares",children:[w.map(([t,o])=>{const n=s[t],i=s[o];return e.jsx("line",{className:"conceito-link",x1:n.x*10,y1:n.y*6.4,x2:i.x*10,y2:i.y*6.4},`${t}-${o}`)}),x.map(t=>e.jsxs("g",{className:"conceito-node",children:[e.jsx("circle",{cx:t.x*10,cy:t.y*6.4,r:5+t.score/22}),e.jsx("text",{x:t.x*10,y:t.y*6.4+36,textAnchor:"middle",className:"conceito-node-label",children:t.label}),e.jsx("text",{x:t.x*10,y:t.y*6.4+62,textAnchor:"middle",className:"conceito-node-score",children:t.score})]},t.id))]})]}),e.jsxs("section",{className:"conceito-cases","data-reveal":"cases",children:[e.jsx("h2",{className:"conceito-cases-title",children:"Dez cases."}),e.jsx("ol",{children:y.map(([t,o],n)=>e.jsxs("li",{children:[e.jsx("span",{className:"conceito-case-i",children:String(n+1).padStart(2,"0")}),e.jsx("span",{className:"conceito-case-name",children:t}),e.jsx("span",{className:"conceito-case-track","aria-hidden":!0,children:e.jsx("span",{style:{width:`${o}%`}})}),e.jsx("span",{className:"conceito-case-n",children:o})]},t))})]}),e.jsxs("section",{className:"conceito-recs","data-reveal":"recs",children:[e.jsx("p",{className:"conceito-recs-line",children:"Escolher um processo e medir o antes e o depois."}),e.jsx("p",{className:"conceito-recs-line conceito-recs-line-2",children:"Publicar a regra de quando confiar na IA e quando parar."})]}),e.jsxs("details",{className:"conceito-appendix",children:[e.jsx("summary",{children:"Apêndice"}),e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Pilar"}),e.jsx("th",{children:"Nota"}),e.jsx("th",{children:"Leitura"})]})}),e.jsx("tbody",{children:x.map(t=>e.jsxs("tr",{children:[e.jsx("td",{children:t.label}),e.jsx("td",{children:t.score}),e.jsx("td",{children:t.score>=75?"Sustenta o índice":t.score>=65?"Operável":"Pede o próximo ciclo"})]},t.id))})]})]}),e.jsx("style",{children:k})]})}const k=`
.conceito {
  position: relative;
  min-height: 100vh;
  background: #050b14;
  color: #f4f1ea;
  font-family: Inter, system-ui, sans-serif;
  overflow-x: hidden;
}
body:has(.conceito) { background: #050b14; }
.conceito-grain {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 0.18;
  mix-blend-mode: overlay;
  z-index: 8;
}
.conceito-mark {
  position: fixed;
  z-index: 9;
  top: 18px;
  left: 28px;
}
.conceito-mark img { height: 64px; width: auto; display: block; }
.conceito-pill {
  position: fixed;
  z-index: 9;
  top: 28px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  padding: 10px 18px;
  border-radius: 999px;
  background: rgba(5, 11, 20, 0.45);
  backdrop-filter: blur(16px);
  color: rgba(244, 241, 234, 0.72);
  font-size: 11px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}
.conceito-hero {
  position: relative;
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  align-items: end;
  padding: 12vh 6vw 9vh;
  isolation: isolate;
}
.conceito-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
.conceito-glow {
  position: absolute;
  z-index: 0;
  width: 62vw;
  height: 62vw;
  right: -8vw;
  top: -12vh;
  background: radial-gradient(circle at 40% 45%, rgba(111,182,233,0.55) 0%, rgba(21,59,115,0.18) 36%, transparent 70%);
  filter: blur(2px);
  pointer-events: none;
}
.conceito-hero-copy, .conceito-instrument { position: relative; z-index: 1; }
.conceito-role {
  margin: 22px 0 0;
  font-size: 18px;
  font-weight: 400;
  letter-spacing: 0;
  color: rgba(244,241,234,0.66);
}
.conceito-name {
  margin: 0;
  font-family: 'Space Grotesk', Inter, sans-serif;
  font-weight: 300;
  font-size: 128px;
  letter-spacing: -0.065em;
  line-height: 0.82;
  color: #f4f1ea;
}
.conceito-instrument {
  justify-self: end;
  width: min(520px, 46vw);
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  margin-bottom: 2vh;
}
.conceito-orbit {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  animation: conceito-spin 90s linear infinite;
}
.conceito-orbit-text {
  fill: rgba(214, 232, 248, 0.92);
  font-family: 'Space Grotesk', sans-serif;
  font-size: 10px;
  letter-spacing: 2.4px;
}
.conceito-score-block { text-align: center; }
.conceito-score {
  font-family: 'Space Grotesk', Inter, sans-serif;
  font-weight: 300;
  font-size: clamp(120px, 12vw, 188px);
  letter-spacing: -0.07em;
  line-height: 0.8;
  color: #f4f1ea;
  font-variant-numeric: tabular-nums;
}
.conceito-class {
  margin-top: 14px;
  font-size: 12px;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: #f4f1ea;
}
.conceito-class::after {
  content: '';
  display: block;
  width: 36px;
  height: 1px;
  margin: 12px auto 0;
  background: #d4af37;
}
.conceito-gap {
  position: relative;
  min-height: 100vh;
  padding: 18vh 6vw 16vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: auto 1fr auto;
  align-items: start;
}
.conceito-gap-declared { grid-column: 1; }
.conceito-gap-applied { grid-column: 2; align-self: end; text-align: right; }
.conceito-giant {
  font-family: 'Space Grotesk', Inter, sans-serif;
  font-weight: 300;
  font-size: clamp(120px, 16vw, 240px);
  letter-spacing: -0.07em;
  line-height: 0.8;
}
.conceito-giant-dim { color: rgba(244,241,234,0.45); }
.conceito-giant-label {
  margin-top: 8px;
  font-size: 13px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: rgba(244,241,234,0.55);
}
.conceito-gap-sentence {
  grid-column: 1 / -1;
  max-width: 16ch;
  margin: 8vh 0 0 38%;
  font-family: 'Space Grotesk', Inter, sans-serif;
  font-weight: 300;
  font-size: clamp(32px, 3.4vw, 52px);
  line-height: 1.05;
  letter-spacing: -0.04em;
}
.conceito-gap-line {
  position: absolute;
  left: 6vw;
  right: 6vw;
  top: 46%;
  width: 88vw;
  height: 40px;
  overflow: visible;
}
.conceito-gap-line line {
  stroke: rgba(111,182,233,0.7);
  stroke-width: 1;
  stroke-dasharray: 920;
  stroke-dashoffset: 920;
}
.conceito-gap.is-in .conceito-gap-line line {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 1.8s cubic-bezier(.16,1,.3,1);
}
.conceito-chapter {
  min-height: 100vh;
  padding: 22vh 8vw;
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 8vw;
  align-items: end;
}
.conceito-index {
  margin: 0;
  font-family: 'Space Grotesk', Inter, sans-serif;
  font-weight: 300;
  font-size: clamp(120px, 18vw, 280px);
  line-height: 0.75;
  letter-spacing: -0.08em;
  color: rgba(111,182,233,0.18);
}
.conceito-quote {
  margin: 0;
  max-width: 12ch;
  justify-self: end;
  font-family: 'Space Grotesk', Inter, sans-serif;
  font-weight: 300;
  font-size: clamp(40px, 4.6vw, 72px);
  line-height: 0.98;
  letter-spacing: -0.045em;
}
.conceito-aside {
  grid-column: 2;
  max-width: 36ch;
  justify-self: end;
  display: grid;
  gap: 18px;
  color: rgba(244,241,234,0.72);
  font-size: 18px;
  line-height: 1.45;
}
.conceito-aside p { margin: 0; }
.conceito-sky {
  min-height: 100vh;
  padding: 12vh 5vw;
  display: grid;
  grid-template-columns: 0.72fr 1.28fr;
  align-items: center;
  gap: 4vw;
}
.conceito-sky-title {
  margin: 0;
  max-width: 8ch;
  font-family: 'Space Grotesk', Inter, sans-serif;
  font-weight: 300;
  font-size: clamp(48px, 6vw, 92px);
  letter-spacing: -0.05em;
  line-height: 0.92;
}
.conceito-constellation { width: 100%; height: auto; overflow: visible; }
.conceito-link {
  stroke: rgba(111,182,233,0.55);
  stroke-width: 1.25;
}
html.conceito-motion .conceito-link {
  stroke-dasharray: 800;
  stroke-dashoffset: 800;
}
html.conceito-motion .conceito-sky.is-in .conceito-link {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 2.2s cubic-bezier(.16,1,.3,1);
}
.conceito-node circle { fill: #6fb6e9; }
.conceito-node-label, .conceito-node-score {
  fill: #f4f1ea;
  font-family: 'Space Grotesk', Inter, sans-serif;
}
.conceito-node-label { font-size: 18px; font-weight: 400; }
.conceito-node-score { font-size: 28px; font-weight: 300; }
.conceito-cases { padding: 12vh 10vw 16vh; }
.conceito-cases-title {
  margin: 0 0 8vh;
  font-family: 'Space Grotesk', Inter, sans-serif;
  font-weight: 300;
  font-size: clamp(56px, 7vw, 104px);
  letter-spacing: -0.055em;
}
.conceito-cases ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 22px; }
.conceito-cases li {
  display: grid;
  grid-template-columns: 36px minmax(180px, 1.1fr) minmax(120px, 1.4fr) 36px;
  gap: 18px;
  align-items: center;
}
.conceito-case-i { color: rgba(244,241,234,0.4); font-size: 12px; letter-spacing: 0.14em; }
.conceito-case-name { font-size: 18px; }
.conceito-case-track { height: 2px; background: rgba(244,241,234,0.14); }
.conceito-case-track span { display: block; height: 2px; background: #9fd4f5; transform-origin: left; }
html.conceito-motion .conceito-case-track span { transform: scaleX(0); }
html.conceito-motion .conceito-cases.is-in .conceito-case-track span { transform: scaleX(1); transition: transform 1.4s cubic-bezier(.16,1,.3,1); }
.conceito-case-n {
  font-family: 'Space Grotesk', Inter, sans-serif;
  font-weight: 300;
  font-size: 20px;
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.conceito-recs {
  min-height: 90vh;
  padding: 20vh 8vw;
  display: grid;
  align-content: center;
  gap: 8vh;
}
.conceito-recs-line {
  margin: 0;
  max-width: 16ch;
  font-family: 'Space Grotesk', Inter, sans-serif;
  font-weight: 300;
  font-size: clamp(40px, 5vw, 76px);
  line-height: 0.98;
  letter-spacing: -0.045em;
}
.conceito-recs-line-2 { justify-self: end; text-align: right; }
.conceito-appendix { padding: 8vh 10vw 16vh; }
.conceito-appendix summary {
  cursor: pointer;
  list-style: none;
  font-family: 'Space Grotesk', Inter, sans-serif;
  font-weight: 300;
  font-size: clamp(40px, 5vw, 72px);
  letter-spacing: -0.05em;
}
.conceito-appendix summary::-webkit-details-marker { display: none; }
.conceito-appendix table { width: min(720px, 100%); margin-top: 36px; border-collapse: collapse; font-size: 15px; }
.conceito-appendix th, .conceito-appendix td { text-align: left; padding: 12px 0; border-bottom: 1px solid rgba(244,241,234,0.12); }
.conceito-appendix th { color: rgba(244,241,234,0.5); font-weight: 500; font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase; }
html.conceito-motion [data-reveal] { opacity: 0; transform: translateY(28px); }
html.conceito-motion [data-reveal].is-in { opacity: 1; transform: none; transition: opacity 0.9s ease, transform 0.9s cubic-bezier(.16,1,.3,1); }
@keyframes conceito-spin { to { transform: rotate(360deg); } }
@media (max-width: 800px) {
  .conceito-mark img { height: 44px; }
  .conceito-mark { left: 16px; top: 12px; }
  .conceito-hero, .conceito-gap, .conceito-chapter, .conceito-sky { grid-template-columns: 1fr; min-height: auto; padding: 18vh 22px 12vh; }
  .conceito-hero { min-height: 100vh; align-items: end; }
  .conceito-instrument { width: min(280px, 78vw); justify-self: start; margin-top: 6vh; }
  .conceito-name { font-size: 64px; }
  .conceito-gap-sentence, .conceito-aside, .conceito-quote, .conceito-recs-line-2 { margin-left: 0; justify-self: start; text-align: left; }
  .conceito-cases li { grid-template-columns: 28px 1fr auto; }
  .conceito-case-track { display: none; }
  .conceito-chapter { gap: 24px; }
}
@media (prefers-reduced-motion: reduce), (scripting: none), print {
  .conceito-orbit { animation: none; }
  [data-reveal] { opacity: 1 !important; transform: none !important; }
  .conceito-link { stroke-dashoffset: 0 !important; }
  .conceito-case-track span { transform: none !important; }
}
`;export{A as default};
