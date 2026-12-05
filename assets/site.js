/* PIYVO site v7 */
"use strict";
const $=id=>document.getElementById(id),WA="919413033887";
const X='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const I={
home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M12 11.5c-1.8 2.3-2.4 3-2.4 4.1a2.4 2.4 0 0 0 4.8 0c0-1.1-.6-1.8-2.4-4.1z"/>',
office:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/>',
hotel:'<path d="M3 20h18M5 20V8l7-4 7 4v12"/><path d="M9 20v-5h6v5M9 10h.01M15 10h.01"/>',
factory:'<path d="M3 21V10l6 3V9l6 3V6l6 3v12z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
lab:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
society:'<path d="M3 21h18M5 21V5h6v16M13 21V9h6v12"/><path d="M7 9h2M7 13h2M15 13h2M15 17h2"/>',
pool:'<path d="M3 17c2 0 2-1.5 4-1.5S9 17 11 17s2-1.5 4-1.5 2 1.5 4 1.5h2M3 21c2 0 2-1.5 4-1.5S9 21 11 21s2-1.5 4-1.5 2 1.5 4 1.5h2"/><path d="M8 14V5a2 2 0 0 1 4 0M14 14V5a2 2 0 0 1 4 0M8 9h6"/>',
school:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>',
drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
bore:'<path d="M12 2v14M8 12l4 4 4-4"/><path d="M4 20h16"/><path d="M6 20c0-2 2.7-3 6-3s6 1 6 3"/>',
muni:'<path d="M3 10h8v4H3zM11 11h6a3 3 0 0 1 3 3v2"/><path d="M20 19.5c0 .8-.7 1.5-1.5 1.5S17 20.3 17 19.5c0-.8 1.5-2.5 1.5-2.5s1.5 1.7 1.5 2.5z"/>',
tank:'<rect x="5" y="5" width="14" height="15" rx="2"/><path d="M5 10h14M9 3h6"/>',
q:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/>',
tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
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
move:'<path d="M5 9l-3 3 3 3M19 9l3 3-3 3M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M12 2v20"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
pin:'<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
chat:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
truck:'<path d="M2 6h12v10H2zM14 9h4.5L22 12.5V16h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
store:'<path d="M3 9l2-5h14l2 5"/><path d="M4 9v11h16V9"/><path d="M3 9h18M9 20v-6h6v6"/>'};
const svg=(k,c)=>`<svg viewBox="0 0 24 24" class="i${c?" "+c:""}" aria-hidden="true">${I[k]||I.drop}</svg>`;
const inr=n=>"₹"+Number(n).toLocaleString("en-IN");
const mqm=q=>!!(window.matchMedia&&window.matchMedia(q).matches);
const FINE=mqm("(hover:hover) and (pointer:fine)"),REDUCE=mqm("(prefers-reduced-motion: reduce)");
const waLink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const norm=s=>String(s==null?"":s).toLowerCase().replace(/&/g," and ").replace(/[^a-z0-9₹]+/g," ").trim();
const sm=s=>s.replace(/\.webp$/,"-s.webp");

/* PIYVO system illustrations: one shared <defs>, one drawing per kind (viewBox 0 0 400 480) */
const ARTDEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<linearGradient id="aW" x1="0" x2="1"><stop offset="0" stop-color="#E4E9EF"/><stop offset=".32" stop-color="#FFFFFF"/><stop offset=".62" stop-color="#F3F5F8"/><stop offset="1" stop-color="#CBD3DD"/></linearGradient>
<linearGradient id="aWh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#F0F3F6"/><stop offset="1" stop-color="#CCD4DE"/></linearGradient>
<linearGradient id="aS" x1="0" x2="1"><stop offset="0" stop-color="#8F9AA8"/><stop offset=".28" stop-color="#E6EAEF"/><stop offset=".42" stop-color="#FFFFFF"/><stop offset=".72" stop-color="#BCC5D0"/><stop offset="1" stop-color="#848F9D"/></linearGradient>
<linearGradient id="aSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F5F7F9"/><stop offset=".55" stop-color="#C7CED8"/><stop offset="1" stop-color="#8E99A7"/></linearGradient>
<linearGradient id="aB" x1="0" x2="1"><stop offset="0" stop-color="#174FA8"/><stop offset=".3" stop-color="#3A86E8"/><stop offset=".44" stop-color="#9DCCFB"/><stop offset=".62" stop-color="#4A93EC"/><stop offset="1" stop-color="#16469A"/></linearGradient>
<linearGradient id="aBh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9DCCFB"/><stop offset=".45" stop-color="#3A86E8"/><stop offset="1" stop-color="#174FA8"/></linearGradient>
<linearGradient id="aG" x1="0" x2="1"><stop offset="0" stop-color="#3A86E8" stop-opacity=".42"/><stop offset=".4" stop-color="#BFE0FF" stop-opacity=".28"/><stop offset="1" stop-color="#2C6FD0" stop-opacity=".5"/></linearGradient>
<linearGradient id="aN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B3360"/><stop offset="1" stop-color="#0B1B38"/></linearGradient>
<linearGradient id="aQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BE0F7"/><stop offset="1" stop-color="#2E97D8"/></linearGradient>
<linearGradient id="aC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E2E6EB"/><stop offset="1" stop-color="#B7BEC8"/></linearGradient>
<radialGradient id="aSd"><stop offset="0" stop-color="#2B3441" stop-opacity=".34"/><stop offset="1" stop-color="#2B3441" stop-opacity="0"/></radialGradient>
</defs></svg>`;
const shadow=(cx,w)=>`<ellipse cx="${cx}" cy="432" rx="${w}" ry="14" fill="url(#aSd)"/>`;
// vertical cylinder with domed top
const vcyl=(x,y,w,h,fill,dome)=>`<path d="M${x} ${y+(dome?w*.45:0)}${dome?` Q${x} ${y} ${x+w/2} ${y} Q${x+w} ${y} ${x+w} ${y+w*.45}`:` L${x+w} ${y}`} V${y+h-6} Q${x+w} ${y+h} ${x+w/2} ${y+h} Q${x} ${y+h} ${x} ${y+h-6}Z" fill="url(#${fill})"/>`;
// horizontal cylinder with end caps
const hcyl=(x,y,l,d,cap)=>`<rect x="${x}" y="${y}" width="${l}" height="${d}" rx="${d*.18}" fill="url(#aWh)"/><rect x="${x-6}" y="${y-2}" width="12" height="${d+4}" rx="5" fill="${cap||"url(#aN)"}"/><rect x="${x+l-6}" y="${y-2}" width="12" height="${d+4}" rx="5" fill="${cap||"url(#aN)"}"/>`;
const ART={
"ro-c":`${shadow(200,150)}
<rect x="78" y="108" width="12" height="318" rx="3" fill="url(#aS)"/><rect x="310" y="108" width="12" height="318" rx="3" fill="url(#aS)"/>
<rect x="78" y="104" width="244" height="12" rx="4" fill="url(#aSh)"/><rect x="78" y="262" width="244" height="9" rx="3" fill="url(#aSh)"/><rect x="72" y="412" width="256" height="14" rx="4" fill="url(#aSh)"/>
${hcyl(104,132,192,34)}${hcyl(104,176,192,34)}${hcyl(104,220,192,34)}
<rect x="112" y="141" width="56" height="5" rx="2" fill="#3A86E8" opacity=".85"/><rect x="112" y="185" width="56" height="5" rx="2" fill="#3A86E8" opacity=".85"/><rect x="112" y="229" width="56" height="5" rx="2" fill="#3A86E8" opacity=".85"/>
<g>${[104,152,200].map(x=>`<rect x="${x}" y="294" width="38" height="104" rx="10" fill="url(#aG)" stroke="#9DB7D6" stroke-width="1.2"/><rect x="${x+9}" y="306" width="20" height="84" rx="5" fill="#FFFFFF" opacity=".92"/><rect x="${x-3}" y="284" width="44" height="14" rx="4" fill="url(#aN)"/>`).join("")}</g>
<path d="M123 284 V276 H270" fill="none" stroke="#AEB8C4" stroke-width="5" stroke-linecap="round"/>
<circle cx="252" cy="304" r="17" fill="#fff" stroke="#0B1B38" stroke-width="3"/><path d="M252 304 L262 296" stroke="#0B1B38" stroke-width="2.5" stroke-linecap="round"/><circle cx="252" cy="304" r="2.5" fill="#0B1B38"/>
<rect x="240" y="334" width="62" height="64" rx="7" fill="url(#aW)" stroke="#D3DAE3"/><rect x="249" y="343" width="44" height="22" rx="3" fill="url(#aN)"/><text x="271" y="359" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="11" font-weight="600" fill="#7FD3F5">100</text><circle cx="256" cy="381" r="4.5" fill="#2BB5E8"/><circle cx="271" cy="381" r="4.5" fill="#46C37B"/><circle cx="286" cy="381" r="4.5" fill="#D9DEE5"/>`,
"ro-i":`${shadow(200,175)}
<rect x="36" y="402" width="328" height="20" rx="4" fill="url(#aSh)"/>
<rect x="54" y="140" width="12" height="264" rx="3" fill="url(#aS)"/><rect x="334" y="140" width="12" height="264" rx="3" fill="url(#aS)"/><rect x="54" y="136" width="292" height="12" rx="4" fill="url(#aSh)"/><rect x="54" y="258" width="292" height="9" rx="3" fill="url(#aSh)"/>
${hcyl(84,160,232,40)}${hcyl(84,210,232,40)}
<rect x="96" y="170" width="70" height="6" rx="3" fill="#3A86E8" opacity=".8"/><rect x="96" y="220" width="70" height="6" rx="3" fill="#3A86E8" opacity=".8"/>
<path d="M110 300 V280 H300" fill="none" stroke="#AEB8C4" stroke-width="7" stroke-linecap="round"/>
${vcyl(84,300,46,100,"aS",false)}<rect x="80" y="252" width="54" height="52" rx="8" fill="url(#aB)"/><rect x="88" y="244" width="38" height="10" rx="4" fill="url(#aN)"/>
${[0,1,2,3].map(i=>`<rect x="86" y="${318+i*18}" width="42" height="3" rx="1.5" fill="#8E99A7" opacity=".5"/>`).join("")}
<rect x="208" y="292" width="112" height="104" rx="9" fill="url(#aW)" stroke="#D3DAE3"/><rect x="220" y="304" width="88" height="34" rx="4" fill="url(#aN)"/><text x="264" y="327" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="13" font-weight="600" fill="#7FD3F5">1000 LPH</text>
<circle cx="232" cy="358" r="6" fill="#2BB5E8"/><circle cx="252" cy="358" r="6" fill="#46C37B"/><circle cx="272" cy="358" r="6" fill="#D9DEE5"/><rect x="288" y="350" width="20" height="30" rx="4" fill="url(#aN)"/><rect x="222" y="374" width="56" height="6" rx="3" fill="#D9DEE5"/>`,
"plant":`${shadow(205,180)}
${vcyl(226,104,138,322,"aW",true)}<path d="M240 150 H350" stroke="#D3DAE3" stroke-width="2"/><path d="M240 250 H350 M240 350 H350" stroke="#DDE3EA" stroke-width="2"/>
${[0,1,2,3,4,5,6,7,8,9].map(i=>`<rect x="336" y="${150+i*26}" width="16" height="3" rx="1.5" fill="#8E99A7"/>`).join("")}<rect x="334" y="146" width="3" height="270" fill="#8E99A7"/><rect x="351" y="146" width="3" height="270" fill="#8E99A7"/>
${vcyl(36,168,64,256,"aB",true)}${vcyl(112,168,64,256,"aB",true)}
<rect x="52" y="146" width="32" height="24" rx="5" fill="url(#aN)"/><circle cx="68" cy="146" r="9" fill="#fff" stroke="#0B1B38" stroke-width="3"/>
<rect x="128" y="146" width="32" height="24" rx="5" fill="url(#aN)"/><circle cx="144" cy="146" r="9" fill="#fff" stroke="#0B1B38" stroke-width="3"/>
<path d="M84 160 H128 M160 160 H200 V330" fill="none" stroke="#AEB8C4" stroke-width="6" stroke-linecap="round"/>
<rect x="186" y="320" width="150" height="104" rx="6" fill="none"/>
${hcyl(196,336,150,30)}${hcyl(196,376,150,30)}
<rect x="186" y="412" width="174" height="12" rx="4" fill="url(#aSh)"/>`,
"stp":`${shadow(200,180)}
<rect x="196" y="122" width="22" height="70" rx="4" fill="url(#aS)"/><rect x="58" y="150" width="86" height="58" rx="9" fill="url(#aW)" stroke="#D3DAE3"/><circle cx="88" cy="179" r="17" fill="none" stroke="#9AA5B2" stroke-width="3"/><path d="M88 162 V196 M71 179 H105 M76 167 L100 191 M100 167 L76 191" stroke="#B9C2CD" stroke-width="2"/><rect x="114" y="166" width="22" height="26" rx="3" fill="url(#aN)"/>
<path d="M144 176 H207 V196" fill="none" stroke="#AEB8C4" stroke-width="6" stroke-linecap="round"/>
<rect x="36" y="210" width="328" height="214" rx="6" fill="url(#aC)"/>
<rect x="50" y="222" width="94" height="190" fill="#8DA39A"/><rect x="156" y="222" width="94" height="190" fill="#7FB4CF"/><rect x="262" y="222" width="88" height="190" fill="url(#aQ)"/>
<rect x="50" y="222" width="94" height="26" fill="#C9CED6"/><rect x="156" y="222" width="94" height="26" fill="#C9CED6"/><rect x="262" y="222" width="88" height="26" fill="#C9CED6"/>
<path d="M50 252 q12 -5 24 0 t24 0 t24 0 t22 0 M156 252 q12 -5 24 0 t24 0 t24 0 t22 0 M262 252 q11 -5 22 0 t22 0 t22 0 t22 0" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>
<rect x="144" y="216" width="12" height="196" fill="url(#aSh)"/><rect x="250" y="216" width="12" height="196" fill="url(#aSh)"/>
${[[176,380,7],[196,350,5],[222,392,6],[186,312,4],[232,330,5],[204,280,4],[226,290,3],[172,290,3],[214,368,4]].map(b=>`<circle cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="#fff" opacity=".85"/>`).join("")}
<path d="M207 196 V396" stroke="#E9EDF1" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>
<rect x="356" y="300" width="30" height="14" rx="3" fill="url(#aSh)"/><path d="M383 322 q-6 10 0 16 q6 -6 0 -16z" fill="#3A86E8"/>`,
"pool":`${shadow(200,185)}
${vcyl(262,150,74,124,"aB",true)}<rect x="282" y="128" width="34" height="24" rx="5" fill="url(#aN)"/><circle cx="299" cy="128" r="10" fill="#fff" stroke="#0B1B38" stroke-width="3"/>
${vcyl(208,236,40,40,"aS",false)}<rect x="202" y="226" width="52" height="16" rx="5" fill="url(#aB)"/><path d="M248 258 H262" stroke="#AEB8C4" stroke-width="6"/>
<path d="M24 420 L64 296 H336 L376 420 Z" fill="#F4F6F8"/><path d="M46 408 L78 306 H322 L354 408 Z" fill="url(#aQ)"/>
<path d="M84 330 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 M70 366 q22 -8 44 0 t44 0 t44 0 t44 0 t44 0 M60 396 q24 -8 48 0 t48 0 t48 0 t48 0 t48 0" fill="none" stroke="#fff" stroke-width="2.4" opacity=".55"/>
<path d="M300 300 V250 a14 14 0 0 1 28 0 M318 300 V256" fill="none" stroke="#B9C2CD" stroke-width="5" stroke-linecap="round"/>
<path d="M24 420 L64 296 H336 L376 420" fill="none" stroke="#DDE3EA" stroke-width="3"/>`,
"park":`${shadow(200,185)}
<path d="M70 92 C150 92 160 150 120 190 C80 230 110 270 190 280 C250 288 270 300 286 318" fill="none" stroke="#174FA8" stroke-width="30" stroke-linecap="round"/>
<path d="M70 92 C150 92 160 150 120 190 C80 230 110 270 190 280 C250 288 270 300 286 318" fill="none" stroke="#5AA9F0" stroke-width="22" stroke-linecap="round"/>
<path d="M70 86 C150 86 156 146 116 186 C78 226 108 264 190 274" fill="none" stroke="#BFE0FF" stroke-width="5" stroke-linecap="round" opacity=".8"/>
<rect x="62" y="96" width="9" height="210" fill="url(#aS)"/><rect x="112" y="200" width="9" height="106" fill="url(#aS)"/><rect x="186" y="286" width="9" height="30" fill="url(#aS)"/>
<rect x="46" y="76" width="44" height="14" rx="4" fill="url(#aSh)"/>
<path d="M24 420 L64 306 H336 L376 420 Z" fill="#F4F6F8"/><path d="M46 410 L78 316 H322 L354 410 Z" fill="url(#aQ)"/>
<path d="M90 340 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 M72 374 q22 -8 44 0 t44 0 t44 0 t44 0 t44 0" fill="none" stroke="#fff" stroke-width="2.4" opacity=".55"/>
<ellipse cx="292" cy="326" rx="26" ry="7" fill="#fff" opacity=".7"/>
${vcyl(318,196,52,94,"aB",true)}<rect x="330" y="180" width="28" height="18" rx="4" fill="url(#aN)"/>`,
"soft":`${shadow(205,130)}
${vcyl(104,150,84,276,"aB",true)}<rect x="104" y="250" width="84" height="22" fill="#fff" opacity=".9"/><text x="146" y="266" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="11" font-weight="600" letter-spacing="1" fill="#0B1B38">RESIN</text>
<rect x="110" y="96" width="72" height="58" rx="10" fill="url(#aN)"/><rect x="122" y="108" width="48" height="20" rx="3" fill="#0E2A55"/><text x="146" y="123" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="11" font-weight="600" fill="#7FD3F5">12:00</text><circle cx="134" cy="141" r="4" fill="#2BB5E8"/><circle cx="158" cy="141" r="4" fill="#D9DEE5"/>
${vcyl(218,246,98,180,"aW",false)}<ellipse cx="267" cy="246" rx="49" ry="10" fill="#DCE2EA"/><rect x="226" y="238" width="82" height="12" rx="6" fill="url(#aN)"/>
<rect x="234" y="300" width="24" height="96" rx="6" fill="#E9EDF2" stroke="#D3DAE3"/><rect x="236" y="340" width="20" height="54" rx="5" fill="#fff"/>
<path d="M182 120 C214 120 232 150 236 238" fill="none" stroke="#0B1B38" stroke-width="3" stroke-linecap="round"/>`,
"lab":`${shadow(200,150)}
<rect x="88" y="140" width="190" height="276" rx="20" fill="url(#aW)" stroke="#D3DAE3"/>
<rect x="110" y="166" width="146" height="78" rx="9" fill="url(#aN)"/><text x="183" y="214" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-size="40" fill="#7FD3F5">0.0</text><text x="183" y="234" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="10" font-weight="600" fill="#9CB3D6">ppm TDS</text>
<circle cx="134" cy="272" r="9" fill="#EEF1F5" stroke="#C9D1DB"/><circle cx="160" cy="272" r="9" fill="#EEF1F5" stroke="#C9D1DB"/><circle cx="186" cy="272" r="9" fill="#2BB5E8"/>
<rect x="110" y="300" width="146" height="94" rx="10" fill="#F1F4F7"/><path d="M118 316 H248 M118 334 H248 M118 352 H248 M118 370 H248" stroke="#E1E6EC" stroke-width="2"/>
<path d="M278 186 H316 Q330 186 330 200 V262" fill="none" stroke="url(#aN)" stroke-width="9" stroke-linecap="round"/><rect x="320" y="258" width="20" height="16" rx="4" fill="url(#aN)"/>
<path d="M330 280 V292" stroke="#5AA9F0" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 5"/>
<path d="M302 312 H358 L352 418 H308 Z" fill="#fff" fill-opacity=".55" stroke="#B9C7D8" stroke-width="2"/><path d="M305 350 H355 L352 416 H308 Z" fill="#9DCCFB" opacity=".75"/><path d="M314 330 H330 M314 346 H326" stroke="#B9C7D8" stroke-width="2"/>`,
"mem":`${shadow(200,160)}
${vcyl(56,112,74,312,"aW",false)}<ellipse cx="93" cy="112" rx="37" ry="9" fill="#E1E6EC"/><ellipse cx="93" cy="112" rx="13" ry="4" fill="#9AA5B2"/><rect x="56" y="190" width="74" height="60" fill="#3A86E8" opacity=".9"/><text x="93" y="226" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="13" font-weight="700" letter-spacing="1.5" fill="#fff">RO</text><rect x="54" y="146" width="78" height="8" rx="4" fill="url(#aN)"/>
${vcyl(158,180,58,244,"aW",false)}${Array.from({length:7},(_,i)=>`<rect x="${164+i*7.4}" y="196" width="3.2" height="212" rx="1.6" fill="#D3DAE3"/>`).join("")}<rect x="154" y="176" width="66" height="14" rx="5" fill="#D9DEE5"/><rect x="154" y="410" width="66" height="14" rx="5" fill="#D9DEE5"/>
<rect x="246" y="150" width="100" height="34" rx="8" fill="url(#aN)"/><rect x="232" y="158" width="16" height="16" rx="3" fill="url(#aSh)"/><rect x="344" y="158" width="16" height="16" rx="3" fill="url(#aSh)"/>
<path d="M254 184 H338 V398 Q338 424 312 424 H280 Q254 424 254 398 Z" fill="url(#aG)" stroke="#8FB5E0" stroke-width="1.5"/><rect x="274" y="196" width="44" height="214" rx="10" fill="#fff" opacity=".9"/>`,
"pump":`${shadow(200,150)}
<rect x="66" y="362" width="258" height="16" rx="4" fill="url(#aSh)"/>
<rect x="80" y="270" width="150" height="90" rx="14" fill="url(#aSh)"/>${Array.from({length:8},(_,i)=>`<rect x="${96+i*16}" y="276" width="5" height="78" rx="2.5" fill="#8E99A7" opacity=".35"/>`).join("")}
<rect x="62" y="280" width="26" height="70" rx="10" fill="url(#aN)"/>
<path d="M228 266 H270 Q302 266 302 298 V334 Q302 362 274 362 H228 Z" fill="url(#aBh)"/><circle cx="262" cy="314" r="20" fill="#2C6FD0" opacity=".55"/>
<rect x="272" y="206" width="16" height="62" fill="url(#aS)"/><rect x="266" y="252" width="28" height="10" rx="3" fill="url(#aSh)"/>
<circle cx="280" cy="180" r="30" fill="#fff" stroke="#0B1B38" stroke-width="5"/><path d="M262 188 A20 20 0 0 1 298 188" fill="none" stroke="#D9DEE5" stroke-width="4"/><path d="M280 180 L294 166" stroke="#0B1B38" stroke-width="3" stroke-linecap="round"/><circle cx="280" cy="180" r="4" fill="#0B1B38"/>
<path d="M302 320 H352" stroke="#AEB8C4" stroke-width="12"/><rect x="330" y="296" width="18" height="48" rx="4" fill="url(#aSh)"/><rect x="320" y="282" width="38" height="10" rx="4" fill="url(#aN)"/>`};
const art=(k,lab)=>{let s=ART[k]||ART["ro-c"];if(lab)s=s.replace(/>(100|1000 LPH)<\/text>/,">"+lab+"</text>");return`<svg class="art" viewBox="0 0 400 480" aria-hidden="true">${s}</svg>`};
document.body.insertAdjacentHTML("afterbegin",ARTDEFS);

/* ---------- data ---------- */
const P=[
{id:1,cat:"Domestic",n:"PIYVO Signature Azure",d:"Our signature home purifier in white with an azure accent, an LED panel and a tank level window.",img:"img/p-azure.webp",cut:1,c:"azure",m:"buy",b:"Signature",pr:8000,k:"blue home ro purifier",s:{"Purification":"RO + UV + UF + Mineral & Alkaline","TDS controller":"Optional add-on","Display":"LED status panel with touch keys","Tank":"Level window on the front","Finish":"White with azure accents"}},
{id:2,cat:"Domestic",n:"PIYVO Signature Copper",d:"The Signature in white with a warm copper accent, made to look as good as the water tastes.",img:"img/p-copper.webp",cut:1,c:"copper",m:"buy",b:"Signature",pr:8000,k:"home ro purifier",s:{"Purification":"RO + UV + UF + Mineral & Alkaline","TDS controller":"Optional add-on","Display":"LED status panel with touch keys","Tank":"Level window on the front","Finish":"White with copper accents"}},
{id:3,cat:"Domestic",n:"PIYVO Signature Black",d:"Graphite body, brushed-metal trim and a see-through tank. Our most premium home purifier.",img:"img/p-black.webp",cut:1,c:"black",m:"buy",b:"Signature Black",pr:10000,k:"graphite premium home ro purifier",s:{"Purification":"RO + UV + UF + Mineral & Alkaline","TDS controller":"Optional add-on","Display":"Power, tank-full and purifying indicators","Tank":"Transparent, see your water level","Finish":"Graphite with metal trim"}},
{id:4,cat:"Commercial",n:"Commercial RO 25 LPH",d:"Compact, reliable purification for shops, clinics and small offices.",a:"ro-c",al:"25",m:"quote",b:"",k:"shop clinic office",s:{"Capacity":"25 litres per hour","Technology":"RO + UV","Ideal for":"Shops, clinics, small offices","Installation":"By PIYVO technicians"}},
{id:5,cat:"Commercial",n:"Commercial RO 50 LPH",d:"Steady output for busy offices, cafés and restaurants.",a:"ro-c",al:"50",m:"quote",b:"",k:"office cafe restaurant",s:{"Capacity":"50 litres per hour","Technology":"RO + UV","Ideal for":"Offices, cafés, restaurants","Installation":"By PIYVO technicians"}},
{id:6,cat:"Commercial",n:"Commercial RO 100 LPH",d:"For schools, hotels and institutions that run all day.",a:"ro-c",al:"100",m:"quote",b:"",k:"school hotel hospital institution",s:{"Capacity":"100 litres per hour","Technology":"RO + UV, softener option","Ideal for":"Schools, hotels, institutions","Installation":"By PIYVO technicians"}},
{id:7,cat:"Industrial",n:"Industrial RO Plant 500 LPH",d:"Stainless steel skid with complete pre-treatment.",a:"ro-i",al:"500 LPH",m:"quote",b:"Made to order",k:"factory plant steel",s:{"Capacity":"500 litres per hour","Pre-treatment":"Multimedia, carbon, softener","Build":"Stainless steel skid","Operation":"Automatic"}},
{id:8,cat:"Industrial",n:"Industrial RO Plant 1000 LPH",d:"Fully automatic plant with optional PLC control.",a:"ro-i",al:"1000 LPH",m:"quote",b:"Made to order",k:"factory plant plc automatic",s:{"Capacity":"1000 litres per hour","Pre-treatment":"Multimedia, carbon, softener","Control":"Automatic, PLC optional","Operation":"Continuous duty"}},
{id:9,cat:"Industrial",n:"Large Plants: 10,000 L to 5 Lakh L",d:"Engineered to your site and source water, from survey to commissioning.",a:"plant",m:"quote",b:"Custom",k:"township society large big plant water treatment",s:{"Capacity":"10,000 L to 5 lakh L per day","Design":"Site-specific engineering","Includes":"Survey, build, install, commissioning","Support":"Annual maintenance contracts"}},
{id:10,cat:"STP",n:"Sewage Treatment Plant (STP / ETP)",d:"Turn wastewater into reusable water for societies, hotels and industry.",a:"stp",m:"quote",b:"Custom",k:"sewage wastewater effluent reuse etp mbbr sbr",s:{"Capacity":"Custom","Process":"MBBR / SBR / as required","Output":"Treated water for reuse","Ideal for":"Societies, hotels, factories"}},
{id:11,cat:"Pools",n:"Swimming Pool Filtration",d:"Crystal-clear pools with filtration, circulation and dosing.",a:"pool",m:"quote",b:"",k:"swimming pool sand filter",s:{"Includes":"Sand filters, pumps, dosing","Ideal for":"Homes, hotels, clubs","Design":"Sized to pool volume"}},
{id:12,cat:"Pools",n:"Water Park Systems",d:"High-capacity filtration and circulation for rides and wave pools.",a:"park",m:"quote",b:"Custom",k:"water park resort wave pool slides",s:{"Includes":"Filtration, circulation, dosing","Ideal for":"Water parks and resorts","Design":"Engineered per attraction"}},
{id:13,cat:"Softeners",n:"Automatic Water Softener",d:"Removes hardness to protect pipes, geysers and machines.",a:"soft",m:"buy",b:"",k:"hard water hardness scaling salt geyser",s:{"Type":"Automatic, resin based","Ideal for":"Homes, hotels, industry","Benefit":"No scaling, softer water","Regeneration":"Salt"}},
{id:14,cat:"Lab",n:"Zero-TDS Lab Water System",d:"Ultra-pure water for laboratories, batteries and pharma.",a:"lab",m:"quote",b:"",k:"lab laboratory pharma battery dm demineralised ultra pure distilled",s:{"Output":"Near-zero TDS","Process":"RO + DM + polishing","Ideal for":"Labs, pharma, batteries"}},
{id:15,cat:"Components",n:"RO Membranes & Filters",d:"Membranes, cartridges and housings for most systems.",a:"mem",m:"buy",b:"",k:"membrane filter cartridge candle housing spare parts",s:{"Range":"Domestic to industrial sizes","Includes":"Membranes, cartridges, housings","Tip":"Share your model when ordering"}},
{id:16,cat:"Components",n:"Pumps, Valves & Spares",d:"Booster pumps, valves, gauges and spares.",a:"pump",m:"buy",b:"",k:"pump booster motor valve gauge spare parts",s:{"Range":"Booster pumps to industrial pumps","Includes":"Valves, gauges, fittings","Tip":"Share your model when ordering"}}];
const byId=id=>P.find(p=>p.id==id);
const priceOf=p=>p.pr?inr(p.pr):(p.m=="buy"?"Best price":"Custom quote");
const CATL={Domestic:"Home",STP:"STP / ETP",Pools:"Pools & parks",Lab:"Lab water"};
const NEEDS=["Home RO purifier","Commercial RO","Industrial plant","STP / ETP","Pool / Water park","Water softener","Lab / Zero-TDS water","Spares / service","Dealership / distribution","Other"];
/* business enquiries: key, label, icon, popular systems */
const USES=[["office","Office or shop","office",[4,5,6,13]],["hotel","Hotel or café","hotel",[6,13,7,10]],["factory","Factory","factory",[7,8,9,13]],["society","Housing society","society",[9,10,13]],["school","School or hospital","school",[6,8,14]],["lab","Laboratory","lab",[14,7]],["pool","Pool or water park","pool",[11,12]],["other","Something else","q",[9,10,13,15]]];
const CAPS=["Up to 2,000 L a day","2,000 to 25,000 L a day","25,000 L to 1 lakh L a day","Over 1 lakh L a day","Not sure yet"];
const useFor=id=>{const u=USES.find(x=>x[3].includes(id));return u?u[0]:""};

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
function toast(m,act){document.querySelectorAll(".toast").forEach(t=>t.remove());const d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.innerHTML=`<span>${m}</span>`+(act?`<button type="button">${act[0]}</button>`:"");if(act)d.querySelector("button").onclick=()=>{d.remove();act[1]()};document.body.appendChild(d);clearTimeout(toastT);toastT=setTimeout(()=>d.remove(),4200)}
function lock(on){document.body.classList.toggle("lock",on)}
function openM(cls){closePal(true);const m=$("modal");m.className="modal"+(cls?" "+cls:"");m.scrollTop=0;requestAnimationFrame(()=>m.classList.add("open"));$("drawer").classList.remove("open");$("scrim").classList.add("on");lock(true)}
function closeAll(){["drawer","modal"].forEach(i=>$(i).classList.remove("open"));$("scrim").classList.remove("on");lock(false)}
function mnav(o){const n=$("mnav");n.classList.toggle("open",!!o);n.setAttribute("aria-hidden",String(!o));lock(!!o)}
function go(sel){closePal(true);closeAll();const el=document.querySelector(sel);if(el)el.scrollIntoView({behavior:REDUCE?"auto":"smooth"})}
function tween(el,to,dur,fmt){fmt=fmt||(v=>v);const from=el.dataset.v!==undefined?+el.dataset.v:(+String(el.textContent).replace(/[^\d]/g,"")||0);el.dataset.v=to;if(REDUCE||from===to){el.textContent=fmt(to);return}const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/(dur||900)),e=1-Math.pow(1-k,3);el.textContent=fmt(Math.round(from+(to-from)*e));if(k<1)requestAnimationFrame(f)})(t0)}
function okHTML(h,p,url,label){return`<div class="okv"><div class="tick"><svg viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg></div><h3>${h}</h3><p>${p}</p>${url?`<a class="btn wa" href="${url}" target="_blank" rel="noopener">${label||"Open WhatsApp"}</a>`:""}</div>`}
function openWA(url){try{window.open(url,"_blank","noopener")}catch(e){}}
function thumb(p,sizes){return p.cut?`<img class="cut" src="${sm(p.img)}" srcset="${sm(p.img)} 480w, ${p.img} 960w" sizes="${sizes||"300px"}" alt="${esc(p.n)}" loading="lazy">`:art(p.a,p.al)}
const ok1=s=>String(s).replace(/[^\w\s-]/g,"");
$("yr").textContent=new Date().getFullYear();
document.addEventListener("error",e=>{const t=e.target;if(t&&t.tagName==="IMG")t.style.opacity=0},true);
if(!/Mac|iPhone|iPad/i.test(navigator.platform||navigator.userAgent||""))document.querySelectorAll(".kmod").forEach(k=>k.textContent="Ctrl K");

/* ---------- header, dock, progress, active section ---------- */
const hd=$("hd"),prog=$("prog"),himg=$("heroimg"),dock=$("dock"),hero=$("top");
const DARK=[...document.querySelectorAll("main>section[data-dark],footer[data-dark]")];
let lastY=window.scrollY||0;
function onScroll(){const y=window.scrollY||0,h=document.documentElement.scrollHeight-innerHeight,hb=hero.offsetHeight;
 hd.classList.toggle("s",y>20);
 let dk=false;for(const s of DARK){const r=s.getBoundingClientRect();if(r.top<38&&r.bottom>38){dk=true;break}}
 hd.classList.toggle("dk",dk);
 if(y>lastY+6&&y>560)hd.classList.add("up");else if(y<lastY-6||y<560)hd.classList.remove("up");lastY=y;
 prog.style.width=(h>0?y/h*100:0)+"%";
 const don=y>hb*.7;dock.classList.toggle("on",don);document.body.classList.toggle("dockon",don);
 if(himg&&y<hb&&!REDUCE)himg.style.setProperty("--py",(y*.16).toFixed(1)+"px")}
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",onScroll);onScroll();
const navA=[...document.querySelectorAll(".nav a,.dock a[href^='#']")];
const secIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navA.forEach(a=>a.classList.toggle("on",a.getAttribute("href")=="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main>section[id]").forEach(s=>secIO.observe(s));
document.addEventListener("focusin",e=>{if(e.target.matches&&e.target.matches("input:not([type=range]):not([type=checkbox]):not([type=radio]),textarea,select"))document.body.classList.add("typing")});
document.addEventListener("focusout",()=>document.body.classList.remove("typing"));

/* ---------- headline word reveal + scroll reveal ---------- */
function splitWords(el){let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(p=>{if(!p)return;if(/^\s+$/.test(p)){f.appendChild(document.createTextNode(p));return}const w=document.createElement("span"),s=document.createElement("span");w.className="w";s.textContent=p;s.style.setProperty("--i",i++);w.appendChild(s);f.appendChild(w)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=="BR")walk(c)})};walk(el)}
document.querySelectorAll(".split").forEach(splitWords);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -6% 0px"});
// .rvi starts fully clipped, so the observer cannot see it: watch its parent instead
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll(":scope>.rvi").forEach(x=>x.classList.add("in"));io2.unobserve(e.target)}}),{threshold:0,rootMargin:"0px 0px -8% 0px"});
function watch(){document.querySelectorAll(".rv:not(.in),.split:not(.in)").forEach(e=>io.observe(e));document.querySelectorAll(".rvi:not(.in)").forEach(e=>io2.observe(e.parentElement))}
document.querySelectorAll("[data-count]").forEach(el=>{const n=+el.dataset.count;new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(REDUCE)return;const t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/1700);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}).observe(el)});
/* caustic light only moves while it is on screen */
const cIO=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("play",e.isIntersecting&&!REDUCE)),{rootMargin:"120px"});
document.querySelectorAll(".caus").forEach(c=>cIO.observe(c));

/* ---------- hero: water quality demo, light, concierge ---------- */
let clean=false;
function tdsDemo(){clean=!clean;tween($("tds"),clean?100:850,1500);const m=$("meter");m.classList.toggle("clean",clean);m.firstElementChild.style.width=clean?"12%":"90%";$("tdsl").textContent=clean?"After PIYVO":"Tap water"}
setTimeout(tdsDemo,2600);setInterval(tdsDemo,5200);
if(FINE&&!REDUCE){const sp=$("spot");let tx=0,ty=0,x=0,y=0,raf=0;
 const loop=()=>{x+=(tx-x)*.12;y+=(ty-y)*.12;sp.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;raf=(Math.abs(tx-x)>.5||Math.abs(ty-y)>.5)?requestAnimationFrame(loop):0};
 hero.addEventListener("mousemove",e=>{const r=hero.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;if(!hero.classList.contains("lit")){x=tx;y=ty;hero.classList.add("lit")}if(!raf)raf=requestAnimationFrame(loop)});
 hero.addEventListener("mouseleave",()=>hero.classList.remove("lit"));
 document.querySelectorAll(".ct").forEach(t=>t.addEventListener("mousemove",e=>{const r=t.getBoundingClientRect();t.style.setProperty("--x",(e.clientX-r.left)+"px");t.style.setProperty("--y",(e.clientY-r.top)+"px")}))}

/* ---------- where we work: places, pincodes and town names ---------- */
const GRP=["Alwar & nearby","Bharatpur, Mathura & Dausa","Delhi NCR","Haryana"];
// name, lat, lon, group, label [dx, dy, anchor] (0 = name shows on hover), major town
const PL=[
["Alwar",27.553,76.605,GRP[0],[-17,7,"end"],1],
["Bhiwadi",28.21,76.86,GRP[0],[10,4,"start"]],
["Neemrana",27.99,76.38,GRP[0],[0,20,"middle"]],
["Rajgarh",27.24,76.62,GRP[0],[10,4,"start"]],
["Ramgarh",27.58,76.80,GRP[0],[10,-6,"start"]],
["Lakshmangarh",27.37,76.87,GRP[0],[10,4,"start"]],
["Khedli",27.20,77.03,GRP[0],[0,18,"middle"]],
["Thanagazi",27.27,76.32,GRP[0],[-10,4,"end"]],
["Akbarpur",27.47,76.52,GRP[0],0],
["Outer Jaipur",27.42,76.07,GRP[0],[-10,4,"end"],1],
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
const ALIAS={"gurgaon":"Gurugram","new delhi":"Delhi","delhi ncr":"Delhi","ncr":"Delhi","dadri":"Charkhi Dadri","charkhi":"Charkhi Dadri","noida extension":"Greater Noida","greater noida west":"Greater Noida","laxmangarh":"Lakshmangarh","lachhmangarh":"Lakshmangarh","mahendergarh":"Mahendragarh","hissar":"Hisar","fatehbad":"Fatehabad","narnol":"Narnaul","bhiwari":"Bhiwadi","neemrana":"Neemrana","thanagaji":"Thanagazi","thana gazi":"Thanagazi","thana gaji":"Thanagazi","shahpura":"Outer Jaipur","viratnagar":"Outer Jaipur","virat nagar":"Outer Jaipur","bairath":"Outer Jaipur","kotputli":"Outer Jaipur","paota":"Outer Jaipur","manoharpur":"Outer Jaipur","jamwa ramgarh":"Outer Jaipur","jamwaramgarh":"Outer Jaipur"};
const PALIAS={};Object.entries(ALIAS).forEach(([a,n])=>{PALIAS[n]=(PALIAS[n]?PALIAS[n]+" ":"")+a});
const AREA=[/^11\d/,/^12[1-5]/,/^127/,/^201/,/^301/,/^321/,/^281/,/^303[35]/,/^3031/];
const inArea=z=>AREA.some(r=>r.test(z));
function findPlace(raw){const q=norm(raw);if(q.length<3)return-1;if(ALIAS[q])return PL.findIndex(p=>p[0]==ALIAS[q]);
 let i=PL.findIndex(p=>norm(p[0])==q);if(i<0)i=PL.findIndex(p=>norm(p[0]).startsWith(q));
 if(i<0)i=PL.findIndex(p=>(" "+q+" ").includes(" "+norm(p[0])+" "));
 if(i<0){const a=Object.keys(ALIAS).find(k=>(" "+q+" ").includes(" "+k+" "));if(a)i=PL.findIndex(p=>p[0]==ALIAS[a])}
 return i}
const talk=v=>`<a href="#contact" onclick="prefill('${ok1(v)}')">Talk to us</a>`;
function prefill(v){const c=$("c_loc");if(c)c.value=v;closePal(true);closeAll()}
function areaAnswer(raw){const z=String(raw||"").trim();
 if(!z)return{ok:0,html:"Type your town or a 6-digit pincode."};
 const ask=(t,m)=>`<a href="${waLink(m)}" target="_blank" rel="noopener">${t}</a>`;
 if(/^[\d\s]+$/.test(z)){const d=z.replace(/\s/g,"");if(d.length!=6)return{ok:0,html:"Please enter a 6-digit pincode."};
  return inArea(d)?{ok:1,html:`Yes, we already work in your area (${d}). ${talk(d)}`}:{ok:0,html:`${d} is outside our service area, but we deliver PIYVO products anywhere in India. ${ask("Ask about installation","Hi PIYVO, I'm at pincode "+d+". Can you deliver and install here?")}`}}
 if(/^jaipur\b/.test(norm(z)))return{ok:1,html:`We work in outer Jaipur on the Alwar side, such as Shahpura, Viratnagar and Kotputli, and we deliver products anywhere in Jaipur. ${talk("Jaipur")}`};
 const i=findPlace(z);
 if(i>=0){const n=PL[i][0];return{ok:1,html:`Yes, PIYVO works in ${n=="Outer Jaipur"?"outer Jaipur on the Alwar side":n}${i===0?", our home town":""}. ${talk(n)}`}}
 return{ok:0,html:`${esc(z)} isn't one of our service towns yet, but we deliver PIYVO products anywhere in India. ${ask("Ask about installation","Hi PIYVO, I'm in "+z+". Can you deliver and install here?")}`}}
function areaOpen(){const a=$("harea");a.classList.add("open");setTimeout(()=>$("hpin").focus({preventScroll:true}),60)}
function heroArea(e){if(e)e.preventDefault();const r=areaAnswer($("hpin").value),o=$("hres");o.className="ares"+(r.ok?" ok":"");o.innerHTML=r.html}
$("hpin").addEventListener("input",()=>{const v=$("hpin").value.trim();if(/^\d{6}$/.test(v)||(v.length>=3&&findPlace(v)>=0))heroArea();else{$("hres").className="ares";$("hres").textContent=""}});

/* ---------- business enquiry sheet ---------- */
let QS={use:"",cap:"",sel:new Set()};
function openQuote(o){o=o||{};const m=$("modal");QS={use:o.use||"",cap:o.cap||"",sel:new Set(o.pid?[o.pid]:[])};
 m.innerHTML=`<button class="x" type="button" onclick="closeAll()" aria-label="Close">${X}</button><div class="mhead"><p class="kick">For business</p><h2>Tell us about your project</h2><p>Tap what fits. Our engineers will call you with a system sized to your site and your water.</p></div>
 <form class="mbody" id="qform" onsubmit="sendQuote(event)">
  <div><span class="lbl">It is for</span><div class="chipset" id="q-use">${USES.map(x=>`<button type="button" class="chip${x[0]==QS.use?" on":""}" data-v="${x[0]}" aria-pressed="${x[0]==QS.use}">${svg(x[2])}${x[1]}</button>`).join("")}</div></div>
  <div><span class="lbl">Water needed</span><div class="chipset" id="q-cap">${CAPS.map(c=>`<button type="button" class="chip${c==QS.cap?" on":""}" data-v="${c}" aria-pressed="${c==QS.cap}">${c}</button>`).join("")}</div></div>
  <div><span class="lbl">Interested in <em>(optional, tap to choose)</em></span><div class="recs" id="q-recs"></div></div>
  <div class="g2"><div><label class="f" for="q_name">Name or company</label><input class="fi" id="q_name" required autocomplete="name"></div><div><label class="f" for="q_phone">Mobile</label><input class="fi" id="q_phone" required inputmode="tel" autocomplete="tel" pattern="[0-9+ \\-]{10,15}" placeholder="10-digit mobile"></div></div>
  <div><label class="f" for="q_loc">Town or pincode</label><input class="fi" id="q_loc" placeholder="e.g. Rewari 123401" value="${esc(o.loc||"")}"></div>
  <div><label class="f" for="q_det">Anything else</label><textarea class="fi" id="q_det" style="min-height:84px" placeholder="Water source, timeline, site details">${esc(o.det||"")}</textarea></div>
  <input class="hp" id="q_bot" tabindex="-1" autocomplete="off" aria-hidden="true">
  <button class="btn ink block" type="submit">Send on WhatsApp ${svg("arrow")}</button>
  <p class="fnote">This opens WhatsApp with your request ready to send. You can also call +91 94130 33887.</p>
 </form>`;
 const mark=(id,v)=>$(id).querySelectorAll(".chip").forEach(c=>{const on=c.dataset.v==v;c.classList.toggle("on",on);c.setAttribute("aria-pressed",String(on))});
 $("q-use").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;QS.use=QS.use==b.dataset.v?"":b.dataset.v;mark("q-use",QS.use);qRecs()};
 $("q-cap").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;QS.cap=QS.cap==b.dataset.v?"":b.dataset.v;mark("q-cap",QS.cap)};
 $("q-recs").onclick=e=>{const b=e.target.closest("button");if(!b)return;const id=+b.dataset.id;QS.sel.has(id)?QS.sel.delete(id):QS.sel.add(id);b.classList.toggle("on",QS.sel.has(id));b.setAttribute("aria-pressed",String(QS.sel.has(id)))};
 qRecs();openM("sm")}
function qRecs(){const u=USES.find(x=>x[0]==QS.use);const ids=[...new Set([...QS.sel,...(u?u[3]:[4,7,9,10,11,13])])];
 $("q-recs").innerHTML=ids.map(id=>{const p=byId(id),on=QS.sel.has(id);return`<button type="button" class="${on?"on":""}" data-id="${id}" aria-pressed="${on}"><span class="rt">${thumb(p,"46px")}</span>${esc(p.n.replace(/^PIYVO /,""))}</button>`}).join("")}
function sendQuote(e){e.preventDefault();if($("q_bot").value)return;const g=id=>$(id).value.trim(),u=USES.find(x=>x[0]==QS.use),nm=g("q_name");
 const items=[...QS.sel].map(id=>byId(id).n).join(", ");
 const url=waLink(`Hi PIYVO, I'd like a quote.\nFor: ${u?u[1]:"-"}\nWater needed: ${QS.cap||"-"}\nInterested in: ${items||"-"}\nName: ${nm}\nMobile: ${g("q_phone")}\nLocation: ${g("q_loc")||"-"}\nDetails: ${g("q_det")||"-"}`);
 openWA(url);
 $("qform").outerHTML=`<div class="mbody">${okHTML(`Thank you${nm?", "+esc(nm.split(" ")[0]):""}.`,"WhatsApp has opened with your request ready to send. If it didn't open, tap below or call +91 94130 33887.",url)}</div>`}
function sendEnq(e,src){e.preventDefault();const f=e.target,g=n=>{const x=f.querySelector(`[name="${n}"]`);return x?x.value.trim():""};
 if(g("bot"))return;
 const d={name:g("name"),phone:g("phone"),loc:g("loc"),need:g("need"),det:g("det")};
 const url=waLink(`Hi PIYVO, I'd like a quote.\nNeed: ${d.need||"-"}\nName: ${d.name}\nMobile: ${d.phone}\nLocation: ${d.loc||"-"}\nDetails: ${d.det||"-"}`);
 openWA(url);
 f.innerHTML=okHTML(`Thank you${d.name?", "+esc(d.name.split(" ")[0]):""}.`,"WhatsApp has opened with your enquiry ready to send. If it didn't open, tap below or call +91 94130 33887.",url)}

/* ---------- Signature configurator (collection, Water Finder, product sheets) ---------- */
function cfgHTML(mini){
 return`<div class="cstage"><span class="ctag">PIYVO Signature</span><div class="glow"></div><div class="floor"></div><div class="shadow"></div><div class="prod">${Object.entries(COL).map(([k,c])=>`<img data-c="${k}" src="${byId(c.id).img}" alt="PIYVO ${MOD[c.model].name}${c.model=="sig"?" in "+c.name:""}" draggable="false" loading="lazy">`).join("")}<i class="shine"></i></div></div>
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
 const q=s=>root.querySelector(s);let first=true;const sh=q(".shine");
 const glint=()=>{if(REDUCE)return;sh.classList.remove("go");void sh.offsetWidth;sh.classList.add("go")};
 const upd=()=>{const p=byId(COL[st.c].id),o=q(".ctds").checked?"TDS controller":"";st.o=o;q(".addon").classList.toggle("on",!!o);q(".cwa").href=waLink(`Hi PIYVO, I'd like the ${p.n} (${inr(p.pr)})${o?" with a TDS controller":""}.`)};
 const set=c=>{st.c=c;const C=COL[c],M=MOD[C.model],p=byId(C.id);
  root.querySelectorAll(".prod img").forEach(im=>im.classList.toggle("on",im.dataset.c==c));
  root.querySelectorAll(".mtab").forEach(b=>{const on=b.dataset.m==C.model;b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on))});
  root.querySelectorAll(".sw").forEach(b=>{const on=b.dataset.c==c;b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on))});
  q(".cstage").style.setProperty("--glow",C.glow);sh.style.setProperty("--m",`url("${new URL(p.img,location.href).href}")`);
  q(".cname").textContent=p.n.replace(/^PIYVO /,"");q(".cdesc").textContent=M.d;q(".fname").textContent=C.name;
  if(q(".cfeat"))q(".cfeat").innerHTML=M.feat.map(f=>`<li>${svg(f[0])}${f[1]}</li>`).join("");
  const pv=q(".pv");if(first){pv.textContent=inr(M.price);pv.dataset.v=M.price;first=false}else{tween(pv,M.price,700,inr);glint()}
  upd()};
 root.querySelectorAll(".mtab").forEach(b=>b.onclick=()=>{const m=b.dataset.m;if(COL[st.c].model!=m)set(m=="sig"?(st.last||"azure"):"black")});
 root.querySelectorAll(".sw").forEach(b=>b.onclick=()=>{if(COL[b.dataset.c].model=="sig")st.last=b.dataset.c;if(b.dataset.c!=st.c)set(b.dataset.c)});
 q(".ctds").checked=!!st.o;q(".ctds").onchange=upd;
 q(".cb1").onclick=()=>buyNow(COL[st.c].id,st.o);
 q(".cb2").onclick=()=>add(COL[st.c].id,st.o);
 set(COL[st.c]?st.c:"azure");
 if(FINE&&!REDUCE){const stg=q(".cstage"),pr=q(".prod"),sd=q(".shadow");
  stg.addEventListener("mousemove",e=>{const r=stg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;pr.style.setProperty("--ry",(x*12).toFixed(2)+"deg");pr.style.setProperty("--rx",(-y*7).toFixed(2)+"deg");sd.style.setProperty("--sx",(-x*22).toFixed(1)+"px")});
  stg.addEventListener("mouseleave",()=>{pr.style.setProperty("--ry","0deg");pr.style.setProperty("--rx","0deg");sd.style.setProperty("--sx","0px")})}
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(glint,700)}},{threshold:.5}).observe(q(".cstage"))}
const CS={c:"azure"};mountCfg($("cfgMain"),CS,false);
function openSig(c){const m=$("modal");m.innerHTML=`<button class="x" type="button" onclick="closeAll()" aria-label="Close">${X}</button><div class="mcfg"></div>`;mountCfg(m.querySelector(".mcfg"),{c:COL[c]?c:"azure"},false);openM("cfgm")}

/* ---------- purification journey (scroll driven) ---------- */
const ST=[
["Sediment filter","filter","Traps sand, rust and suspended dirt before anything else touches your water.",850,"TDS around 850 ppm","#B98B4E",16],
["Activated carbon","layers","Absorbs chlorine, odour and the bad taste that comes with them.",820,"TDS around 820 ppm","#A9A074",11],
["RO membrane","atom","Removes dissolved salts and heavy metals. TDS falls to around 60 to 70.",65,"TDS 60 to 70 ppm","#86B8DE",3],
["UV chamber","sun","Deactivates bacteria and viruses. TDS stays around 60 to 70.",65,"TDS 60 to 70 ppm","#70B4EA",1],
["UF membrane","shield","A final barrier for cysts and the finest particles.",64,"TDS around 64 ppm","#5DAEF0",0],
["Mineral & alkaline","leaf","Adds back healthy minerals such as calcium, magnesium and potassium, and gently raises the pH for a natural, balanced taste.",100,"TDS around 100 ppm","#4AA2F5",0],
["TDS controller","sliders","Optional. Set the final TDS to the taste you like.",100,"Your choice","#3A86E8",0]];
$("pstages").innerHTML=ST.map((s,i)=>`<article class="st" data-i="${i}" style="--sc:${s[5]}"><span class="n">${i==ST.length-1?"Optional":"Stage "+(i+1)}</span><h3>${s[0]}</h3><p>${s[2]}</p><span class="tv">${s[4]}</span>${i==ST.length-1?`<div class="tdsc"><div class="tdsch"><span>Set your taste</span><b id="tcv">100 ppm</b></div><input type="range" id="tcr" min="40" max="200" step="5" value="100" aria-label="Final TDS in ppm"><p id="tct">Balanced and recommended for daily drinking.</p></div>`:""}</article>`).join("");
const dirt=$("dirt"),water=$("water");
for(let i=0;i<16;i++){const d=document.createElement("i");d.style.left=(10+Math.random()*78)+"%";d.style.top=(Math.random()*85)+"%";dirt.appendChild(d)}
const MN=[["Ca","#F3E7D3"],["Mg","#9FE8E6"],["K","#CDBEFF"]];
$("mins").innerHTML=Array.from({length:12},(_,k)=>{const m=MN[k%3];return`<i class="mb" style="left:${(10+((k*29)%78)).toFixed(0)}%;--c:${m[1]};--d:${(4.2+(k%4)*.55).toFixed(2)}s;animation-delay:${(-k*.61).toFixed(2)}s"><b>${m[0]}</b></i>`}).join("");
for(let i=0;i<6;i++){const b=document.createElement("i");b.className="bub";b.style.left=(14+Math.random()*72)+"%";b.style.animationDelay=(-Math.random()*5)+"s";b.style.animationDuration=(4+Math.random()*3)+"s";water.appendChild(b)}
let pi=-1;
function pgo(i){if(i===pi)return;pi=i;const s=ST[i],last=i==ST.length-1;
 document.querySelectorAll(".st").forEach((e,k)=>e.classList.toggle("on",k==i));
 $("pst").textContent=`Stage ${i+1} of ${ST.length}`;$("pname").textContent=s[0];
 tween($("ptds"),last?+$("tcr").value:s[3],900);
 $("pbar").style.width=((i+1)/ST.length*100)+"%";
 water.style.setProperty("--wc",s[5]);water.style.setProperty("--wl",s[6]>3?.12:.42);
 water.parentElement.classList.toggle("min",i>=5);$("pmin").classList.toggle("on",i>=5);
 [...dirt.children].forEach((d,k)=>d.style.opacity=k<s[6]?1:0)}
const pIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)pgo(+e.target.dataset.i)}),{rootMargin:"-48% 0px -48% 0px"});
document.querySelectorAll(".st").forEach(e=>pIO.observe(e));
pgo(0);
const tcr=$("tcr");tcr.style.setProperty("--p","37.5%");
tcr.addEventListener("input",()=>{const v=+tcr.value;tcr.style.setProperty("--p",((v-40)/160*100)+"%");$("tcv").textContent=v+" ppm";$("tct").textContent=v<70?"Very light and soft, close to lab-pure water.":v<=150?"Balanced and recommended for daily drinking.":"Mineral-rich, with a fuller taste.";pi=-1;pgo(ST.length-1)});

/* ---------- Water Finder (homes to townships) ---------- */
const FU=[["home","Home","home"],["office","Office or shop","office"],["hotel","Hotel or café","hotel"],["factory","Factory","factory"],["society","Society","society"],["school","School or hospital","school"],["lab","Lab","lab"],["pool","Pool or park","pool"]];
const FS=[["bore","Borewell","bore"],["muni","Municipal","muni"],["tank","Tanker or mixed","tank"],["unk","Not sure","q"]];
const QCP=[["50 L",50],["500 L",500],["2,000 L",2000],["10,000 L",10000],["1 lakh L",100000],["5 lakh L",500000]];
const DEFL={home:50,office:500,hotel:2000,factory:10000,society:100000,school:2000,lab:500,pool:100000};
const F={use:"home",src:"bore",L:50,touched:0},FC={c:"azure"};let fkey="";
const litOf=v=>{const L=50*Math.pow(10,v/100*4);return L<1000?Math.round(L/10)*10:L<100000?Math.round(L/100)*100:Math.round(L/5000)*5000};
const vOf=L=>Math.max(0,Math.min(100,Math.log10(L/50)/4*100));
const fmtL=L=>L>=100000?(+(L/100000).toFixed(1))+" lakh L":L.toLocaleString("en-IN")+" L";
function fset(k,v){F[k]=v;if(k=="use"&&!F.touched)F.L=DEFL[v]||50;drawOpts();rec(true)}
function drawOpts(){[["o-use",FU,"use"],["o-src",FS,"src"]].forEach(([id,L,k])=>{$(id).innerHTML=L.map(a=>`<button type="button" class="opt${F[k]==a[0]?" on":""}" onclick="fset('${k}','${a[0]}')" aria-pressed="${F[k]==a[0]}">${svg(a[2])}${a[1]}</button>`).join("")})}
$("qcap").innerHTML=QCP.map(c=>`<button type="button" data-l="${c[1]}">${c[0]}</button>`).join("");
$("qcap").onclick=e=>{const b=e.target.closest("button");if(!b)return;F.L=+b.dataset.l;F.touched=1;rec(true)};
$("lit").addEventListener("input",()=>{F.L=litOf(+$("lit").value);F.touched=1;rec(false)});
function finderQuote(pid){const L=F.L,cap=L<=2000?CAPS[0]:L<=25000?CAPS[1]:L<=100000?CAPS[2]:CAPS[3];
 openQuote({use:F.use=="home"?"":F.use,cap,pid,det:`From the Water Finder: ${FS.find(x=>x[0]==F.src)[1].toLowerCase()} water, about ${fmtL(L)} a day.`})}
function rec(moveSlider){const L=F.L,v=vOf(L),lit=$("lit");if(moveSlider)lit.value=v;lit.style.setProperty("--p",(moveSlider?v:+lit.value)+"%");$("litv").textContent=fmtL(L)+" a day";
 document.querySelectorAll("#qcap button").forEach(b=>b.classList.toggle("on",+b.dataset.l==L));
 const u=F.use,hard=F.src!="muni";let pid=0,title="",why,chain,home=false;
 if(u=="pool"){pid=L>50000?12:11;title=L>50000?"Water park filtration":"Pool filtration & dosing";chain=["Strainer","Sand filter","Circulation","Dosing"];why="Sized to your pool's volume and turnover, for water that stays crystal clear."}
 else if(u=="lab"){pid=14;title="Zero-TDS lab water system";chain=["Pre-filter","RO","DM resin","Polishing"];why="Ultra-pure water for laboratories and sensitive processes."}
 else if(L>=8000){pid=9;title="Custom treatment plant";chain=["Multimedia","Carbon","Softener","RO","UV"];why="At this volume we engineer a plant around your site and source water."+(u=="society"?" We can pair it with an STP so you can reuse water.":"")}
 else if(L>=2500||u=="factory"){pid=L>=5000?8:7;title=L>=5000?"Industrial RO 1000 LPH":"Industrial RO 500 LPH";chain=["Multimedia","Carbon","Softener","RO","UV"];why="Stainless steel, automatic and built for continuous duty."}
 else if(u=="home"&&L<=400){home=true;title="PIYVO Signature";chain=["Sediment","Carbon","RO","UV","UF","Mineral"];why=F.src=="muni"?"Municipal water can still carry dissolved salts and pipeline impurities. The Signature purifies it and keeps a natural mineral balance.":F.src=="unk"?"Not sure about your source? RO, UV and UF handle everything from borewell to municipal water, and we test your water at installation.":"Borewell and tanker water is usually high in TDS, so RO is essential. The Signature brings it down to a balanced, great-tasting level."}
 else{pid=L<=600?4:L<=1200?5:6;title=byId(pid).n;chain=["Sediment","Carbon","RO","UV"];why="Sized for steady use through the day."}
 if(hard&&!["pool","lab","home"].includes(u)&&!chain.includes("Softener"))chain.splice(2,0,"Softener");
 const need=`Estimated need: <b>${fmtL(L)} a day</b>. Final sizing is confirmed after a quick water test.`;
 const waF=()=>{const a=$("fwa");if(a)a.href=waLink(`Hi PIYVO, I used the Water Finder.\nUse: ${FU.find(x=>x[0]==F.use)[1]}\nSource: ${FS.find(x=>x[0]==F.src)[1]}\nNeed: ${fmtL(L)} a day\nSuggested: ${title}`)};
 const key=[home?"home":pid,title,chain.join(),why].join("|");
 if(key===fkey){const n=$("fres").querySelector(".need");if(n)n.innerHTML=need;waF();return}
 fkey=key;
 const ch=`<div class="chain"><span class="lbl">How it purifies</span>${chain.map((c,i)=>(i?"<i></i>":"")+`<span style="animation-delay:${i*.06}s">${c}</span>`).join("")}</div><p class="need">${need}</p>`;
 if(home){$("fres").innerHTML=`<div class="ftop swap"><p class="kick">Recommended for you</p><h3>The PIYVO <em>Signature</em></h3><p class="why">${why}</p></div><div id="fcfg" class="swap"></div>${ch}`;mountCfg($("fcfg"),FC,true)}
 else{const p=byId(pid);$("fres").innerHTML=`<div class="ftop swap"><p class="kick">Recommended for you</p><h3>${esc(title)}</h3><p class="why">${why}</p></div><div class="fstage swap">${art(p.a,p.al)}<span class="cr">Illustration</span></div>${ch}<div class="acts"><button type="button" class="btn ink sm" onclick="finderQuote(${pid})">Get a quote ${svg("arrow")}</button><button type="button" class="btn line sm" onclick="openProd(${pid})">View details</button><a class="btn wa sm" id="fwa" target="_blank" rel="noopener">WhatsApp</a></div>`;waF()}}
drawOpts();rec(true);

/* ---------- shop ---------- */
let cur="All";const CATS=["All","Domestic","Commercial","Industrial","STP","Pools","Softeners","Lab","Components"];
function pick(c){cur=c;draw();go("#shop")}
function draw(){const q=norm($("q").value);
 $("tabs").innerHTML=CATS.map(t=>`<button type="button" class="tab${t==cur?" on":""}" role="tab" aria-selected="${t==cur}" onclick="cur='${t}';draw()">${CATL[t]||t}</button>`).join("");
 const L=P.filter(p=>(cur=="All"||p.cat==cur)&&(!q||q.split(" ").every(w=>norm([p.n,p.d,p.cat,CATL[p.cat]||"",p.k||""].join(" ")).includes(w))));
 $("prods").innerHTML=L.map((p,i)=>`<article class="card" style="--dl:${Math.min(i,8)*.05}s"><div class="ph${p.cut?" c":""}" onclick="openProd(${p.id})">${p.b?`<span class="badge">${esc(p.b)}</span>`:""}${thumb(p,"(max-width:700px) 42vw, 300px")}</div><div class="bd"><span class="cat">${CATL[p.cat]||p.cat}</span><h3 onclick="openProd(${p.id})">${esc(p.n.replace(/^PIYVO /,""))}</h3><p>${esc(p.d)}</p><div class="ft"><span class="pr">${priceOf(p)}<small>${p.pr?"Order online":p.m=="buy"?"Price confirmed on call":"Engineered to order"}</small></span>${p.m=="buy"?`<button type="button" class="plus" onclick="add(${p.id})" aria-label="Add ${esc(p.n)} to your bag">${svg("plus")}</button>`:`<button type="button" class="enq" onclick="openQuote({pid:${p.id},use:useFor(${p.id})})">Get a quote</button>`}</div></div></article>`).join("")||`<div class="empty">Nothing matches “${esc($("q").value)}”. <a class="link" href="#contact">Ask us directly</a></div>`}
$("q").addEventListener("input",draw);draw();
function openProd(id){const p=byId(id);if(!p)return;if(p.cut){openSig(p.c);return}const m=$("modal");
 m.innerHTML=`<button class="x" type="button" onclick="closeAll()" aria-label="Close">${X}</button><div class="mgrid"><div class="mimg">${art(p.a,p.al)}<span class="cr">Illustration</span></div><div class="mi"><p class="kick">${CATL[p.cat]||p.cat}</p><h2>${esc(p.n)}</h2><p>${esc(p.d)}</p><table class="spec">${Object.entries(p.s).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")}</table><div class="mprice">${priceOf(p)}<small>${p.m=="buy"?"Order online. Our team confirms the final price with you before payment.":"Our engineers size it to your site and your water."}</small></div><div class="mact">${p.m=="buy"?`<button type="button" class="btn ink" onclick="add(${p.id});openCart()">Add to bag</button><button type="button" class="btn line" onclick="buyNow(${p.id})">Buy now</button>`:`<button type="button" class="btn ink" onclick="openQuote({pid:${p.id},use:useFor(${p.id})})">Get a quote ${svg("arrow")}</button><button type="button" class="btn line" onclick="add(${p.id});openCart()">Add to enquiry</button>`}<a class="btn wa" href="${waLink("Hi PIYVO, I'm interested in: "+p.n)}" target="_blank" rel="noopener">WhatsApp</a></div></div></div>`;
 openM()}

/* ---------- service ---------- */
const SV=[["wrench","Installation","Expert installation of home purifiers, commercial RO and plants.","install fitting new setup"],["shield","Repair & breakdown","Quick diagnosis and repair for low flow, leaks, noise or no water.","repair broken leak leakage noise not working no water"],["filter","Filter & membrane change","Genuine cartridges and RO membranes, replaced on time.","filter candle membrane cartridge replace change"],["cal","AMC plans","Yearly maintenance contracts with scheduled visits.","amc annual contract yearly maintenance plan"],["drop","Water testing","TDS and hardness checks, so you get the right system.","test tds hardness quality check"],["factory","Plant O&M","Operation and maintenance for industrial RO plants and STPs.","plant operation maintenance industrial stp om"],["move","Shifting & reinstall","Uninstall, move and reinstall when you change homes or offices.","shift shifting move relocate reinstall uninstall"],["layers","Any-brand service","We service purifiers from other brands too.","other brand any brand"]];
const AMC=[["Essential","For home purifiers",["Scheduled service visits","Sediment & carbon filter changes","Cleaning & sanitisation","Priority breakdown support"],0],["Complete Care","For homes & offices",["Everything in Essential","RO membrane replacement included","UV lamp & spares coverage","TDS testing on every visit"],1],["Plant Care","For commercial & industrial plants",["Planned preventive maintenance","Membrane cleaning & dosing checks","Performance reports","Emergency call-outs"],0]];
$("svc").innerHTML=SV.map(x=>`<div class="svc" role="button" tabindex="0" onclick="openService('${x[1]}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openService('${x[1]}')}">${svg(x[0])}<h3>${x[1]}</h3><p>${x[2]}</p><em>Book now ${svg("arrow")}</em></div>`).join("");
$("amc").innerHTML=AMC.map((a,i)=>`<div class="plan rv d${i+1}${a[3]?" hot":""}">${a[3]?'<span class="pt">Recommended</span>':""}<h3>${a[0]}</h3><p class="sub">${a[1]}</p><ul>${a[2].map(l=>`<li>${svg("check")}${l}</li>`).join("")}</ul><button type="button" class="btn ${a[3]?"light":"ink"} block" onclick="openService('AMC: ${a[0]}')">Choose ${a[0]} ${svg("arrow")}</button></div>`).join("");
let VS={t:"",a:""};
function openService(type){type=type||"";let amc="";if(/^AMC: /.test(type)){amc=type.slice(5);type="AMC plans"}VS={t:type,a:amc};const m=$("modal");
 m.innerHTML=`<button class="x" type="button" onclick="closeAll()" aria-label="Close">${X}</button><div class="mhead"><p class="kick">Service and care</p><h2>Book a service</h2><p>Tap what you need. Our technician will call you to confirm a time.</p></div>
 <form class="mbody" id="svform" onsubmit="sendSvc(event)">
  <div><span class="lbl">I need</span><div class="chipset" id="v-type">${SV.map(x=>`<button type="button" class="chip${x[1]==type?" on":""}" data-v="${x[1]}" aria-pressed="${x[1]==type}">${svg(x[0])}${x[1]}</button>`).join("")}</div></div>
  <div id="v-amcw"${type=="AMC plans"?"":" hidden"}><span class="lbl">Choose a plan</span><div class="chipset" id="v-amc">${AMC.map(a=>`<button type="button" class="chip two${a[0]==amc?" on":""}" data-v="${a[0]}" aria-pressed="${a[0]==amc}"><b>${a[0]}</b><small>${a[1]}</small></button>`).join("")}</div></div>
  <div class="g2"><div><label class="f" for="v_name">Name</label><input class="fi" id="v_name" required autocomplete="name"></div><div><label class="f" for="v_phone">Mobile</label><input class="fi" id="v_phone" required inputmode="tel" autocomplete="tel" pattern="[0-9+ \\-]{10,15}" placeholder="10-digit mobile"></div></div>
  <div class="g2"><div><label class="f" for="v_addr">Town or pincode</label><input class="fi" id="v_addr" required placeholder="e.g. Hisar 125001"></div><div><label class="f" for="v_date">Preferred date</label><input class="fi" id="v_date" type="date"></div></div>
  <div><label class="f" for="v_note">Your purifier and the problem (optional)</label><textarea class="fi" id="v_note" style="min-height:76px" placeholder="e.g. PIYVO Signature, low water flow"></textarea></div>
  <button class="btn ink block" type="submit">Send on WhatsApp ${svg("arrow")}</button>
  <p class="fnote">This opens WhatsApp with your request ready to send. You can also call +91 94130 33887.</p>
 </form>`;
 const mark=(id,v)=>$(id).querySelectorAll(".chip").forEach(c=>{const on=c.dataset.v==v;c.classList.toggle("on",on);c.setAttribute("aria-pressed",String(on))});
 $("v-type").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;VS.t=b.dataset.v;mark("v-type",VS.t);$("v-amcw").hidden=VS.t!="AMC plans"};
 $("v-amc").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;VS.a=b.dataset.v;mark("v-amc",VS.a)};
 const d=$("v_date");if(d){const t=new Date();d.min=new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
 openM("sm")}
let DS={t:"Dealership"};
function openDeal(t){DS={t:t||"Dealership"};const m=$("modal");const T=[["store","Dealership"],["truck","Distributorship"],["layers","Other partnership"]];
 m.innerHTML=`<button class="x" type="button" onclick="closeAll()" aria-label="Close">${X}</button><div class="mhead"><p class="kick">Partner with PIYVO</p><h2>Become a PIYVO dealer</h2><p>Tell us a little about you. Our team will call you and get you started directly.</p></div>
 <form class="mbody" id="dlform" onsubmit="sendDeal(event)">
  <div><span class="lbl">I'm interested in</span><div class="chipset" id="d-type">${T.map(x=>`<button type="button" class="chip${x[1]==DS.t?" on":""}" data-v="${x[1]}" aria-pressed="${x[1]==DS.t}">${svg(x[0])}${x[1]}</button>`).join("")}</div></div>
  <div class="g2"><div><label class="f" for="d_name">Name</label><input class="fi" id="d_name" required autocomplete="name"></div><div><label class="f" for="d_phone">Mobile</label><input class="fi" id="d_phone" required inputmode="tel" autocomplete="tel" pattern="[0-9+ \\-]{10,15}" placeholder="10-digit mobile"></div></div>
  <div><label class="f" for="d_town">Town or city</label><input class="fi" id="d_town" required placeholder="e.g. Jaipur"></div>
  <div><label class="f" for="d_biz">Your current business (optional)</label><textarea class="fi" id="d_biz" style="min-height:76px" placeholder="e.g. Electronics shop, plumbing contractor"></textarea></div>
  <button class="btn ink block" type="submit">Send on WhatsApp ${svg("arrow")}</button>
  <p class="fnote">This opens WhatsApp with your details ready to send. You can also call +91 94130 33887.</p>
 </form>`;
 $("d-type").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;DS.t=b.dataset.v;$("d-type").querySelectorAll(".chip").forEach(c=>{const on=c.dataset.v==DS.t;c.classList.toggle("on",on);c.setAttribute("aria-pressed",String(on))})};
 openM("sm")}
function sendDeal(e){e.preventDefault();const g=id=>$(id).value.trim(),nm=g("d_name");
 const url=waLink(`Hi PIYVO, I'm interested in a ${DS.t.toLowerCase()}.\nName: ${nm}\nMobile: ${g("d_phone")}\nTown: ${g("d_town")}\nAbout my business: ${g("d_biz")||"-"}`);
 openWA(url);
 $("dlform").outerHTML=`<div class="mbody">${okHTML(`Thank you${nm?", "+esc(nm.split(" ")[0]):""}.`,"WhatsApp has opened with your details ready to send. If it didn't open, tap below or call +91 94130 33887.",url)}</div>`}
function sendSvc(e){e.preventDefault();const g=id=>$(id).value.trim();const t=VS.t=="AMC plans"&&VS.a?"AMC: "+VS.a:VS.t;
 const url=waLink(`Hi PIYVO, I'd like to book a service.\nService: ${t||"-"}\nName: ${g("v_name")}\nMobile: ${g("v_phone")}\nArea: ${g("v_addr")}\nPreferred date: ${g("v_date")||"-"}\nPurifier and problem: ${g("v_note")||"-"}`);
 openWA(url);
 $("svform").outerHTML=`<div class="mbody">${okHTML("Almost done","Send the WhatsApp message that just opened and we'll confirm your visit. If it didn't open, tap below.",url)}</div>`}

/* ---------- story ---------- */
const WHY=[["factory","Own manufacturing","Built in our Alwar facility, so we control quality, finish and price."],["shield","Never compromised","A decade of putting people's health and trust before shortcuts."],["tag","Honest pricing","Big-brand quality without the big-brand markup."],["wrench","Install & service","Our own team installs and services what we sell, across the region."]];
$("why").innerHTML=WHY.map(w=>`<div class="prm">${svg(w[0])}<h3>${w[1]}</h3><p>${w[2]}</p></div>`).join("");

/* story photo: layered 3D stage that drifts on its own and follows the pointer */
(function(){const st=$("sstage");if(!st||REDUCE)return;
 let on=false,hov=false,tx=0,ty=0,x=0,y=0,raf=0;const t0=performance.now();
 const set=(k,v)=>st.style.setProperty(k,v);
 function frame(t){raf=0;if(!on)return;
  const r=st.getBoundingClientRect(),p=Math.max(-1,Math.min(1,(r.top+r.height/2-innerHeight/2)/innerHeight));
  if(!hov){const k=(t-t0)/1000;tx=Math.sin(k*.42)*.34;ty=Math.cos(k*.31)*.16+p*.22}
  x+=(tx-x)*.06;y+=(ty-y)*.06;
  set("--ry",(x*7).toFixed(2)+"deg");set("--rx",(-y*5).toFixed(2)+"deg");
  set("--fx",(-x*18).toFixed(1)+"px");set("--fy",(-y*12).toFixed(1)+"px");
  set("--nx",(x*12).toFixed(1)+"px");set("--ny",(y*5).toFixed(1)+"px");
  set("--cx",(x*30).toFixed(1)+"px");set("--cy",(y*18).toFixed(1)+"px");
  set("--gx",(50+x*90).toFixed(1)+"%");set("--gy",(28+y*70).toFixed(1)+"%");
  raf=requestAnimationFrame(frame)}
 const go=()=>{if(!raf&&on)raf=requestAnimationFrame(frame)};
 new IntersectionObserver(es=>{on=es[0].isIntersecting;go()},{rootMargin:"80px"}).observe(st);
 if(FINE){st.addEventListener("pointermove",e=>{const r=st.getBoundingClientRect();hov=true;tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;go()});
  st.addEventListener("pointerleave",()=>{hov=false;go()})}})();

/* ---------- map ---------- */
const prj=(la,lo)=>[40+(lo-74.85)*172,40+(29.75-la)*196];
(function(){const s=$("map");const pts=PL.map(p=>prj(p[1],p[2]));
 const hull=(Q=>{Q=[...Q].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of Q){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(const p of [...Q].reverse()){while(up.length>=2&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}return lo.slice(0,-1).concat(up.slice(0,-1))})(pts);
 let h=`<defs><pattern id="dp" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="rgba(10,26,51,.08)"/></pattern></defs><rect width="600" height="640" fill="url(#dp)"/>`;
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
function placePick(i){const n=PL[i][0];toast(`Yes, PIYVO works in ${n}.`,["Talk to us",()=>{go("#contact");$("c_loc").value=n}])}
$("fplaces").textContent="Where we work: "+PL.map(p=>p[0]).join(" · ")+", and the villages around them. Delivery across India.";
document.querySelectorAll("[data-count='27']").forEach(e=>{e.dataset.count=PL.length;e.textContent=PL.length});
function checkPin(){const r=areaAnswer($("pin").value),o=$("pinr");o.className=r.ok?"ok":"";o.innerHTML=r.html}
$("pin").addEventListener("keydown",e=>{if(e.key==="Enter")checkPin()});

/* ---------- faq ---------- */
const FAQ=[["Where does PIYVO work?","We are based in Alwar and already work across Alwar and nearby towns (Bhiwadi, Neemrana, Rajgarh, Ramgarh, Lakshmangarh, Khedli, Thanagazi, Akbarpur and the villages around them), outer Jaipur on the Alwar side, Bharatpur, Deeg, Mathura and Dausa, all of Delhi NCR, and Haryana from Rewari, Narnaul, Mahendragarh, Charkhi Dadri, Jhajjar and Rohtak to Bhiwani, Hisar, Fatehabad and Sirsa."],
["Do you deliver outside these areas?","Yes. We deliver PIYVO purifiers, filters and spares anywhere in India. Installation, servicing and AMC are available in the areas on our map, and our team will tell you what is possible for your town."],
["How do I pay for an online order?","Place your order on the site and our team confirms the final price and delivery with you on call or WhatsApp. You can then pay online by UPI or card through a secure payment link, or choose cash on delivery."],
["What is the difference between Signature and Signature Black?","Both purify with RO, UV and UF and add back minerals for a natural taste. The Signature (₹8,000) has a white body with an azure or copper accent. The Signature Black (₹10,000) has a graphite body, brushed-metal trim and a see-through tank."],
["What is the TDS controller?","An optional add-on that lets us set the final TDS of your water, typically around 100 ppm for a balanced taste. We adjust it to your source water and your preference at installation."],
["Can you build a plant to my exact requirement?","Yes. We design and manufacture plants from 500 LPH up to 5 lakh litres per day, plus STPs, softeners, pool and water park systems and zero-TDS lab water."],
["Do you offer servicing and AMC?","Yes. We offer installation, repairs, filter and membrane replacement, water testing and annual maintenance contracts for homes, businesses and plants, including purifiers from other brands."],
["Can I become a PIYVO dealer or distributor?","Yes. We welcome dealership and distribution enquiries from across India. Tell us your town and your current business, and our team will call you and get you started directly."]];
$("faq").innerHTML=FAQ.map((f,i)=>`<div class="qa${i===0?" open":""}"><button type="button" aria-expanded="${i===0}" onclick="faqT(this)">${f[0]}<i></i></button><div class="ans"><div><p>${f[1]}</p></div></div></div>`).join("");
function faqT(b){const q=b.parentElement,o=!q.classList.contains("open");q.classList.toggle("open",o);b.setAttribute("aria-expanded",String(o))}
function openFaq(i){const q=document.querySelectorAll("#faq .qa")[i];if(!q)return;closePal(true);closeAll();if(!q.classList.contains("open"))faqT(q.querySelector("button"));q.scrollIntoView({behavior:REDUCE?"auto":"smooth",block:"center"});q.classList.remove("flash");void q.offsetWidth;q.classList.add("flash")}
$("c_need").innerHTML=NEEDS.map(n=>`<option>${n}</option>`).join("");

/* ---------- search palette: one box for products, services, places and answers ---------- */
const PAL=[],POP=[1,3,5,7,9,10];let palRows=[],palSel=0;
function buildPal(){const A=(g,t,s,i,k,f,href,w)=>PAL.push({g,t,s,i,h:norm([t,s,k,g].join(" ")),f,href,w:w||0});
 A("Quick actions","Buy a Signature purifier","From ₹8,000. Choose model and finish","home","buy purchase order home ro purifier signature price azure copper black",()=>go("#collection"),0,2);
 A("Quick actions","Become a PIYVO dealer","Dealership and distribution enquiries","store","dealer dealership distributor distributorship franchise partner partnership business opportunity reseller",()=>openDeal(),0,1);
 A("Quick actions","Delivery across India","Purifiers, filters and spares delivered anywhere in India","truck","delivery deliver ship shipping courier india all india outside other city state",()=>go("#areas"),0,1);
 A("Quick actions","Get a quote for a plant","Commercial, industrial, STP, pools","factory","quote plant business commercial industrial factory hotel society school hospital estimate",()=>openQuote(),0,2);
 A("Quick actions","Book a service","Installation, repair, filters, AMC","wrench","service book technician installation maintenance visit",()=>openService(),0,2);
 A("Quick actions","Request a repair","A technician will call you back","shield","repair broken not working leak leakage low flow noise problem",()=>openService("Repair & breakdown"),0,1);
 A("Quick actions","Check if we work in your area","Or type your town or pincode here","pin","area pincode pin code town city location serve available near me",()=>{go("#areas");setTimeout(()=>$("pin").focus({preventScroll:true}),800)},0,1);
 A("Quick actions","Call +91 94130 33887","Talk to our team","phone","call phone number mobile contact talk",null,"tel:+919413033887",1);
 A("Quick actions","WhatsApp us","Quick replies on +91 94130 33887","chat","whatsapp chat message contact",null,waLink("Hi PIYVO"),1);
 A("Quick actions","Your bag","Review and check out","bag","bag cart checkout order basket",()=>openCart());
 P.forEach(p=>PAL.push({g:"Products",t:p.n,s:priceOf(p)+" · "+(CATL[p.cat]||p.cat),p,h:norm([p.n,p.d,p.cat,CATL[p.cat]||"",p.k||"",Object.values(p.s).join(" ")].join(" ")),f:()=>openProd(p.id),w:p.cut?1:0}));
 SV.forEach(x=>A("Service",x[1],x[2],x[0],"service "+x[3],()=>openService(x[1])));
 AMC.forEach(a=>A("Service","AMC: "+a[0],a[1]+". "+a[2].join(", "),"cal","amc annual maintenance contract plan yearly",()=>openService("AMC: "+a[0])));
 PL.forEach((p,i)=>A("Where we work",p[0],"Yes, PIYVO works here · "+p[3],"pin","area town city work "+(PALIAS[p[0]]||""),()=>placePick(i)));
 FAQ.forEach((f,i)=>PAL.push({g:"Questions",t:f[0],s:f[1],i:"q",ans:1,h:norm(f[0]+" "+f[1]+" faq question"),f:()=>openFaq(i)}));
 [["How purification works","Seven stages, from tap to glass","drop","#purification","how it works stages ro uv uf tds mineral alkaline process"],["Water Finder","Find the right system for your space","sliders","#business","finder recommend which system capacity suggest"],["Shop the full range","Purifiers, plants, softeners, spares","bag","#shop","shop range catalogue products all"],["Our story","Made in Alwar since 2015","leaf","#story","about story founder company history alwar 2015"],["Contact","Call, WhatsApp or visit us","phone","#contact","contact address visit office location map callback"]].forEach(x=>A("Pages",x[0],x[1],x[2],x[4],()=>go(x[3])))}
buildPal();
function openPal(q){const p=$("pal");if(p.classList.contains("open"))return;closeAll();mnav(0);p.classList.add("open");p.setAttribute("aria-hidden","false");lock(true);const i=$("pq");i.value=q||"";palDraw();setTimeout(()=>i.focus(),40)}
function closePal(quiet){const p=$("pal");if(!p.classList.contains("open"))return;p.classList.remove("open");p.setAttribute("aria-hidden","true");$("pq").blur();if(!quiet)lock(false)}
function palDraw(){const raw=$("pq").value,q=norm(raw);let rows=[];
 if(!q)rows=PAL.filter(x=>x.g=="Quick actions").concat(POP.map(id=>({...PAL.find(x=>x.p&&x.p.id==id),g:"Popular"})));
 else{const d=q.replace(/ /g,"");
  if(/^\d+$/.test(d)){const r=areaAnswer(d);rows.push({g:"Your area",t:d.length<6?"Keep typing your 6-digit pincode":r.ok?`Yes, we work in ${d}`:`${d} is not on our usual list`,s:d.length<6?"We'll tell you if PIYVO works there":r.ok?"Tap to tell us what you need":"Ask us on WhatsApp, we may still be able to help",i:"pin",yes:r.ok,f:d.length<6?null:r.ok?()=>{go("#contact");$("c_loc").value=d}:null,href:d.length==6&&!r.ok?waLink("Hi PIYVO, do you work in pincode "+d+"?"):0})}
  const tk=q.split(" ");
  const sc=PAL.map(x=>{const t=norm(x.t);let s=0;for(const w of tk){if(t.startsWith(w)||t.includes(" "+w))s+=3;else if(t.includes(w))s+=2;else if(x.h.includes(w))s+=1;else return null}return[s*10+x.w,x]}).filter(Boolean).sort((a,b)=>b[0]-a[0]).slice(0,36).map(a=>a[1]);
  const order=[];sc.forEach(x=>{if(!order.includes(x.g))order.push(x.g)});order.forEach(g=>sc.forEach(x=>{if(x.g==g)rows.push(x)}))}
 palRows=rows;palSel=0;const pres=$("pres");
 if(!rows.length){pres.innerHTML=`<div class="pnone">Nothing found for “${esc(raw)}”.<br>Ask us directly on <a href="${waLink("Hi PIYVO, I was looking for: "+raw)}" target="_blank" rel="noopener">WhatsApp</a> or call <a href="tel:+919413033887">+91 94130 33887</a>.</div>`;return}
 let h="",g="";rows.forEach((x,i)=>{if(x.g!=g){g=x.g;h+=`<div class="pgh">${esc(g)}</div>`}
  const ic=x.p?`<span class="pi">${x.p.cut?`<img src="${sm(x.p.img)}" alt="">`:art(x.p.a,x.p.al)}</span>`:`<span class="pi">${svg(x.i||"arrow")}</span>`;
  const open=x.href?`<a href="${x.href}"${/^https?:/.test(x.href)?' target="_blank" rel="noopener"':""}`:`<button type="button"`;
  h+=`${open} class="prw${i==0?" on":""}${x.yes?" yes":""}${x.ans?" qa2":""}" data-i="${i}" role="option" aria-selected="${i==0}">${ic}<span class="pt2"><b>${esc(x.t)}</b>${x.s?`<small>${esc(x.s)}</small>`:""}</span><span class="pk">${x.href?"Open":"Enter ↵"}</span></${x.href?"a":"button"}>`});
 pres.innerHTML=h;pres.scrollTop=0}
function palSet(i){const n=palRows.length;if(!n)return;palSel=(i+n)%n;$("pres").querySelectorAll(".prw").forEach(r=>{const on=+r.dataset.i==palSel;r.classList.toggle("on",on);r.setAttribute("aria-selected",String(on))});const el=$("pres").querySelector(".prw.on");if(el)el.scrollIntoView({block:"nearest"})}
$("pq").addEventListener("input",palDraw);
if(matchMedia("(max-width:600px)").matches)$("pq").placeholder="Purifiers, plants, service or town";
if(matchMedia("(pointer:coarse)").matches)document.querySelector(".pesc").textContent="Close";
$("pq").addEventListener("keydown",e=>{if(e.key=="ArrowDown"){e.preventDefault();palSet(palSel+1)}else if(e.key=="ArrowUp"){e.preventDefault();palSet(palSel-1)}else if(e.key=="Enter"){e.preventDefault();const el=$("pres").querySelector(`.prw[data-i="${palSel}"]`);if(el)el.click()}});
$("pres").addEventListener("click",e=>{const r=e.target.closest(".prw");if(!r)return;const x=palRows[+r.dataset.i];if(!x)return;if(x.href){closePal();return}if(!x.f){$("pq").focus();return}closePal();x.f()});
$("pres").addEventListener("mousemove",e=>{const r=e.target.closest(".prw");if(r&&+r.dataset.i!==palSel)palSet(+r.dataset.i)});
$("pal").addEventListener("click",e=>{if(e.target.id=="pal")closePal()});

/* ---------- bag & checkout ---------- */
let cart=[];try{cart=JSON.parse(localStorage.getItem("piyvo_cart")||"[]").filter(c=>c&&byId(c.id)).map(c=>({id:c.id,q:Math.max(1,c.q|0),o:c.o||""}))}catch(e){cart=[]}
const lname=c=>byId(c.id).n+(c.o?" + "+c.o:"");
function save(bump){try{localStorage.setItem("piyvo_cart",JSON.stringify(cart))}catch(e){}const n=cart.reduce((a,b)=>a+b.q,0),b=$("cnt");b.textContent=n;b.classList.toggle("z",!n);if(bump!==false){b.classList.add("bump");setTimeout(()=>b.classList.remove("bump"),260)}}
function add(id,o,silent){o=o||"";const l=cart.find(c=>c.id==id&&c.o==o);l?l.q++:cart.push({id,q:1,o});save();if(!silent){const p=byId(id);toast(`${p.m=="buy"?"Added to your bag":"Added to your enquiry"}: ${esc(lname({id,o}))}`,["View",openCart])}}
function buyNow(id,o){o=o||"";if(!cart.find(c=>c.id==id&&c.o==o))add(id,o,true);openCart();checkout()}
function chg(i,d){const l=cart[i];if(!l)return;l.q+=d;if(l.q<1)cart.splice(i,1);save();renderCart()}
function openCart(){document.querySelectorAll(".toast").forEach(t=>t.remove());closePal(true);$("modal").classList.remove("open");renderCart();$("drawer").classList.add("open");$("scrim").classList.add("on");lock(true)}
function renderCart(){$("dtitle").textContent="Your bag";
 if(!cart.length){$("cb").innerHTML=`<div class="okv"><div class="tick" style="background:var(--mist)"><svg viewBox="0 0 24 24" style="stroke:var(--ink);stroke-dashoffset:0;animation:none">${I.bag}</svg></div><h3>Your bag is empty</h3><p>Explore the Signature collection and spares, or add plants to an enquiry.</p></div>`;$("cf").innerHTML=`<button type="button" class="btn ink block" onclick="closeAll();pick('All')">Browse the range</button>`;return}
 $("cb").innerHTML=cart.map((c,i)=>{const p=byId(c.id);return`<div class="li"><div class="th">${p.cut?`<img src="${sm(p.img)}" alt="">`:art(p.a,p.al)}</div><div class="t">${esc(lname(c))}<small>${p.pr?inr(p.pr)+(c.q>1?" × "+c.q:"")+(c.o?" · controller price on call":""):p.m=="buy"?"Price confirmed on call":"Custom quote"}</small></div><div class="qty"><button type="button" onclick="chg(${i},-1)" aria-label="Decrease">–</button><b>${c.q}</b><button type="button" onclick="chg(${i},1)" aria-label="Increase">+</button></div></div>`}).join("");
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
 openWA(url);
 cart=[];save();$("dtitle").textContent="Almost done";
 $("cb").innerHTML=`<div class="steps"><i class="on"></i><i class="on"></i><i class="on"></i></div>`+okHTML(`Order ${id} is ready to send`,`Send the WhatsApp message that just opened so our team can confirm the price, payment and delivery.${inArea(z)?"":" We deliver across India, and our team will confirm installation for your pincode."}`,url,"Send order on WhatsApp");
 $("cf").innerHTML=`<button type="button" class="btn line block" onclick="closeAll()">Continue browsing</button>`}

/* ---------- keys ---------- */
addEventListener("keydown",e=>{
 if((e.metaKey||e.ctrlKey)&&(e.key=="k"||e.key=="K")){e.preventDefault();$("pal").classList.contains("open")?closePal():openPal();return}
 const t=e.target;if(e.key=="/"&&!(t&&t.closest&&t.closest("input,textarea,select,[contenteditable]"))){e.preventDefault();openPal();return}
 if(e.key==="Escape"){if($("pal").classList.contains("open")){closePal();return}closeAll();mnav(0)}});

/* ---------- magnetic buttons ---------- */
if(FINE&&!REDUCE)document.querySelectorAll(".mag").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.16}px,${(e.clientY-r.top-r.height/2)*.26}px)`});b.addEventListener("mouseleave",()=>{b.style.transform=""})});

/* ---------- start ---------- */
save(false);
let started=false;
function start(){if(started)return;started=true;$("pre").classList.add("done");watch()}
addEventListener("load",()=>setTimeout(start,200));setTimeout(start,1400);
