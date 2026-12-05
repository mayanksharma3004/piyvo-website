/* PIYVO site v6 */
"use strict";
const $=id=>document.getElementById(id),WA="919413033887";
const X='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const U=(id,w)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w||900}&q=78`;
const PX=(id,w)=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w||900}`;
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const I={
home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M12 11.5c-1.8 2.3-2.4 3-2.4 4.1a2.4 2.4 0 0 0 4.8 0c0-1.1-.6-1.8-2.4-4.1z"/>',
office:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/>',
hotel:'<path d="M3 20h18M5 20V8l7-4 7 4v12"/><path d="M9 20v-5h6v5M9 10h.01M15 10h.01"/>',
factory:'<path d="M3 21V10l6 3V9l6 3V6l6 3v12z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
hospital:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 8v6M9 11h6"/>',
lab:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
society:'<path d="M3 21h18M5 21V5h6v16M13 21V9h6v12"/><path d="M7 9h2M7 13h2M15 13h2M15 17h2"/>',
pool:'<path d="M3 17c2 0 2-1.5 4-1.5S9 17 11 17s2-1.5 4-1.5 2 1.5 4 1.5h2M3 21c2 0 2-1.5 4-1.5S9 21 11 21s2-1.5 4-1.5 2 1.5 4 1.5h2"/><path d="M8 14V5a2 2 0 0 1 4 0M14 14V5a2 2 0 0 1 4 0M8 9h6"/>',
school:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
bore:'<path d="M12 2v14M8 12l4 4 4-4"/><path d="M4 20h16"/><path d="M6 20c0-2 2.7-3 6-3s6 1 6 3"/>',
muni:'<path d="M3 10h8v4H3zM11 11h6a3 3 0 0 1 3 3v2"/><path d="M20 19.5c0 .8-.7 1.5-1.5 1.5S17 20.3 17 19.5c0-.8 1.5-2.5 1.5-2.5s1.5 1.7 1.5 2.5z"/>',
tank:'<rect x="5" y="5" width="14" height="15" rx="2"/><path d="M5 10h14M9 3h6"/>',
q:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>',
soft:'<rect x="7" y="3" width="10" height="18" rx="3"/><path d="M7 9h10M7 15h10"/>',
parts:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/>',
stp:'<path d="M4 18a8 8 0 0 1 16 0"/><path d="M12 18V8M7 13l5-5 5 5"/><path d="M2 21h20"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
truck:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>',
wrench:'<path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-4-4 8-8z"/><path d="M3 21l6-6"/>',
layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/>',
filter:'<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
atom:'<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
leaf:'<path d="M5 19c0-9 5-14 15-15-1 10-6 15-15 15z"/><path d="M5 19 13 11"/>',
check:'<path d="m5 12 5 5 9-10"/>',
arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
sliders:'<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
wave:'<path d="M2 12c2.5 0 2.5-3 5-3s2.5 3 5 3 2.5-3 5-3 2.5 3 5 3M2 18c2.5 0 2.5-3 5-3s2.5 3 5 3 2.5-3 5-3 2.5 3 5 3"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
move:'<path d="M5 9l-3 3 3 3M19 9l3 3-3 3M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M12 2v20"/>'};

/* ---------- extra icons ---------- */
Object.assign(I,{
 plus:'<path d="M12 5v14M5 12h14"/>',
 bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'
});
const svg=(k,c)=>`<svg viewBox="0 0 24 24" class="i${c?" "+c:""}" aria-hidden="true">${I[k]||I.drop}</svg>`;
const inr=n=>"₹"+Number(n).toLocaleString("en-IN");
const mqm=q=>!!(window.matchMedia&&window.matchMedia(q).matches);
const FINE=mqm("(hover:hover) and (pointer:fine)"),REDUCE=mqm("(prefers-reduced-motion: reduce)");
const waLink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const pad=n=>String(n).padStart(2,"0");

/* ---------- data ---------- */
const P=[
{id:1,cat:"Domestic",n:"PIYVO Signature Azure",d:"Our signature home purifier in white with an azure accent, an LED panel and a tank level window.",img:"img/p-azure.webp",cut:1,c:"azure",m:"buy",b:"Signature",pr:8000,s:{"Purification":"RO + UV + UF + Mineral & Alkaline","TDS controller":"Optional add-on","Display":"LED status panel with touch keys","Tank":"Level window on the front","Finish":"White with azure accents"}},
{id:2,cat:"Domestic",n:"PIYVO Signature Copper",d:"The Signature in white with a warm copper accent, made to look as good as the water tastes.",img:"img/p-copper.webp",cut:1,c:"copper",m:"buy",b:"Signature",pr:8000,s:{"Purification":"RO + UV + UF + Mineral & Alkaline","TDS controller":"Optional add-on","Display":"LED status panel with touch keys","Tank":"Level window on the front","Finish":"White with copper accents"}},
{id:3,cat:"Domestic",n:"PIYVO Signature Black",d:"Graphite body, brushed-metal trim and a see-through tank. Our most premium home purifier.",img:"img/p-black.webp",cut:1,c:"black",m:"buy",b:"Signature Black",pr:10000,s:{"Purification":"RO + UV + UF + Mineral & Alkaline","TDS controller":"Optional add-on","Display":"Power, tank-full and purifying indicators","Tank":"Transparent, see your water level","Finish":"Graphite with metal trim"}},
{id:4,cat:"Commercial",n:"Commercial RO 25 LPH",d:"Compact, reliable purification for shops, clinics and small offices.",img:U("1674471361523-195aa08e69b5"),m:"quote",b:"",s:{"Capacity":"25 litres per hour","Technology":"RO + UV","Ideal for":"Shops, clinics, small offices","Installation":"By PIYVO technicians"}},
{id:5,cat:"Commercial",n:"Commercial RO 50 LPH",d:"Steady output for busy offices, cafés and restaurants.",img:PX(39353208),m:"quote",b:"",s:{"Capacity":"50 litres per hour","Technology":"RO + UV","Ideal for":"Offices, cafés, restaurants","Installation":"By PIYVO technicians"}},
{id:6,cat:"Commercial",n:"Commercial RO 100 LPH",d:"For schools, hotels and institutions that run all day.",img:PX(4440227),m:"quote",b:"",s:{"Capacity":"100 litres per hour","Technology":"RO + UV, softener option","Ideal for":"Schools, hotels, institutions","Installation":"By PIYVO technicians"}},
{id:7,cat:"Industrial",n:"Industrial RO Plant 500 LPH",d:"Stainless steel skid with complete pre-treatment.",img:U("1623986854615-85baba27dfb6"),m:"quote",b:"Made to order",s:{"Capacity":"500 litres per hour","Pre-treatment":"Multimedia, carbon, softener","Build":"Stainless steel skid","Operation":"Automatic"}},
{id:8,cat:"Industrial",n:"Industrial RO Plant 1000 LPH",d:"Fully automatic plant with optional PLC control.",img:PX(372796),m:"quote",b:"Made to order",s:{"Capacity":"1000 litres per hour","Pre-treatment":"Multimedia, carbon, softener","Control":"Automatic, PLC optional","Operation":"Continuous duty"}},
{id:9,cat:"Industrial",n:"Large Plants: 10,000 L to 5 Lakh L",d:"Engineered to your site and source water, from survey to commissioning.",img:PX(5712211),m:"quote",b:"Custom",s:{"Capacity":"10,000 L to 5 lakh L per day","Design":"Site-specific engineering","Includes":"Survey, build, install, commissioning","Support":"Annual maintenance contracts"}},
{id:10,cat:"STP",n:"Sewage Treatment Plant (STP / ETP)",d:"Turn wastewater into reusable water for societies, hotels and industry.",img:PX(35425759),m:"quote",b:"Custom",s:{"Capacity":"Custom","Process":"MBBR / SBR / as required","Output":"Treated water for reuse","Ideal for":"Societies, hotels, factories"}},
{id:11,cat:"Pools",n:"Swimming Pool Filtration",d:"Crystal-clear pools with filtration, circulation and dosing.",img:PX(7294660),m:"quote",b:"",s:{"Includes":"Sand filters, pumps, dosing","Ideal for":"Homes, hotels, clubs","Design":"Sized to pool volume"}},
{id:12,cat:"Pools",n:"Water Park Systems",d:"High-capacity filtration and circulation for rides and wave pools.",img:PX(34315740),m:"quote",b:"Custom",s:{"Includes":"Filtration, circulation, dosing","Ideal for":"Water parks and resorts","Design":"Engineered per attraction"}},
{id:13,cat:"Softeners",n:"Automatic Water Softener",d:"Removes hardness to protect pipes, geysers and machines.",img:PX(12726229),m:"buy",b:"",s:{"Type":"Automatic, resin based","Ideal for":"Homes, hotels, industry","Benefit":"No scaling, softer water","Regeneration":"Salt"}},
{id:14,cat:"Lab",n:"Zero-TDS Lab Water System",d:"Ultra-pure water for laboratories, batteries and pharma.",img:PX(36847822),m:"quote",b:"",s:{"Output":"Near-zero TDS","Process":"RO + DM + polishing","Ideal for":"Labs, pharma, batteries"}},
{id:15,cat:"Components",n:"RO Membranes & Filters",d:"Membranes, cartridges and housings for most systems.",img:PX(39317590),m:"buy",b:"",s:{"Range":"Domestic to industrial sizes","Includes":"Membranes, cartridges, housings","Tip":"Share your model when ordering"}},
{id:16,cat:"Components",n:"Pumps, Valves & Spares",d:"Booster pumps, valves, gauges and spares.",img:U("1693463735697-73df1f35930d"),m:"buy",b:"",s:{"Range":"Booster pumps to industrial pumps","Includes":"Valves, gauges, fittings","Tip":"Share your model when ordering"}}];
const byId=id=>P.find(p=>p.id==id);
const priceOf=p=>p.pr?inr(p.pr):(p.m=="buy"?"Best price":"Custom quote");
const SEG=[
["homes","Homes","home","Clean, great-tasting water for your family with the PIYVO Signature collection.",[1,2,3,13],"Home RO purifier"],
["offices","Offices","office","Reliable drinking water for teams of every size, with service you don't have to chase.",[4,5,6],"Commercial RO"],
["hotels","Hotels & Restaurants","hotel","Safe water for kitchens, rooms and guests, plus softeners that protect equipment.",[6,13,7,10],"Commercial RO"],
["factories","Factories","factory","Process and drinking water at industrial scale, built in stainless steel and made to order.",[7,8,9,13],"Industrial plant"],
["hospitals","Hospitals","hospital","High-purity water for patient care, labs and kitchens.",[6,14,7],"Industrial plant"],
["labs","Labs","lab","Zero-TDS and ultra-pure water for laboratories and sensitive processes.",[14,7],"Lab / Zero-TDS water"],
["societies","Housing Societies","society","Central RO plants and STPs that serve hundreds of homes.",[9,10,13],"Industrial plant"],
["schools","Schools","school","Safe drinking water for students and staff, all day long.",[6,5,8],"Commercial RO"],
["pools","Pools & Water Parks","pool","Crystal-clear pools and high-capacity water park systems.",[11,12],"Pool / Water park"]];
const NEEDS=["Home RO purifier","Commercial RO","Industrial plant","STP / ETP","Pool / Water park","Water softener","Lab / Zero-TDS water","Spares / service","Other"];

/* the Signature line: models and finishes */
const COL={
 azure:{id:1,name:"Azure",model:"sig",sw:"linear-gradient(135deg,#F8F6F2 50%,#3A86E8 50%)",glow:"#A8CBF8"},
 copper:{id:2,name:"Copper",model:"sig",sw:"linear-gradient(135deg,#F8F6F2 50%,#C27236 50%)",glow:"#F1C59C"},
 black:{id:3,name:"Graphite",model:"blk",sw:"linear-gradient(135deg,#9CA1A8 0 24%,#2B2D31 24%)",glow:"#C9CDD4"}};
const MOD={
 sig:{name:"Signature",price:8000,d:"A white body with an accent in azure or copper, an LED panel with touch keys and a window to see your tank level.",feat:[["layers","RO + UV + UF purification"],["leaf","Mineral & alkaline balance"],["sun","LED panel with touch keys"],["wave","Tank level window"]]},
 blk:{name:"Signature Black",price:10000,d:"A graphite body with brushed-metal trim and a see-through tank. Our most premium home purifier.",feat:[["layers","RO + UV + UF purification"],["leaf","Mineral & alkaline balance"],["sun","Power, tank-full and purifying lights"],["drop","Transparent tank"]]}};

/* ---------- utilities ---------- */
let toastT;
function toast(m,act){document.querySelectorAll(".toast").forEach(t=>t.remove());const d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.innerHTML=`<span>${m}</span>`+(act?`<button type="button">${act[0]}</button>`:"");if(act)d.querySelector("button").onclick=()=>{d.remove();act[1]()};document.body.appendChild(d);clearTimeout(toastT);toastT=setTimeout(()=>d.remove(),3800)}
function lock(on){document.body.classList.toggle("lock",on)}
function openM(cls){const m=$("modal");m.className="modal"+(cls?" "+cls:"");m.scrollTop=0;requestAnimationFrame(()=>m.classList.add("open"));$("drawer").classList.remove("open");$("scrim").classList.add("on");lock(true)}
function closeAll(){["drawer","modal"].forEach(i=>$(i).classList.remove("open"));$("scrim").classList.remove("on");lock(false)}
function mnav(o){const n=$("mnav");n.classList.toggle("open",!!o);n.setAttribute("aria-hidden",String(!o));lock(!!o)}
function tween(el,to,dur,fmt){fmt=fmt||(v=>v);const from=el.dataset.v!==undefined?+el.dataset.v:(+String(el.textContent).replace(/[^\d]/g,"")||0);el.dataset.v=to;if(REDUCE||from===to){el.textContent=fmt(to);return}const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/(dur||900)),e=1-Math.pow(1-k,3);el.textContent=fmt(Math.round(from+(to-from)*e));if(k<1)requestAnimationFrame(f)})(t0)}
function okHTML(h,p,url,label){return`<div class="okv"><div class="tick"><svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg></div><h3>${h}</h3><p>${p}</p>${url?`<a class="btn wa" href="${url}" target="_blank" rel="noopener">${label||"Open WhatsApp"}</a>`:""}</div>`}
function thumb(p){return p.cut?`<img class="cut" src="${p.img.replace(/\.webp$/,"-s.webp")}" srcset="${p.img.replace(/\.webp$/,"-s.webp")} 480w, ${p.img} 960w" sizes="170px" alt="${esc(p.n)}" loading="lazy">`:`<img class="photo" src="${p.img}" alt="${esc(p.n)}" loading="lazy">`}
$("yr").textContent=new Date().getFullYear();
document.addEventListener("error",e=>{const t=e.target;if(t&&t.tagName==="IMG")t.style.opacity=0},true);

/* ---------- header, progress, active section ---------- */
const hd=$("hd"),prog=$("prog"),tt=$("totop"),himg=$("heroimg"),darkS=$("purification");let lastY=window.scrollY||0;
function onScroll(){const y=window.scrollY||0,h=document.documentElement.scrollHeight-innerHeight;
 hd.classList.toggle("s",y>20);
 if(darkS){const r=darkS.getBoundingClientRect();hd.classList.toggle("dk",r.top<40&&r.bottom>40)}
 if(y>lastY+6&&y>520)hd.classList.add("up");else if(y<lastY-6||y<520)hd.classList.remove("up");lastY=y;
 prog.style.width=(h>0?y/h*100:0)+"%";tt.classList.toggle("on",y>1000);
 if(himg&&y<1100&&!REDUCE)himg.style.setProperty("--py",(y*.12)+"px")}
addEventListener("scroll",onScroll,{passive:true});onScroll();
const navA=[...document.querySelectorAll(".nav a")];
const secIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navA.forEach(a=>a.classList.toggle("on",a.getAttribute("href")=="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
navA.forEach(a=>{const s=document.querySelector(a.getAttribute("href"));if(s)secIO.observe(s)});

/* ---------- headline word reveal + scroll reveal ---------- */
function splitWords(el){let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(p));return}const w=document.createElement("span"),s=document.createElement("span");w.className="w";s.textContent=p;s.style.setProperty("--i",i++);w.appendChild(s);f.appendChild(w)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=="BR")walk(c)})};walk(el)}
document.querySelectorAll(".split").forEach(splitWords);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
// .rvi starts fully clipped, so the observer cannot see it: watch its parent instead
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll(":scope>.rvi").forEach(x=>x.classList.add("in"));io2.unobserve(e.target)}}),{threshold:0,rootMargin:"0px 0px -8% 0px"});
function watch(){document.querySelectorAll(".rv:not(.in),.split:not(.in)").forEach(e=>io.observe(e));document.querySelectorAll(".rvi:not(.in)").forEach(e=>io2.observe(e.parentElement))}
document.querySelectorAll("[data-count]").forEach(el=>{const n=+el.dataset.count;new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(REDUCE)return;const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1700);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}).observe(el)});

/* ---------- hero water quality demo ---------- */
let clean=false;
function tdsDemo(){clean=!clean;tween($("tds"),clean?100:850,1500);const m=$("meter");m.classList.toggle("clean",clean);m.firstElementChild.style.width=clean?"12%":"90%";$("tdsl").textContent=clean?"After PIYVO":"Tap water"}
setTimeout(tdsDemo,2400);setInterval(tdsDemo,5200);

/* ---------- segments (tappable) ---------- */
const segB=(hidden)=>SEG.map(s=>`<button type="button" onclick="openSeg('${s[0]}')"${hidden?' tabindex="-1" aria-hidden="true"':""}>${s[1]}</button>`).join("");
$("segtrack").innerHTML=segB(0)+segB(1);
function openSeg(k,preset){const s=SEG.find(x=>x[0]==k);if(!s)return;const m=$("modal");
 m.innerHTML=`<button class="x" onclick="closeAll()" aria-label="Close">${X}</button><div class="mhead"><span class="eyebrow">Tailored quote</span><h2>${esc(s[1])}</h2><p>${esc(s[3])}</p></div>
 <form class="mbody" onsubmit="sendEnq(event,'segment')">
  <div><span class="lbl">Popular for ${esc(s[1].toLowerCase())}</span><div class="recs">${s[4].map(id=>{const p=byId(id);return`<button type="button" onclick="openProd(${id})"><span class="rt">${thumb(p)}</span>${esc(p.n.replace(/^PIYVO /,""))}</button>`}).join("")}</div></div>
  <input type="hidden" name="seg" value="${esc(s[1])}">
  <div class="g2"><div><label class="f" for="s_name">Name / company</label><input class="fi" id="s_name" name="name" required autocomplete="name"></div><div><label class="f" for="s_phone">Mobile</label><input class="fi" id="s_phone" name="phone" required inputmode="tel" autocomplete="tel" pattern="[0-9+ \\-]{10,15}" placeholder="10-digit mobile"></div></div>
  <div class="g2"><div><label class="f" for="s_need">I need</label><select class="fi" id="s_need" name="need">${NEEDS.map(n=>`<option${n==(preset||s[5])?" selected":""}>${n}</option>`).join("")}</select></div><div><label class="f" for="s_loc">City / pincode</label><input class="fi" id="s_loc" name="loc" placeholder="e.g. Rewari 123401"></div></div>
  <div><label class="f" for="s_det">Tell us more</label><textarea class="fi" id="s_det" name="det" style="min-height:84px" placeholder="Capacity, number of people, timeline">${esc(preset?"Interested in: "+preset:"")}</textarea></div>
  <input class="hp" name="bot" tabindex="-1" autocomplete="off" aria-hidden="true">
  <button class="btn ink block" type="submit">Send on WhatsApp ${svg("arrow")}</button>
  <p class="fnote">This opens WhatsApp with your request ready to send.</p>
 </form>`;
 openM("sm")}
function sendEnq(e,src){e.preventDefault();const f=e.target,g=n=>{const x=f.querySelector(`[name="${n}"]`);return x?x.value.trim():""};
 if(g("bot"))return;
 const d={seg:src=="segment"?g("seg"):"Website",name:g("name"),phone:g("phone"),loc:g("loc"),need:g("need"),det:g("det")};
 const url=waLink(`Hi PIYVO, I'd like a quote.\nFor: ${d.seg}\nNeed: ${d.need||"-"}\nName: ${d.name}\nMobile: ${d.phone}\nLocation: ${d.loc||"-"}\nDetails: ${d.det||"-"}`);
 window.open(url,"_blank","noopener");
 const ok=okHTML(`Thank you${d.name?", "+esc(d.name.split(" ")[0]):""}.`,"WhatsApp has opened with your enquiry ready to send. If it didn't open, tap below or call +91 94130 33887.",url);
 if(src=="segment")f.outerHTML=`<div class="mbody">${ok}</div>`;else f.innerHTML=ok}

/* ---------- Signature configurator (used in the collection, the Water Finder and product sheets) ---------- */
function cfgHTML(mini){
 return`<div class="cstage"><span class="ctag">PIYVO Signature</span><span class="cnum"><em class="cn">01</em> / 03</span><div class="glow"></div><div class="floor"></div><div class="shadow"></div>${Object.entries(COL).map(([k,c])=>`<img data-c="${k}" src="${byId(c.id).img}" alt="PIYVO ${MOD[c.model].name}${c.model=="sig"?" in "+c.name:""}" draggable="false" loading="lazy">`).join("")}</div>
 <div class="cpanel">
  <div><h3 class="cname"></h3><p class="cdesc"></p></div>
  <div><span class="lbl">Model</span><div class="mtabs">${Object.entries(MOD).map(([k,m])=>`<button type="button" class="mtab" data-m="${k}"><b>${m.name}</b><span>${inr(m.price)}</span></button>`).join("")}</div></div>
  <div><span class="lbl">Finish · <em class="fname"></em></span><div class="sws">${Object.entries(COL).map(([k,c])=>`<button type="button" class="sw" data-c="${k}" aria-label="${c.name} finish"><i style="background:${c.sw}"></i><span>${c.name}</span></button>`).join("")}</div></div>
  ${mini?"":'<ul class="cfeat"></ul>'}
  <label class="addon"><input type="checkbox" class="ctds"><span class="tg"></span><span><b>Add a TDS controller</b><small>Optional. Fine-tune the taste of your water. Price confirmed on call.</small></span></label>
  <div class="cbuy"><div class="cprice"><b class="pv"></b><small>Order online. Our team confirms delivery and installation with you.</small></div><button type="button" class="btn ink cb1">Buy now ${svg("arrow")}</button><button type="button" class="btn line cb2">Add to bag</button><a class="link cwa" target="_blank" rel="noopener">Ask on WhatsApp</a></div>
 </div>`}
function mountCfg(root,st,mini){
 root.classList.add("cfg");root.classList.toggle("mini",!!mini);root.innerHTML=cfgHTML(mini);
 const q=s=>root.querySelector(s);let first=true;
 const upd=()=>{const p=byId(COL[st.c].id),o=q(".ctds").checked?"TDS controller":"";st.o=o;q(".addon").classList.toggle("on",!!o);q(".cwa").href=waLink(`Hi PIYVO, I'd like the ${p.n} (${inr(p.pr)})${o?" with a TDS controller":""}.`)};
 const set=c=>{st.c=c;const C=COL[c],M=MOD[C.model],p=byId(C.id);
  root.querySelectorAll(".cstage img").forEach(im=>im.classList.toggle("on",im.dataset.c==c));
  root.querySelectorAll(".mtab").forEach(b=>{const on=b.dataset.m==C.model;b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on))});
  root.querySelectorAll(".sw").forEach(b=>{const on=b.dataset.c==c;b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on))});
  q(".cstage").style.setProperty("--glow",C.glow);
  q(".cname").textContent=p.n.replace(/^PIYVO /,"");q(".cdesc").textContent=M.d;q(".fname").textContent=C.name;q(".cn").textContent=pad(Object.keys(COL).indexOf(c)+1);
  if(q(".cfeat"))q(".cfeat").innerHTML=M.feat.map(f=>`<li>${svg(f[0])}${f[1]}</li>`).join("");
  const pv=q(".pv");if(first){pv.textContent=inr(M.price);pv.dataset.v=M.price;first=false}else tween(pv,M.price,700,inr);
  upd()};
 root.querySelectorAll(".mtab").forEach(b=>b.onclick=()=>{const m=b.dataset.m;if(COL[st.c].model!=m)set(m=="sig"?(st.last||"azure"):"black")});
 root.querySelectorAll(".sw").forEach(b=>b.onclick=()=>{if(COL[b.dataset.c].model=="sig")st.last=b.dataset.c;set(b.dataset.c)});
 q(".ctds").checked=!!st.o;q(".ctds").onchange=upd;
 q(".cb1").onclick=()=>buyNow(COL[st.c].id,st.o);
 q(".cb2").onclick=()=>add(COL[st.c].id,st.o);
 set(COL[st.c]?st.c:"azure")}
const CS={c:"azure"};mountCfg($("cfgMain"),CS,false);
function openSig(c){const m=$("modal");m.innerHTML=`<button class="x" onclick="closeAll()" aria-label="Close">${X}</button><div class="mcfg"></div>`;mountCfg(m.querySelector(".mcfg"),{c:COL[c]?c:"azure"},false);openM("cfgm")}

/* ---------- purification journey (scroll driven) ---------- */
const ST=[
["Sediment filter","filter","Traps sand, rust and suspended dirt before anything else touches your water.",850,"TDS around 850 ppm","#B98B4E",16],
["Activated carbon","layers","Absorbs chlorine, odour and the bad taste that comes with them.",820,"TDS around 820 ppm","#A9A074",11],
["RO membrane","atom","Removes dissolved salts and heavy metals. TDS falls to around 60 to 70.",65,"TDS 60 to 70 ppm","#86B8DE",3],
["UV chamber","sun","Deactivates bacteria and viruses. TDS stays around 60 to 70.",65,"TDS 60 to 70 ppm","#70B4EA",1],
["UF membrane","shield","A final barrier for cysts and the finest particles.",64,"TDS around 64 ppm","#5DAEF0",0],
["Mineral & alkaline","leaf","Adds back healthy minerals for a natural, balanced taste.",100,"TDS around 100 ppm","#4AA2F5",0],
["TDS controller","sliders","Optional. Set the final TDS to the taste you like.",100,"Your choice","#3A86E8",0]];
$("pstages").innerHTML=ST.map((s,i)=>`<article class="st" data-i="${i}" style="--sc:${s[5]}"><span class="n">${pad(i+1)} · ${i==ST.length-1?"Optional":"Stage"}</span><h3>${s[0]}</h3><p>${s[2]}</p><span class="tv">${s[4]}</span>${i==ST.length-1?`<div class="tdsc"><div class="tdsch"><span>Set your taste</span><b id="tcv">100 ppm</b></div><input type="range" id="tcr" min="40" max="200" step="5" value="100" aria-label="Final TDS in ppm"><p id="tct">Balanced and recommended for daily drinking.</p></div>`:""}</article>`).join("");
const dirt=$("dirt"),water=$("water");
for(let i=0;i<16;i++){const d=document.createElement("i");d.style.left=(10+Math.random()*78)+"%";d.style.top=(Math.random()*85)+"%";dirt.appendChild(d)}
for(let i=0;i<6;i++){const b=document.createElement("i");b.className="bub";b.style.left=(14+Math.random()*72)+"%";b.style.animationDelay=(-Math.random()*5)+"s";b.style.animationDuration=(4+Math.random()*3)+"s";water.appendChild(b)}
let pi=-1;
function pgo(i){if(i===pi)return;pi=i;const s=ST[i],last=i==ST.length-1;
 document.querySelectorAll(".st").forEach((e,k)=>e.classList.toggle("on",k==i));
 $("pst").textContent=`Stage ${i+1} of ${ST.length}`;$("pname").textContent=s[0];
 tween($("ptds"),last?+$("tcr").value:s[3],900);
 $("pbar").style.width=((i+1)/ST.length*100)+"%";
 water.style.setProperty("--wc",s[5]);
 [...dirt.children].forEach((d,k)=>d.style.opacity=k<s[6]?1:0)}
const pIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)pgo(+e.target.dataset.i)}),{rootMargin:"-48% 0px -48% 0px"});
document.querySelectorAll(".st").forEach(e=>pIO.observe(e));
pgo(0);
const tcr=$("tcr");tcr.style.setProperty("--p","37.5%");
tcr.addEventListener("input",()=>{const v=+tcr.value;tcr.style.setProperty("--p",((v-40)/160*100)+"%");$("tcv").textContent=v+" ppm";$("tct").textContent=v<70?"Very light and soft, close to lab-pure water.":v<=150?"Balanced and recommended for daily drinking.":"Mineral-rich, with a fuller taste.";pi=-1;pgo(ST.length-1)});

/* ---------- Water Finder ---------- */
const FU=[["home","Home","home"],["office","Office / shop","office"],["hotel","Hotel / café","hotel"],["factory","Factory","factory"],["society","Society","society"],["school","School / hospital","school"],["lab","Lab","lab"],["pool","Pool / park","pool"]];
const FS=[["bore","Borewell","bore"],["muni","Municipal","muni"],["tank","Tanker / mixed","tank"],["unk","Not sure","q"]];
const F={use:"home",src:"bore"},FC={c:"azure"};let fkey="";
function fset(k,v){F[k]=v;drawOpts();rec()}
function drawOpts(){[["o-use",FU,"use"],["o-src",FS,"src"]].forEach(([id,L,k])=>{$(id).innerHTML=L.map(a=>`<button type="button" class="opt${F[k]==a[0]?" on":""}" onclick="fset('${k}','${a[0]}')" aria-pressed="${F[k]==a[0]}">${svg(a[2])}${a[1]}</button>`).join("")})}
const litOf=v=>{const L=50*Math.pow(10,v/100*4);return L<1000?Math.round(L/10)*10:L<100000?Math.round(L/100)*100:Math.round(L/5000)*5000};
const fmtL=L=>L>=100000?(+(L/100000).toFixed(1))+" lakh L":L.toLocaleString("en-IN")+" L";
function rec(){const v=+$("lit").value,L=litOf(v);$("lit").style.setProperty("--p",v+"%");$("litv").textContent=fmtL(L)+"/day";
 const u=F.use,hard=F.src!="muni";let pid=0,title="",why,chain,home=false;
 if(u=="pool"){pid=L>50000?12:11;title=L>50000?"Water park filtration":"Pool filtration & dosing";chain=["Strainer","Sand filter","Circulation","Dosing"];why="Sized to your pool's volume and turnover, for water that stays crystal clear."}
 else if(u=="lab"){pid=14;title="Zero-TDS lab water system";chain=["Pre-filter","RO","DM resin","Polishing"];why="Ultra-pure water for laboratories and sensitive processes."}
 else if(L>=8000){pid=9;title="Custom treatment plant";chain=["Multimedia","Carbon","Softener","RO","UV"];why="At this volume we engineer a plant around your site and source water."+(u=="society"?" We can pair it with an STP so you can reuse water.":"")}
 else if(L>=2500||u=="factory"){pid=L>=5000?8:7;title=L>=5000?"Industrial RO 1000 LPH":"Industrial RO 500 LPH";chain=["Multimedia","Carbon","Softener","RO","UV"];why="Stainless steel, automatic and built for continuous duty."}
 else if(u=="home"&&L<=400){home=true;title="PIYVO Signature";chain=["Sediment","Carbon","RO","UV","UF","Mineral"];why=F.src=="muni"?"Municipal water can still carry dissolved salts and pipeline impurities. The Signature purifies it and keeps a natural mineral balance.":F.src=="unk"?"Not sure about your source? RO, UV and UF handle everything from borewell to municipal water, and we test your water at installation.":"Borewell and tanker water is usually high in TDS, so RO is essential. The Signature brings it down to a balanced, great-tasting level."}
 else{pid=L<=600?4:L<=1200?5:6;title=byId(pid).n;chain=["Sediment","Carbon","RO","UV"];why="Sized for steady use through the day."}
 if(hard&&!["pool","lab","home"].includes(u)&&!chain.includes("Softener"))chain.splice(2,0,"Softener");
 const need=`Estimated need: <b>${fmtL(L)} per day</b>. Final sizing is confirmed after a quick water test.`;
 const waF=()=>{const a=$("fwa");if(a)a.href=waLink(`Hi PIYVO, I used the Water Finder.\nUse: ${FU.find(x=>x[0]==F.use)[1]}\nSource: ${FS.find(x=>x[0]==F.src)[1]}\nNeed: ${fmtL(L)}/day\nSuggested: ${title}`)};
 const key=[home?"home":pid,title,chain.join(),why].join("|");
 if(key===fkey){const n=$("fres").querySelector(".need");if(n)n.innerHTML=need;waF();return}
 fkey=key;
 const ch=`<div class="chain"><span class="lbl">How it purifies</span>${chain.map((c,i)=>(i?"<i></i>":"")+`<span style="animation-delay:${i*.06}s">${c}</span>`).join("")}</div><p class="need">${need}</p>`;
 if(home){$("fres").innerHTML=`<div class="ftop swap"><span class="eyebrow">Recommended for you</span><h3>The PIYVO <em>Signature</em></h3><p class="why">${why}</p></div><div id="fcfg" class="swap"></div>${ch}`;mountCfg($("fcfg"),FC,true)}
 else{const p=byId(pid);$("fres").innerHTML=`<div class="ftop swap"><span class="eyebrow">Recommended for you</span><h3>${esc(title)}</h3><p class="why">${why}</p></div><div class="fimg swap"><img src="${p.img}" alt="${esc(p.n)}"></div>${ch}<div class="acts"><button type="button" class="btn ink sm" onclick="openProd(${pid})">View system ${svg("arrow")}</button><button type="button" class="btn line sm" onclick="add(${pid})">Add to enquiry</button><a class="btn wa sm" id="fwa" target="_blank" rel="noopener">Ask on WhatsApp</a></div>`;waF()}}
$("lit").addEventListener("input",rec);drawOpts();rec();

/* ---------- solutions index with floating preview ---------- */
const SOL=[["Domestic","Home purifiers","The Signature collection, from ₹8,000.","img/p-azure.webp",1],
["Commercial","Commercial RO","25 to 100 LPH for offices, shops, cafés and schools.",PX(4440227,700)],
["Industrial","Industrial plants","500 LPH up to 5 lakh litres a day, in stainless steel.",PX(5712211,700)],
["STP","STP & ETP","Wastewater, treated and ready for reuse.",PX(35425759,700)],
["Pools","Pools & water parks","Filtration, circulation and dosing.",PX(7294660,700)],
["Softeners","Water softeners","An end to hard water and scaling.",PX(12726229,700)],
["Lab","Zero-TDS lab water","Ultra-pure water for labs, pharma and batteries.",PX(36847822,700)],
["Components","Components & spares","Membranes, filters, pumps and valves.",PX(39317590,700)]];
$("index").innerHTML=SOL.map((s,i)=>`<div class="irow" role="button" tabindex="0" data-i="${i}" onclick="pick('${s[0]}')" onkeydown="if(event.key==='Enter')pick('${s[0]}')"><span class="no">${pad(i+1)}</span><h3>${s[1]}</h3><p>${s[2]}</p><span class="go">${svg("arrow")}</span></div>`).join("");
(function(){if(!FINE)return;const pk=$("peek"),im=pk.querySelector("img");let x=0,y=0,tx=0,ty=0,raf=0,on=false;
 const loop=()=>{x+=(tx-x)*.15;y+=(ty-y)*.15;pk.style.left=x+"px";pk.style.top=y+"px";if(on||Math.abs(tx-x)>.5||Math.abs(ty-y)>.5)raf=requestAnimationFrame(loop);else raf=0};
 document.querySelectorAll(".irow").forEach(r=>{r.addEventListener("mouseenter",e=>{const s=SOL[+r.dataset.i];im.src=s[3];pk.classList.toggle("cut",!!s[4]);pk.classList.add("on");on=true;if(!x){x=tx=e.clientX;y=ty=e.clientY}if(!raf)raf=requestAnimationFrame(loop)});r.addEventListener("mouseleave",()=>{pk.classList.remove("on");on=false})});
 $("index").addEventListener("mousemove",e=>{tx=e.clientX;ty=e.clientY})})();

/* ---------- capacity ---------- */
const CAP=[["25 LPH","per hour",9,"Home & small shop","A family kitchen, a small shop or a clinic.",["Compact RO + UV systems","Wall-mount or under-sink","Installed in a day"],"Domestic"],
["100 LPH","per hour",24,"Office & school","Teams, classrooms and restaurants running all day.",["Commercial RO with UV","Optional softener","Service contracts available"],"Commercial"],
["1,000 L","per hour",42,"Hotel & factory","Hotels, hospitals and production lines.",["Stainless steel industrial skid","Multimedia, carbon & softener pre-treatment","Automatic, PLC optional"],"Industrial"],
["10,000 L","per day",60,"Housing society","Central RO for hundreds of homes, often paired with an STP.",["Site-specific design","STP for water reuse","Annual maintenance"],"Industrial"],
["1 lakh L","per day",78,"Large industry","Process water for large plants and campuses.",["Custom engineered plant","Survey to commissioning","Dedicated support"],"Industrial"],
["5 lakh L","per day",95,"Township & water park","Townships, resorts and water parks.",["Multi-train plants","Filtration and recirculation","Long-term partnership"],"Industrial"]];
$("steps6").innerHTML=CAP.map((c,i)=>`<button type="button" onclick="capGo(${i},1)">${c[0]}<small>${c[1]}</small></button>`).join("");
let capUser=false;
function capGo(i,u){if(u)capUser=true;const c=CAP[i];document.querySelectorAll("#steps6 button").forEach((b,k)=>b.classList.toggle("on",k==i));$("lv").style.height=c[2]+"%";$("capv").textContent=c[0];$("caps").textContent=c[1];$("capt").textContent=c[3];$("capd").textContent=c[4];$("capl").innerHTML=c[5].map(x=>`<li>${svg("check")}${x}</li>`).join("");$("capb").onclick=()=>pick(c[6])}
capGo(0);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();let k=0;const t=setInterval(()=>{if(capUser||++k>2){clearInterval(t);return}capGo(k)},1200)}},{threshold:.4}).observe($("capacity"));

/* ---------- shop ---------- */
let cur="All";const CATS=["All","Domestic","Commercial","Industrial","STP","Pools","Softeners","Lab","Components"];
const CATL={Domestic:"Home",STP:"STP / ETP",Pools:"Pools & parks",Lab:"Lab water"};
function pick(c){cur=c;draw();$("shop").scrollIntoView({behavior:REDUCE?"auto":"smooth"})}
function draw(){const q=$("q").value.trim().toLowerCase(),so=$("sort").value;
 $("tabs").innerHTML=CATS.map(t=>`<button type="button" class="tab${t==cur?" on":""}" role="tab" aria-selected="${t==cur}" onclick="cur='${t}';draw()">${CATL[t]||t}</button>`).join("");
 let L=P.filter(p=>(cur=="All"||p.cat==cur)&&(p.n+" "+p.d+" "+p.cat+" "+(CATL[p.cat]||"")).toLowerCase().includes(q));
 if(so=="az")L=[...L].sort((a,b)=>a.n.localeCompare(b.n));
 if(so=="buy")L=[...L].sort((a,b)=>(a.m=="buy"?0:1)-(b.m=="buy"?0:1));
 if(so=="quote")L=[...L].sort((a,b)=>(a.m=="quote"?0:1)-(b.m=="quote"?0:1));
 $("prods").innerHTML=L.map((p,i)=>`<article class="card" style="--dl:${Math.min(i,8)*.05}s"><div class="ph${p.cut?" c":""}" onclick="openProd(${p.id})">${p.b?`<span class="badge">${esc(p.b)}</span>`:""}${thumb(p)}</div><div class="bd"><span class="cat">${CATL[p.cat]||p.cat}</span><h3 onclick="openProd(${p.id})">${esc(p.n.replace(/^PIYVO /,""))}</h3><p>${esc(p.d)}</p><div class="ft"><span class="pr">${priceOf(p)}<small>${p.pr?"Order online":p.m=="buy"?"Price confirmed on call":"Engineered to order"}</small></span>${p.m=="buy"?`<button type="button" class="plus" onclick="add(${p.id})" aria-label="Add ${esc(p.n)} to your bag">${svg("plus")}</button>`:`<button type="button" class="enq" onclick="add(${p.id})">Enquire</button>`}</div></div></article>`).join("")||`<div class="empty">Nothing matches “${esc(q)}”. <a class="link" href="#contact">Ask us directly</a></div>`}
$("q").addEventListener("input",draw);$("sort").addEventListener("change",draw);draw();
function openProd(id){const p=byId(id);if(!p)return;if(p.cut){openSig(p.c);return}const m=$("modal");
 m.innerHTML=`<button class="x" onclick="closeAll()" aria-label="Close">${X}</button><div class="mgrid"><div class="mimg"><img class="photo" src="${p.img.replace(/w=900/,"w=1200")}" alt="${esc(p.n)}"><span class="cr">Representative image</span></div><div class="mi"><span class="eyebrow">${CATL[p.cat]||p.cat}</span><h2>${esc(p.n)}</h2><p>${esc(p.d)}</p><table class="spec">${Object.entries(p.s).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")}</table><div class="mprice">${priceOf(p)}<small>${p.m=="buy"?"Order online. Our team confirms the final price with you before payment.":"Our engineers size it to your site and your water."}</small></div><div class="mact">${p.m=="buy"?`<button type="button" class="btn ink" onclick="add(${p.id});openCart()">Add to bag</button><button type="button" class="btn line" onclick="buyNow(${p.id})">Buy now</button>`:`<button type="button" class="btn ink" onclick="add(${p.id});openCart()">Add to enquiry</button>`}<a class="btn wa" href="${waLink("Hi PIYVO, I'm interested in: "+p.n)}" target="_blank" rel="noopener">WhatsApp</a></div></div></div>`;
 openM()}

/* ---------- service ---------- */
const SV=[["wrench","Installation","Expert installation of home purifiers, commercial RO and plants."],["shield","Repair & breakdown","Quick diagnosis and repair for low flow, leaks, noise or no water."],["filter","Filter & membrane change","Genuine cartridges and RO membranes, replaced on time."],["cal","AMC plans","Yearly maintenance contracts with scheduled visits."],["drop","Water testing","TDS and hardness checks, so you get the right system."],["factory","Plant O&M","Operation and maintenance for industrial RO plants and STPs."],["move","Shifting & reinstall","Uninstall, move and reinstall when you change homes or offices."],["layers","Any-brand service","We service purifiers from other brands too."]];
$("svc").innerHTML=SV.map((x,i)=>`<div class="svc" role="button" tabindex="0" onclick="openService('${x[1]}')" onkeydown="if(event.key==='Enter')openService('${x[1]}')">${svg(x[0])}<span class="k">${pad(i+1)}</span><h3>${x[1]}</h3><p>${x[2]}</p><em>Book now ${svg("arrow")}</em></div>`).join("");
const AMC=[["Essential","For home purifiers",["Scheduled service visits","Sediment & carbon filter changes","Cleaning & sanitisation","Priority breakdown support"],0],["Complete Care","For homes & offices",["Everything in Essential","RO membrane replacement included","UV lamp & spares coverage","TDS testing on every visit"],1],["Plant Care","For commercial & industrial plants",["Planned preventive maintenance","Membrane cleaning & dosing checks","Performance reports","Emergency call-outs"],0]];
$("amc").innerHTML=AMC.map((a,i)=>`<div class="plan rv d${i+1}${a[3]?" hot":""}">${a[3]?'<span class="pt">Recommended</span>':""}<h3>${a[0]}</h3><p class="sub">${a[1]}</p><ul>${a[2].map(l=>`<li>${svg("check")}${l}</li>`).join("")}</ul><button type="button" class="btn ${a[3]?"light":"ink"} block" onclick="openService('AMC: ${a[0]}')">Choose ${a[0]} ${svg("arrow")}</button></div>`).join("");
function openService(type){const T=SV.map(x=>x[1]).concat(AMC.map(a=>"AMC: "+a[0]));const m=$("modal");
 m.innerHTML=`<button class="x" onclick="closeAll()" aria-label="Close">${X}</button><div class="mhead"><span class="eyebrow">Service &amp; care</span><h2>Book a service</h2><p>Tell us what you need. Our technician will call you to confirm a time.</p></div>
 <form class="mbody" id="svform" onsubmit="sendSvc(event)">
  <div class="g2"><div><label class="f" for="v_name">Name</label><input class="fi" id="v_name" required autocomplete="name"></div><div><label class="f" for="v_phone">Mobile</label><input class="fi" id="v_phone" required inputmode="tel" autocomplete="tel" pattern="[0-9+ \\-]{10,15}" placeholder="10-digit mobile"></div></div>
  <div class="g2"><div><label class="f" for="v_type">Service</label><select class="fi" id="v_type">${T.map(t=>`<option${t==type?" selected":""}>${t}</option>`).join("")}</select></div><div><label class="f" for="v_brand">Product / brand</label><input class="fi" id="v_brand" placeholder="e.g. PIYVO Signature, other brand"></div></div>
  <div class="g2"><div><label class="f" for="v_addr">Area / pincode</label><input class="fi" id="v_addr" required placeholder="e.g. Hisar 125001"></div><div><label class="f" for="v_date">Preferred date</label><input class="fi" id="v_date" type="date"></div></div>
  <div><label class="f" for="v_note">Problem / notes</label><textarea class="fi" id="v_note" style="min-height:76px" placeholder="e.g. low water flow, leakage, filter change due"></textarea></div>
  <button class="btn ink block" type="submit">Send on WhatsApp ${svg("arrow")}</button>
  <p class="fnote">This opens WhatsApp with your request ready to send. You can also call +91 94130 33887.</p>
 </form>`;
 const d=$("v_date");if(d)d.min=new Date().toISOString().slice(0,10);
 openM("sm")}
function sendSvc(e){e.preventDefault();const g=id=>$(id).value.trim();
 const url=waLink(`Hi PIYVO, I'd like to book a service.\nService: ${g("v_type")}\nProduct/brand: ${g("v_brand")||"-"}\nName: ${g("v_name")}\nMobile: ${g("v_phone")}\nArea: ${g("v_addr")}\nPreferred date: ${g("v_date")||"-"}\nNotes: ${g("v_note")||"-"}`);
 window.open(url,"_blank","noopener");
 $("svform").outerHTML=`<div class="mbody">${okHTML("Almost done","Send the WhatsApp message that just opened and we'll confirm your visit. If it didn't open, tap below.",url)}</div>`}

/* ---------- story promises ---------- */
const WHY=[["Own manufacturing","Built in our Alwar facility, so we control quality, finish and price."],["Never compromised","A decade of putting people's health and trust before shortcuts."],["Honest pricing","Big-brand quality without the big-brand markup."],["Install & service","Our own team installs and services what we sell, across the region."]];
$("why").innerHTML=WHY.map((w,i)=>`<div class="prm"><span class="rn">${["I","II","III","IV"][i]}</span><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join("");

/* ---------- where we work ---------- */
const GRP=["Alwar & nearby","Bharatpur, Mathura & Dausa","Delhi NCR","Haryana"];
// name, lat, lon, group, label [dx, dy, anchor] (0 = name shows on hover)
const PL=[
["Alwar",27.553,76.605,GRP[0],[-17,7,"end"],1],
["Bhiwadi",28.21,76.86,GRP[0],[10,4,"start"]],
["Neemrana",27.99,76.38,GRP[0],[0,20,"middle"]],
["Rajgarh",27.24,76.62,GRP[0],[-10,4,"end"]],
["Ramgarh",27.58,76.80,GRP[0],[10,-6,"start"]],
["Lakshmangarh",27.37,76.87,GRP[0],[10,4,"start"]],
["Khedli",27.20,77.03,GRP[0],[0,18,"middle"]],
["Bharatpur",27.22,77.49,GRP[1],[0,18,"middle"],1],
["Deeg",27.47,77.33,GRP[1],[0,-11,"middle"]],
["Mathura",27.49,77.67,GRP[1],[0,-11,"middle"],1],
["Dausa",26.89,76.34,GRP[1],[10,4,"start"],1],
["Delhi",28.65,77.22,GRP[2],[-10,-5,"end"],1],
["Gurugram",28.46,77.03,GRP[2],[-10,4,"end"],1],
["Faridabad",28.41,77.32,GRP[2],[0,19,"middle"]],
["Noida",28.54,77.39,GRP[2],[10,4,"start"]],
["Greater Noida",28.47,77.50,GRP[2],0],
["Ghaziabad",28.67,77.45,GRP[2],[8,-8,"start"]],
["Rewari",28.19,76.62,GRP[3],[-10,4,"end"],1],
["Narnaul",28.04,76.11,GRP[3],[-10,4,"end"],1],
["Mahendragarh",28.28,76.15,GRP[3],[-10,4,"end"]],
["Charkhi Dadri",28.59,76.27,GRP[3],[-10,4,"end"]],
["Jhajjar",28.61,76.66,GRP[3],[10,4,"start"]],
["Rohtak",28.90,76.61,GRP[3],[10,4,"start"],1],
["Bhiwani",28.79,76.13,GRP[3],[-10,4,"end"],1],
["Hisar",29.15,75.72,GRP[3],[10,4,"start"],1],
["Fatehabad",29.52,75.45,GRP[3],[0,-11,"middle"]],
["Sirsa",29.53,75.03,GRP[3],[0,-11,"middle"],1]];
const prj=(la,lo)=>[40+(lo-74.85)*172,40+(29.75-la)*196];
(function(){const s=$("map");const pts=PL.map(p=>prj(p[1],p[2]));
 const hull=(Q=>{Q=[...Q].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of Q){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(const p of [...Q].reverse()){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}return lo.slice(0,-1).concat(up.slice(0,-1))})(pts);
 let h=`<defs><pattern id="dp" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="rgba(11,27,56,.08)"/></pattern></defs><rect width="600" height="640" fill="url(#dp)"/>`;
 h+=`<path class="blob" d="M${hull.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" L")}Z"/>`;
 h+=`<text class="stl" x="300" y="118" text-anchor="middle">HARYANA</text><text class="stl" x="80" y="560">RAJASTHAN</text><text class="stl" x="570" y="400" text-anchor="end">UTTAR PRADESH</text>`;
 const A=pts[0];
 pts.slice(1).forEach(([x,y])=>{const mx=(A[0]+x)/2,my=(A[1]+y)/2,dx=x-A[0],dy=y-A[1],k=.14;h+=`<path class="route" pathLength="1" d="M${A[0].toFixed(1)} ${A[1].toFixed(1)} Q${(mx-dy*k).toFixed(1)} ${(my+dx*k).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}"/>`});
 PL.forEach((p,i)=>{const [x,y]=pts[i],hq=i===0,lb=p[4];h+=`<g class="pt${hq?" hq":""}${p[5]?"":" mn"}" data-i="${i}" tabindex="0" role="button" aria-label="${p[0]}">${hq?`<circle class="ring" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10"/><circle class="ring r2" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10"/>`:""}<circle class="h" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14"/><circle class="d" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${hq?7:4}"/>${lb?`<text x="${(x+lb[0]).toFixed(1)}" y="${(y+lb[1]).toFixed(1)}" text-anchor="${lb[2]}">${p[0]}${hq?" · HQ":""}</text>`:""}</g>`});
 s.innerHTML=h;
 const tip=$("tip"),mc=s.parentElement;
 const show=(g,on)=>{if(!on){tip.classList.remove("on");return}const p=PL[+g.dataset.i],r=mc.getBoundingClientRect(),c=g.querySelector(".d").getBoundingClientRect();tip.textContent=p[0]+" · "+p[3];tip.style.left=(c.left+c.width/2-r.left)+"px";tip.style.top=(c.top-r.top)+"px";tip.classList.add("on")};
 s.querySelectorAll(".pt").forEach(g=>{const i=+g.dataset.i;g.addEventListener("mouseenter",()=>{show(g,1);hl(i,1)});g.addEventListener("mouseleave",()=>{show(g,0);hl(i,0)});g.addEventListener("click",()=>placePick(i));g.addEventListener("keydown",e=>{if(e.key==="Enter")placePick(i)})})})();
$("plist").innerHTML=GRP.map(gn=>`<div class="grp"><span class="lbl">${gn}</span><div class="chips">${PL.map((p,i)=>p[3]==gn?`<button type="button" data-i="${i}"${i===0?' class="hq"':""} onmouseenter="hl(${i},1)" onmouseleave="hl(${i},0)" onclick="placePick(${i})">${p[0]}${i===0?" · HQ":""}</button>`:"").join("")}</div></div>`).join("");
function hl(i,on){const g=document.querySelector(`#map .pt[data-i="${i}"]`);if(g)g.classList.toggle("on",!!on);const b=document.querySelector(`#plist button[data-i="${i}"]`);if(b)b.classList.toggle("on",!!on)}
function placePick(i){const n=PL[i][0];toast(`Yes, PIYVO works in ${n}.`,["Talk to us",()=>{$("contact").scrollIntoView({behavior:"smooth"});$("c_loc").value=n}])}
$("fplaces").textContent="Where we work: "+PL.map(p=>p[0]).join(" · ")+", and the villages around them.";
const AREA=[/^11\d/,/^12[1-5]/,/^127/,/^201/,/^301/,/^321/,/^281/,/^303[35]/];
const inArea=z=>AREA.some(r=>r.test(z));
function checkPin(){const z=$("pin").value.trim(),r=$("pinr");r.className="";
 if(!/^\d{6}$/.test(z)){r.textContent="Please enter a valid 6-digit pincode.";return}
 if(inArea(z)){r.className="ok";r.innerHTML=`Yes, we already work in your area (${z}). <a href="#contact" onclick="document.getElementById('c_loc').value='${z}'">Talk to us</a>`}
 else r.innerHTML=`${z} isn't on our usual list, but we may still be able to help. <a href="${waLink("Hi PIYVO, do you work in pincode "+z+"?")}" target="_blank" rel="noopener">Ask us on WhatsApp</a>`}
$("pin").addEventListener("keydown",e=>{if(e.key==="Enter")checkPin()});

/* ---------- faq ---------- */
const FAQ=[["Where does PIYVO work?","We are based in Alwar and already work across Alwar and nearby towns (Bhiwadi, Neemrana, Rajgarh, Ramgarh, Lakshmangarh, Khedli and the villages around them), Bharatpur, Deeg, Mathura and Dausa, all of Delhi NCR, and Haryana from Rewari, Narnaul, Mahendragarh, Charkhi Dadri, Jhajjar and Rohtak to Bhiwani, Hisar, Fatehabad and Sirsa."],
["How do I pay for an online order?","Place your order on the site and our team confirms the final price and delivery with you on call or WhatsApp. You can then pay online by UPI or card through a secure payment link, or choose cash on delivery."],
["What is the difference between Signature and Signature Black?","Both purify with RO, UV and UF and add back minerals for a natural taste. The Signature (₹8,000) has a white body with an azure or copper accent. The Signature Black (₹10,000) has a graphite body, brushed-metal trim and a see-through tank."],
["What is the TDS controller?","An optional add-on that lets us set the final TDS of your water, typically around 100 ppm for a balanced taste. We adjust it to your source water and your preference at installation."],
["Can you build a plant to my exact requirement?","Yes. We design and manufacture plants from 500 LPH up to 5 lakh litres per day, plus STPs, softeners, pool and water park systems and zero-TDS lab water."],
["Do you offer servicing and AMC?","Yes. We offer installation, repairs, filter and membrane replacement, water testing and annual maintenance contracts for homes, businesses and plants, including purifiers from other brands."]];
$("faq").innerHTML=FAQ.map((f,i)=>`<div class="qa${i===0?" open":""}"><button type="button" aria-expanded="${i===0}" onclick="faqT(this)">${f[0]}<i></i></button><div class="ans"><div><p>${f[1]}</p></div></div></div>`).join("");
function faqT(b){const q=b.parentElement,o=!q.classList.contains("open");q.classList.toggle("open",o);b.setAttribute("aria-expanded",String(o))}
$("c_need").innerHTML=NEEDS.map(n=>`<option>${n}</option>`).join("");

/* ---------- bag & checkout ---------- */
let cart=[];try{cart=JSON.parse(localStorage.getItem("piyvo_cart")||"[]").filter(c=>c&&byId(c.id)).map(c=>({id:c.id,q:Math.max(1,c.q|0),o:c.o||""}))}catch(e){cart=[]}
const lname=c=>byId(c.id).n+(c.o?" + "+c.o:"");
function save(bump){try{localStorage.setItem("piyvo_cart",JSON.stringify(cart))}catch(e){}const n=cart.reduce((a,b)=>a+b.q,0),b=$("cnt");b.textContent=n;b.classList.toggle("z",!n);if(bump!==false){b.classList.add("bump");setTimeout(()=>b.classList.remove("bump"),260)}}
function add(id,o,silent){o=o||"";const l=cart.find(c=>c.id==id&&c.o==o);l?l.q++:cart.push({id,q:1,o});save();if(!silent){const p=byId(id);toast(`${p.m=="buy"?"Added to your bag":"Added to your enquiry"}: ${esc(lname({id,o}))}`,["View",openCart])}}
function buyNow(id,o){o=o||"";if(!cart.find(c=>c.id==id&&c.o==o))add(id,o,true);openCart();checkout()}
function chg(i,d){const l=cart[i];if(!l)return;l.q+=d;if(l.q<1)cart.splice(i,1);save();renderCart()}
function openCart(){document.querySelectorAll(".toast").forEach(t=>t.remove());$("modal").classList.remove("open");renderCart();$("drawer").classList.add("open");$("scrim").classList.add("on");lock(true)}
function renderCart(){$("dtitle").textContent="Your bag";
 if(!cart.length){$("cb").innerHTML=`<div class="okv"><div class="tick" style="background:var(--bg2)"><svg viewBox="0 0 24 24" style="stroke:var(--ink);stroke-dashoffset:0;animation:none">${I.bag}</svg></div><h3>Your bag is empty</h3><p>Explore the Signature collection and spares, or add plants to an enquiry.</p></div>`;$("cf").innerHTML=`<button type="button" class="btn ink block" onclick="closeAll();pick('All')">Browse the range</button>`;return}
 $("cb").innerHTML=cart.map((c,i)=>{const p=byId(c.id);return`<div class="li"><div class="th">${p.cut?`<img class="cut" src="${p.img}" alt="">`:`<img src="${p.img.replace(/w=900/,"w=200")}" alt="">`}</div><div class="t">${esc(lname(c))}<small>${p.pr?inr(p.pr)+(c.q>1?" × "+c.q:"")+(c.o?" · controller price on call":""):p.m=="buy"?"Price confirmed on call":"Custom quote"}</small></div><div class="qty"><button type="button" onclick="chg(${i},-1)" aria-label="Decrease">–</button><b>${c.q}</b><button type="button" onclick="chg(${i},1)" aria-label="Increase">+</button></div></div>`}).join("");
 const nb=cart.filter(c=>byId(c.id).m=="buy").length,nq=cart.length-nb,tot=cart.reduce((a,c)=>a+(byId(c.id).pr||0)*c.q,0);
 $("cf").innerHTML=(tot?`<div class="subt"><span>Subtotal</span><b>${inr(tot)}</b></div>`:"")+`<p class="dnote">${[nb?`${nb} item${nb>1?"s":""} to buy`:"",nq?`${nq} project${nq>1?"s":""} for a quote`:""].filter(Boolean).join(" · ")}. Our team confirms the final price with you before you pay.</p><button type="button" class="btn ink block" onclick="checkout()">Checkout ${svg("arrow")}</button>`}
function payPick(el){document.querySelectorAll(".pay label").forEach(l=>l.classList.toggle("on",l.contains(el)))}
function checkout(){$("dtitle").textContent="Checkout";
 const PM=[["Pay online (UPI / card link)","Pay online","UPI or card, through a secure link once we confirm your order"],["Cash on delivery","Cash on delivery","Pay when it's delivered and installed"],["Call me first","Call me first","Talk to our team before deciding"]];
 $("cb").innerHTML=`<div class="steps"><i class="on"></i><i class="on"></i><i></i></div><form id="co" onsubmit="placeOrder(event)" style="display:grid;gap:14px">
 <div><label class="f" for="o_name">Full name</label><input class="fi" id="o_name" required autocomplete="name"></div>
 <div><label class="f" for="o_phone">Mobile</label><input class="fi" id="o_phone" required inputmode="tel" autocomplete="tel" pattern="[0-9+ \\-]{10,15}" placeholder="10-digit mobile"></div>
 <div><label class="f" for="o_addr">Delivery address</label><textarea class="fi" id="o_addr" required style="min-height:84px" autocomplete="street-address"></textarea></div>
 <div><label class="f" for="o_pin">Pincode</label><input class="fi" id="o_pin" required maxlength="6" pattern="[0-9]{6}" inputmode="numeric" autocomplete="postal-code"></div>
 <div><span class="lbl">Payment</span><div class="pay">${PM.map((x,i)=>`<label${i?"":' class="on"'}><input type="radio" name="pm" value="${x[0]}"${i?"":" checked"} onchange="payPick(this)"><span>${x[1]}<small>${x[2]}</small></span></label>`).join("")}</div></div>
 <input class="hp" id="o_bot" tabindex="-1" autocomplete="off" aria-hidden="true"></form>`;
 $("cf").innerHTML=`<button class="btn ink block" type="submit" form="co">Place order</button><button type="button" class="btn line block" style="margin-top:10px" onclick="renderCart()">Back to bag</button>`}
function placeOrder(e){e.preventDefault();if($("o_bot").value)return;
 const z=$("o_pin").value.trim(),id="PV"+Date.now().toString(36).toUpperCase().slice(-6);
 const items=cart.map(c=>{const p=byId(c.id);return`${lname(c)} × ${c.q}${p.pr?" @ "+inr(p.pr):p.m=="quote"?" (quote)":""}`}).join("\n");
 const pm=(document.querySelector("[name=pm]:checked")||{}).value||"";
 const tot=cart.reduce((a,c)=>a+(byId(c.id).pr||0)*c.q,0);
 const data={id,name:$("o_name").value.trim(),phone:$("o_phone").value.trim(),address:$("o_addr").value.trim(),pincode:z,payment:pm,items};
 try{const o=JSON.parse(localStorage.getItem("piyvo_orders")||"[]");o.push({...data,at:new Date().toISOString()});localStorage.setItem("piyvo_orders",JSON.stringify(o))}catch(x){}
 const url=waLink(`New PIYVO order ${id}\n\n${items}${tot?"\nSubtotal: "+inr(tot):""}\n\nPayment: ${pm}\nName: ${data.name}\nMobile: ${data.phone}\nAddress: ${data.address}, ${z}`);
 window.open(url,"_blank","noopener");
 cart=[];save();$("dtitle").textContent="Almost done";
 $("cb").innerHTML=`<div class="steps"><i class="on"></i><i class="on"></i><i class="on"></i></div>`+okHTML(`Order ${id} is ready to send`,`Send the WhatsApp message that just opened so our team can confirm the price, payment and delivery.${inArea(z)?"":" We'll also confirm that we can reach your pincode."}`,url,"Send order on WhatsApp");
 $("cf").innerHTML=`<button type="button" class="btn line block" onclick="closeAll()">Continue browsing</button>`}
addEventListener("keydown",e=>{if(e.key==="Escape"){closeAll();mnav(0)}});

/* ---------- magnetic buttons ---------- */
if(FINE&&!REDUCE)document.querySelectorAll(".mag").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.16}px,${(e.clientY-r.top-r.height/2)*.26}px)`});b.addEventListener("mouseleave",()=>{b.style.transform=""})});

/* ---------- start ---------- */
save(false);
let started=false;
function start(){if(started)return;started=true;$("pre").classList.add("done");watch()}
addEventListener("load",()=>setTimeout(start,300));setTimeout(start,1500);
