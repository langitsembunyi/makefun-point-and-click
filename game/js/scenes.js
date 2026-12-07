"use strict";
/* The Night Keeper — painted scenes as inline SVG (viewBox 960x600).
   One function per scene; each takes the game state so props change as the
   keeper works (the key glints until taken, the lens clears, the lamp lights).
   Scenes are layered like paintings: sky and weather first, then the sea and
   its reflections, then architecture with stone, wood and lamplight texture,
   and a soft vignette last so the eye settles on the keeper's world. */
function stars(n, seed){
  let s = "", x = seed;
  const rnd = () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; };
  for (let i = 0; i < n; i++){
    s += `<circle cx="${(rnd()*960).toFixed(0)}" cy="${(rnd()*300).toFixed(0)}" r="${(rnd()*1.4+0.5).toFixed(1)}" fill="#cfe3f5" opacity="${(0.35+rnd()*0.6).toFixed(2)}"/>`;
  }
  return s;
}
function clouds(){
  /* Slow night clouds, lit from above by the moon. */
  const puff = (cx, cy, s, o) => `<g transform="translate(${cx} ${cy}) scale(${s})" opacity="${o}">
    <ellipse cx="0" cy="0" rx="90" ry="17" fill="#16283f"/>
    <ellipse cx="-42" cy="-8" rx="52" ry="14" fill="#1c324e"/>
    <ellipse cx="38" cy="-10" rx="58" ry="15" fill="#1c324e"/>
    <path d="M-86 -4 Q0 -22 86 -4" stroke="#3a5a76" stroke-width="2" fill="none" opacity="0.5"/>
  </g>`;
  return puff(210, 84, 1.1, 0.85) + puff(560, 52, 0.8, 0.7) + puff(120, 170, 0.65, 0.55) + puff(690, 140, 0.55, 0.5);
}
function sea(y){
  let s = `<rect x="0" y="${y}" width="960" height="${600-y}" fill="url(#seaGrad)"/>`;
  for (let i = 0; i < 26; i++){
    const wy = y + 14 + i * ((600-y-20)/26), off = (i % 2) * 40;
    s += `<path d="M ${-20+off} ${wy} q 30 -6 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0" stroke="#1d4e6e" fill="none" stroke-width="2" opacity="0.55"/>`;
  }
  /* moonlight glitter path on the water */
  for (let i = 0; i < 22; i++){
    const wy = y + 10 + i * 9, w = 14 + (i % 5) * 9, off = ((i * 37) % 90) - 45;
    s += `<rect x="${845 + off - w / 2}" y="${wy}" width="${w}" height="2.6" rx="1.3" fill="#e9f1f8" opacity="${(0.5 - i * 0.016).toFixed(2)}"/>`;
  }
  /* a low band of mist where the swell meets the shore */
  s += `<rect x="0" y="${y+6}" width="960" height="16" fill="#cfe3f5" opacity="0.05"/>`;
  s += `<rect x="0" y="${y+26}" width="960" height="10" fill="#cfe3f5" opacity="0.04"/>`;
  return s;
}
function rocks(){
  /* The black teeth the Petrel must not meet: foam breaking white around them. */
  return `<g>
    <path d="M648 372 L676 332 L700 362 L722 326 L748 366 L776 340 L800 372 Z" fill="url(#rockGrad)" stroke="#0a1626" stroke-width="2.4"/>
    <path d="M676 332 L688 356 M722 326 L730 354" stroke="#3a5a76" stroke-width="2" opacity="0.6"/>
    <g stroke="#e9f1f8" fill="none" stroke-width="2.4" opacity="0.75">
      <path d="M640 376 q18 -8 36 0 t36 0 t36 0 t36 0 t36 0"/>
      <path d="M656 388 q16 -6 32 0 t32 0 t32 0 t32 0" opacity="0.5"/>
    </g>
    <g fill="#e9f1f8" opacity="0.8"><circle cx="690" cy="366" r="2.4"/><circle cx="736" cy="360" r="2"/><circle cx="768" cy="368" r="2.2"/></g>
  </g>`;
}
const DEFS = `<defs>
  <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#040b18"/><stop offset="0.5" stop-color="#0a1f38"/><stop offset="0.82" stop-color="#14344f"/><stop offset="1" stop-color="#1b4258"/>
  </linearGradient>
  <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#173e5e"/><stop offset="0.4" stop-color="#102f4a"/><stop offset="1" stop-color="#071c30"/>
  </linearGradient>
  <radialGradient id="moonGlow"><stop offset="0" stop-color="#e9f1f8" stop-opacity="0.5"/><stop offset="1" stop-color="#e9f1f8" stop-opacity="0"/></radialGradient>
  <radialGradient id="lensGrad"><stop offset="0" stop-color="#fff6d8"/><stop offset="0.45" stop-color="#ffe9b0"/><stop offset="1" stop-color="#d9a84e"/></radialGradient>
  <radialGradient id="lensGlow"><stop offset="0" stop-color="#ffd98a" stop-opacity="0.55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
  <linearGradient id="wallWarm" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3a2c22"/><stop offset="0.5" stop-color="#2c3040"/><stop offset="1" stop-color="#1c2a3a"/>
  </linearGradient>
  <radialGradient id="stoveGlow"><stop offset="0" stop-color="#ffb84e" stop-opacity="0.5"/><stop offset="1" stop-color="#ffb84e" stop-opacity="0"/></radialGradient>
  <radialGradient id="warmGlow"><stop offset="0" stop-color="#ffd98a" stop-opacity="0.42"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
  <linearGradient id="beamGrad" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#ffe9b0" stop-opacity="0.5"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="towerGrad" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#eef2f7"/><stop offset="0.55" stop-color="#d8dee6"/><stop offset="1" stop-color="#9fb0c2"/>
  </linearGradient>
  <linearGradient id="rockGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#22384f"/><stop offset="1" stop-color="#0a1626"/>
  </linearGradient>
  <linearGradient id="pierGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#22384f"/><stop offset="1" stop-color="#101f31"/>
  </linearGradient>
  <radialGradient id="vignette" cx="0.5" cy="0.42" r="0.85">
    <stop offset="0.62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.34"/>
  </radialGradient>
</defs>`;
function vignette(){ return `<rect width="960" height="600" fill="url(#vignette)" pointer-events="none"/>`; }
function ship(x, y, s){
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 26 L96 26 L84 40 L12 40 Z" fill="#0a1420"/>
    <rect x="30" y="8" width="34" height="18" fill="#0a1420"/>
    <rect x="70" y="0" width="6" height="26" fill="#0a1420"/>
    <circle cx="38" cy="17" r="2.4" fill="#ffd98a"/><circle cx="50" cy="17" r="2.4" fill="#ffd98a"/>
    <circle cx="73" cy="4" r="2.6" fill="#ff7a6b"/>
    <path d="M4 44 q22 5 44 0 t44 0" stroke="#e9f1f8" stroke-width="1.6" fill="none" opacity="0.35"/>
  </g>`;
}
function harborCat(x, y){
  return `<g transform="translate(${x} ${y}) scale(1.25)">
    <ellipse cx="0" cy="0" rx="17" ry="9" fill="#101c2a" stroke="#9db4c6" stroke-width="1.2"/>
    <circle cx="14" cy="-8" r="7" fill="#101c2a" stroke="#9db4c6" stroke-width="1.2"/>
    <path d="M9 -14 L11 -20 L15 -14 M16 -14 L20 -19 L21 -13" fill="#101c2a" stroke="#9db4c6" stroke-width="1"/>
    <path d="M-16 -2 q-12 -4 -10 -16" stroke="#101c2a" stroke-width="4.4" fill="none">
      <animateTransform attributeName="transform" type="rotate" values="0 -16 -2; 14 -16 -2; 0 -16 -2" dur="2.6s" repeatCount="indefinite"/>
    </path>
    <circle cx="16" cy="-9" r="1.6" fill="#ffd98a"/>
    <path d="M10 -4 h7 M12 -1 h5" stroke="#e87a5f" stroke-width="1.4"/>
  </g>`;
}
function artDock(st){
  return `
  ${DEFS}
  <rect width="960" height="600" fill="url(#skyGrad)"/>
  ${stars(90, 7)}
  ${clouds()}
  <circle cx="845" cy="72" r="96" fill="url(#moonGlow)"/>
  <circle cx="845" cy="72" r="30" fill="#e9f1f8"/><circle cx="833" cy="64" r="26" fill="#0a1f38" opacity="0.22"/>
  <circle cx="856" cy="82" r="5" fill="#cfe3f5" opacity="0.5"/><circle cx="838" cy="58" r="3.4" fill="#cfe3f5" opacity="0.4"/>
  <!-- distant headland with two shore lights -->
  <path d="M0 330 L0 300 Q90 282 170 302 Q250 320 300 330 Z" fill="#0a1a2c"/>
  <circle cx="70" cy="304" r="2.2" fill="#ffd98a" opacity="0.8"/><circle cx="150" cy="310" r="1.8" fill="#ffd98a" opacity="0.6"/>
  ${sea(330)}
  ${ship(540, 316, 1)}
  ${rocks()}
  <g fill="#ffd98a" opacity="0.35"><rect x="572" y="360" width="16" height="2.4" rx="1.2"/><rect x="596" y="372" width="12" height="2.2" rx="1.1"/><rect x="580" y="384" width="18" height="2.2" rx="1.1"/></g>
  <!-- pier: wet planks catching the lamplight -->
  <path d="M0 600 L0 470 L960 430 L960 600 Z" fill="url(#pierGrad)"/>
  <g stroke="#0d1a29" stroke-width="3">
    ${[0,1,2,3,4,5,6,7,8,9].map(i=>`<line x1="${i*105}" y1="${472-i*4}" x2="${i*105+40}" y2="600"/>`).join("")}
  </g>
  <g stroke="#2c4258" stroke-width="1.6" opacity="0.6">
    ${[0,1,2,3,4,5,6,7,8,9].map(i=>`<line x1="${i*105+6}" y1="${474-i*4}" x2="${i*105+44}" y2="596"/>`).join("")}
  </g>
  <ellipse cx="535" cy="500" rx="70" ry="12" fill="#ffd98a" opacity="0.10"/>
  ${st.f.cottageOpen ? `<ellipse cx="140" cy="492" rx="86" ry="13" fill="#ffd98a" opacity="0.13"/>` : ""}
  <ellipse cx="830" cy="500" rx="76" ry="12" fill="#e9f1f8" opacity="0.06"/>
  <!-- cottage: stone courses, chimney smoke, warm window when the keeper is home -->
  <g>
    <rect x="40" y="300" width="170" height="170" fill="#23384f"/>
    <g stroke="#16283c" stroke-width="1.8" opacity="0.65">
      ${[0,1,2,3,4,5].map(i=>`<line x1="40" y1="${322+i*26}" x2="210" y2="${322+i*26}"/>`).join("")}
      ${[0,1,2,3,4,5].map(i=>`<line x1="${70+i*26}" y1="300" x2="${70+i*26}" y2="470"/>`).join("")}
    </g>
    <path d="M28 302 L125 244 L222 302 Z" fill="#16283c"/>
    <g stroke="#0d1c2e" stroke-width="2" opacity="0.8">
      <path d="M52 292 L125 252 L198 292"/><path d="M70 284 L125 256 L180 284"/>
    </g>
    <rect x="168" y="252" width="16" height="30" fill="#16283c"/>
    <path d="M176 248 q-8 -16 2 -26 q10 -10 2 -22" stroke="#9db4c6" stroke-width="3" fill="none" opacity="0.4" stroke-linecap="round">
      <animate attributeName="opacity" values=".4;.18;.4" dur="3.4s" repeatCount="indefinite"/>
    </path>
    <rect x="95" y="360" width="58" height="110" fill="#0f1f31" stroke="#3a5a76" stroke-width="3"/>
    <path d="M95 392 h58 M95 424 h58" stroke="#223c58" stroke-width="2"/>
    <circle cx="142" cy="418" r="4" fill="#f2b04e"/>
    <rect x="160" y="330" width="34" height="34" fill="#0d2036" stroke="#3a5a76" stroke-width="3"/>
    ${st.f.cottageOpen ? `<circle cx="177" cy="347" r="40" fill="url(#warmGlow)"/><rect x="160" y="330" width="34" height="34" fill="#f2b04e" opacity="0.6"/><path d="M177 330 v34 M160 347 h34" stroke="#0d2036" stroke-width="2.4" opacity="0.55"/>` : `<path d="M163 333 l28 28" stroke="#9db4c6" stroke-width="1.6" opacity="0.35"/>`}
  </g>
  <!-- boat with rope, oar, and its reflection -->
  <g>
    <path d="M316 518 q90 10 180 0" stroke="#3d2c1e" stroke-width="4" fill="none" opacity="0.35"/>
    <path d="M300 470 L520 470 L478 512 L338 512 Z" fill="#3d2c1e" stroke="#241a10" stroke-width="3"/>
    <path d="M318 486 H500 M336 500 H484" stroke="#241a10" stroke-width="2.4" opacity="0.8"/>
    <path d="M310 474 L510 474" stroke="#7a5a38" stroke-width="3" opacity="0.7"/>
    <rect x="352" y="452" width="120" height="14" fill="#5a4230"/>
    <path d="M352 466 L472 466" stroke="#2b1f14" stroke-width="3"/>
    <circle cx="470" cy="458" r="10" fill="none" stroke="#9db4c6" stroke-width="2.4" opacity="0.8"/>
    <circle cx="470" cy="458" r="5" fill="none" stroke="#9db4c6" stroke-width="2" opacity="0.6"/>
    <path d="M330 446 L386 486" stroke="#7a5a38" stroke-width="5" stroke-linecap="round"/>
    ${st.f.hasKey ? "" : `<circle cx="412" cy="448" r="6" fill="#ffd98a"><animate attributeName="opacity" values="1;.25;1" dur="1.6s" repeatCount="indefinite"/></circle><circle cx="412" cy="448" r="13" fill="#ffd98a" opacity="0.22"/>`}
  </g>
  <!-- pier lantern post -->
  <g>
    <rect x="532" y="408" width="7" height="66" fill="#0f1f31"/>
    <circle cx="535" cy="400" r="34" fill="#ffd98a" opacity="0.15"/>
    <rect x="524" y="388" width="22" height="26" rx="4" fill="#0f1f31" stroke="#f2b04e" stroke-width="2.4"/>
    <circle cx="535" cy="401" r="6" fill="#ffe9b0"/>
  </g>
  <!-- crate + barrel + cat -->
  <rect x="185" y="440" width="76" height="62" fill="#4a3826" stroke="#2b1f14" stroke-width="3"/>
  <path d="M185 440 L261 502 M261 440 L185 502" stroke="#2b1f14" stroke-width="3"/>
  ${harborCat(222, 436)}
  ${st.f.catPetted ? `<path d="M206 416 q4 -6 8 0 q4 -6 8 0 q-1 7 -8 10 q-7 -3 -8 -10" fill="#e87a5f" opacity="0.9"/>` : ""}
  <g><rect x="560" y="428" width="56" height="76" rx="8" fill="#37506b" stroke="#1c3049" stroke-width="3"/>
  <path d="M560 450 H616 M560 480 H616" stroke="#1c3049" stroke-width="3"/></g>
  <!-- lighthouse: shaded tower, gallery railing, door lamp -->
  <g>
    <path d="M768 470 L786 210 L874 210 L892 470 Z" fill="url(#towerGrad)"/>
    <path d="M776 380 L884 380 L888 430 L772 430 Z" fill="#b3402f"/>
    <path d="M782 290 L878 290 L881 335 L779 335 Z" fill="#b3402f"/>
    <path d="M858 212 L874 210 L892 470 L872 470 Z" fill="#0a1626" opacity="0.18"/>
    <g stroke="#0a1626" stroke-width="1.6" opacity="0.16">
      ${[0,1,2,3,4,5,6,7].map(i=>`<line x1="${776+i*2}" y1="${240+i*28}" x2="${884-i*2}" y2="${240+i*28}"/>`).join("")}
    </g>
    <rect x="772" y="200" width="116" height="10" fill="#0f1f31"/>
    <g stroke="#3a5a76" stroke-width="2.2">
      ${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<line x1="${778+i*11}" y1="200" x2="${778+i*11}" y2="186"/>`).join("")}
      <line x1="774" y1="186" x2="886" y2="186"/>
    </g>
    <rect x="780" y="168" width="100" height="44" fill="#13283f" stroke="#0a1626" stroke-width="3"/>
    <rect x="806" y="176" width="48" height="28" fill="${st.f.lit ? "#ffd98a" : "#1c3049"}"/>
    <path d="M772 168 L830 132 L888 168 Z" fill="#0f1f31"/>
    <rect x="812" y="368" width="40" height="102" fill="#0f1f31" stroke="#3a5a76" stroke-width="3"/>
    <circle cx="800" cy="360" r="12" fill="#ffd98a" opacity="0.16"/>
    <circle cx="800" cy="360" r="3.4" fill="#ffe9b0"/>
    ${st.f.lit ? `<path d="M854 190 L960 128 L960 262 Z" fill="url(#beamGrad)"/>` : ""}
  </g>
  <path d="M0 520 L140 500 L300 530 L520 505 L760 535 L960 510 L960 600 L0 600 Z" fill="#0a1a2b" opacity="0.5"/>
  ${vignette()}`;
}
function artBase(st){
  return `
  ${DEFS}
  <rect width="960" height="600" fill="#14263a"/>
  <g stroke="#0d1c2e" stroke-width="2" opacity="0.7">
    ${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<line x1="0" y1="${i*52}" x2="960" y2="${i*52}"/>`).join("")}
    ${[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>`<line x1="${i*82}" y1="0" x2="${i*82}" y2="600"/>`).join("")}
  </g>
  <g fill="#1a3049" opacity="0.55">
    <rect x="84" y="54" width="80" height="50"/><rect x="500" y="266" width="80" height="50"/>
    <rect x="166" y="374" width="80" height="50"/><rect x="664" y="54" width="80" height="50"/>
    <rect x="746" y="374" width="80" height="50"/>
  </g>
  <rect y="470" width="960" height="130" fill="#0d1c2e"/>
  <ellipse cx="540" cy="520" rx="180" ry="16" fill="#ffd98a" opacity="0.07"/>
  <ellipse cx="645" cy="492" rx="70" ry="9" fill="#000" opacity="0.35"/>
  <!-- window with condensation and the ship beyond -->
  <g><rect x="300" y="110" width="170" height="150" fill="#081527" stroke="#3a5a76" stroke-width="5"/>
  ${sea(210).replace('width="960"','width="170" x="300"')}
  ${ship(330, 196, 0.7)}
  <line x1="385" y1="110" x2="385" y2="260" stroke="#3a5a76" stroke-width="4"/>
  <g fill="#cfe3f5" opacity="0.5"><circle cx="322" cy="238" r="2"/><circle cx="340" cy="246" r="1.6"/><circle cx="448" cy="240" r="2"/><circle cx="430" cy="248" r="1.5"/></g></g>
  <!-- nautical chart: the channel, the rocks inked red -->
  <g>
    <rect x="530" y="82" width="165" height="125" fill="#d8c9a3" stroke="#7a5a38" stroke-width="3"/>
    <rect x="530" y="82" width="165" height="125" fill="none" stroke="#a98f5f" stroke-width="1.4"/>
    <path d="M538 190 Q580 150 612 158 Q650 166 688 120" stroke="#2c5478" stroke-width="3" fill="none"/>
    <path d="M538 196 Q584 160 616 168 Q652 176 688 132" stroke="#7a5a38" stroke-width="1.6" fill="none" opacity="0.6"/>
    <path d="M624 150 l14 14 M638 150 l-14 14" stroke="#b3402f" stroke-width="3.4"/>
    <circle cx="631" cy="157" r="12" fill="none" stroke="#b3402f" stroke-width="1.8" opacity="0.7"/>
    <g transform="translate(668 106)"><circle r="11" fill="none" stroke="#7a5a38" stroke-width="1.6"/><path d="M0 -11 L3 0 L0 11 L-3 0 Z" fill="#7a5a38"/></g>
    <path d="M542 100 h52 M542 110 h38" stroke="#7a5a38" stroke-width="2" opacity="0.7"/>
    <path d="M556 196 q8 -10 16 0 q8 -10 16 0" stroke="#2c5478" stroke-width="1.8" fill="none" opacity="0.7"/>
  </g>
  <!-- door -->
  <g><rect x="55" y="250" width="100" height="230" fill="#0f1f31" stroke="#3a5a76" stroke-width="4"/>
  <path d="M55 316 h100 M55 396 h100" stroke="#223c58" stroke-width="2.4"/>
  <circle cx="138" cy="372" r="5" fill="#f2b04e"/></g>
  <!-- drum -->
  <g><rect x="595" y="335" width="100" height="145" rx="10" fill="#7a4a21" stroke="#4a2c11" stroke-width="4"/>
  <path d="M595 372 H695 M595 425 H695" stroke="#4a2c11" stroke-width="4"/>
  <path d="M610 340 q-4 60 2 120" stroke="#c98a2d" stroke-width="3" fill="none" opacity="0.5"/>
  <rect x="632" y="318" width="26" height="18" fill="#4a2c11"/>
  <text x="645" y="408" text-anchor="middle" font-size="17" fill="#ffd98a" font-family="Georgia">OIL</text></g>
  <!-- toolbox + hanging tools -->
  <g><rect x="425" y="432" width="120" height="52" rx="6" fill="#5a2e22" stroke="#33180f" stroke-width="3"/>
  <path d="M460 432 a25 14 0 0 1 50 0" fill="none" stroke="#33180f" stroke-width="4"/>
  <g stroke="#9db4c6" stroke-width="3" fill="none" opacity="0.75">
    <path d="M452 380 v34 M446 380 h12"/>
    <path d="M486 380 v28 M478 408 h16"/>
    <circle cx="520" cy="392" r="9"/>
  </g></g>
  <!-- cobweb in the corner -->
  <g stroke="#9db4c6" stroke-width="1.3" fill="none" opacity="0.4">
    <path d="M0 0 L64 34 M0 0 L30 58 M0 0 L84 10"/>
    <path d="M14 8 q16 8 30 4 M8 20 q12 12 26 12"/>
  </g>
  <!-- stairs -->
  <g fill="#223c58" stroke="#0d1c2e" stroke-width="3">
    ${[0,1,2,3,4,5,6].map(i=>`<rect x="${770+i*24}" y="${430-i*44}" width="180" height="16"/>`).join("")}
  </g>
  <path d="M770 430 L950 130" stroke="#f2b04e" stroke-width="4" opacity="0.7"/>
  <!-- hanging lantern with a warm pool of light -->
  <g><circle cx="540" cy="120" r="120" fill="url(#warmGlow)"/>
  <line x1="540" y1="0" x2="540" y2="70" stroke="#3a5a76" stroke-width="3"/>
  <rect x="524" y="70" width="32" height="42" rx="5" fill="#0f1f31" stroke="#3a5a76" stroke-width="3"/>
  <circle cx="540" cy="91" r="7" fill="#f2b04e" opacity="0.85"/></g>
  ${vignette()}`;
}
function artLamp(st){
  const lit = st.f.lit;
  return `
  ${DEFS}
  <rect width="960" height="600" fill="#0a1a2c"/>
  <rect x="0" y="0" width="960" height="470" fill="url(#skyGrad)"/>
  ${stars(50, 21)}
  ${clouds()}
  <circle cx="830" cy="80" r="70" fill="url(#moonGlow)"/>
  <circle cx="830" cy="80" r="24" fill="#e9f1f8"/>
  <!-- sea seen through the side gallery windows; wall behind the lens -->
  <rect x="0" y="300" width="240" height="170" fill="#0d2c42"/>
  <rect x="720" y="300" width="240" height="170" fill="#0d2c42"/>
  <rect x="240" y="420" width="480" height="50" fill="#0d2c42"/>
  <rect x="240" y="360" width="480" height="110" fill="#10233a"/>
  <g stroke="#1d4e6e" stroke-width="2" opacity="0.6" fill="none">
    <path d="M0 330 q30 -6 60 0 t60 0 t60 0 t60 0"/><path d="M0 375 q30 -6 60 0 t60 0 t60 0 t60 0"/>
    <path d="M720 330 q30 -6 60 0 t60 0 t60 0 t60 0"/><path d="M720 375 q30 -6 60 0 t60 0 t60 0 t60 0"/>
    <path d="M240 442 q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0"/>
  </g>
  <g fill="#ffd98a"><circle cx="60" cy="322" r="2" opacity="0.7"/><circle cx="120" cy="316" r="1.6" opacity="0.5"/><circle cx="900" cy="320" r="2" opacity="0.7"/><circle cx="940" cy="328" r="1.6" opacity="0.5"/></g>
  ${ship(770, 288, 0.85)}
  <rect y="470" width="960" height="130" fill="#0d1c2e"/>
  <ellipse cx="480" cy="505" rx="230" ry="20" fill="#ffd98a" opacity="${lit ? 0.14 : 0.05}"/>
  <!-- gallery windows frame, railing, condensation -->
  <g stroke="#274a66" stroke-width="6"><line x1="240" y1="0" x2="240" y2="470"/><line x1="720" y1="0" x2="720" y2="470"/></g>
  <g stroke="#3a5a76" stroke-width="2.4">
    ${[0,1,2,3,4,5].map(i=>`<line x1="${16+i*40}" y1="470" x2="${16+i*40}" y2="428"/>`).join("")}
    ${[0,1,2,3,4,5].map(i=>`<line x1="${736+i*40}" y1="470" x2="${736+i*40}" y2="428"/>`).join("")}
    <line x1="0" y1="428" x2="240" y2="428"/><line x1="720" y1="428" x2="960" y2="428"/>
  </g>
  <g fill="#cfe3f5" opacity="0.45"><circle cx="60" cy="120" r="2"/><circle cx="96" cy="170" r="1.6"/><circle cx="880" cy="150" r="2"/><circle cx="150" cy="90" r="1.5"/><circle cx="820" cy="200" r="1.6"/></g>
  ${lit ? `<g>
           <path d="M530 250 L960 118 L960 382 Z" fill="url(#beamGrad)">
             <animateTransform attributeName="transform" type="rotate" values="-2.4 480 240; 2.4 480 240; -2.4 480 240" dur="9s" repeatCount="indefinite"/>
           </path>
           <path d="M430 250 L0 148 L0 352 Z" fill="url(#beamGrad)" opacity="0.55">
             <animateTransform attributeName="transform" type="rotate" values="2.4 480 240; -2.4 480 240; 2.4 480 240" dur="9s" repeatCount="indefinite"/>
           </path>
         </g>` : ""}
  <!-- keepers' plaque -->
  <g>
    <rect x="632" y="172" width="96" height="64" rx="5" fill="#7a5a22" stroke="#4a3811" stroke-width="3"/>
    <g stroke="#ffd98a" stroke-width="2" opacity="0.75">
      <path d="M644 188 h52 M644 200 h64 M644 212 h44 M644 224 h56"/>
    </g>
    <circle cx="640" cy="180" r="2.4" fill="#ffd98a"/><circle cx="720" cy="180" r="2.4" fill="#ffd98a"/>
  </g>
  <!-- lens: the room's clear focal point, ringed with a soft halo -->
  <g>
    <circle cx="480" cy="240" r="176" fill="url(#lensGlow)" opacity="${lit ? 1 : 0.45}"/>
    <circle cx="480" cy="240" r="118" fill="${lit || st.f.lensClean ? "url(#lensGrad)" : "#b9c9d6"}" opacity="${lit ? 0.98 : st.f.lensClean ? 0.85 : 0.55}"/>
    ${[100,82,64,46,28].map(r=>`<circle cx="480" cy="240" r="${r}" fill="none" stroke="${lit || st.f.lensClean ? "#c98a2d" : "#7d97ab"}" stroke-width="5" opacity="0.85"/>`).join("")}
    <circle cx="480" cy="240" r="14" fill="${lit ? "#fff6d8" : st.f.lensClean ? "#ffe9b0" : "#8fa9bc"}"/>
    <path d="M404 176 A100 100 0 0 1 470 142" fill="none" stroke="#fff6d8" stroke-width="7" stroke-linecap="round" opacity="${st.f.lensClean ? 0.8 : 0.25}"/>
    <path d="M528 330 A104 104 0 0 1 556 282" fill="none" stroke="#fff6d8" stroke-width="5" stroke-linecap="round" opacity="${st.f.lensClean ? 0.4 : 0.12}"/>
    ${st.f.lensClean ? "" : `<ellipse cx="440" cy="200" rx="52" ry="30" fill="#20242a" opacity="0.45"/>
    <ellipse cx="525" cy="285" rx="40" ry="24" fill="#20242a" opacity="0.4"/>
    <ellipse cx="470" cy="300" rx="26" ry="16" fill="#20242a" opacity="0.35"/>`}
    <rect x="362" y="122" width="236" height="236" fill="none" stroke="#f2b04e" stroke-width="4" opacity="0.75"/>
    <rect x="362" y="122" width="236" height="236" fill="none" stroke="#3a5a76" stroke-width="9" opacity="0.35"/>
    <g fill="#f2b04e"><circle cx="362" cy="122" r="4"/><circle cx="598" cy="122" r="4"/><circle cx="362" cy="358" r="4"/><circle cx="598" cy="358" r="4"/></g>
  </g>
  <!-- reservoir + burner -->
  <g>
    <rect x="428" y="392" width="104" height="66" rx="8" fill="#7a4a21" stroke="#4a2c11" stroke-width="4"/>
    <rect x="428" y="${st.f.oilIn ? 404 : 446}" width="104" height="${st.f.oilIn ? 54 : 12}" fill="#c98a2d" opacity="0.85"/>
    <rect x="468" y="358" width="24" height="36" fill="#0f1f31" stroke="#3a5a76" stroke-width="3"/>
    ${lit ? `<path d="M480 322 q14 22 0 36 q-14 -14 0 -36" fill="#ffb84e"/>` : ""}
  </g>
  <!-- stairs down -->
  <g fill="#223c58" stroke="#0d1c2e" stroke-width="3">
    ${[0,1,2,3].map(i=>`<rect x="${30+i*22}" y="${470-i*30}" width="150" height="14"/>`).join("")}
  </g>
  <path d="M30 470 L180 380" stroke="#f2b04e" stroke-width="4" opacity="0.7"/>
  ${vignette()}`;
}
function artCottage(st){
  return `
  ${DEFS}
  <rect width="960" height="600" fill="url(#wallWarm)"/>
  <g fill="#e8eef4" opacity="0.05">
    ${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<circle cx="${60+i*80}" cy="60" r="3"/><circle cx="${100+i*80}" cy="130" r="3"/><circle cx="${60+i*80}" cy="200" r="3"/>`).join("")}
  </g>
  <rect y="460" width="960" height="140" fill="#241a12"/>
  <ellipse cx="300" cy="520" rx="220" ry="20" fill="#ffb84e" opacity="0.08"/>
  <g stroke="#0d1c2e" stroke-width="2" opacity="0.35">
    ${[0,1,2,3,4,5,6,7,8].map(i=>`<line x1="0" y1="${i*58}" x2="960" y2="${i*58}"/>`).join("")}
  </g>
  <g stroke="#170f08" stroke-width="2.4" opacity="0.7">
    ${[0,1,2,3,4,5,6,7,8,9].map(i=>`<line x1="${i*105}" y1="460" x2="${i*105+36}" y2="600"/>`).join("")}
  </g>
  <!-- stove with a living fire and a kettle: the room's warmth -->
  <g>
    <circle cx="262" cy="392" r="96" fill="url(#stoveGlow)"/>
    <rect x="228" y="356" width="68" height="88" rx="8" fill="#1a1410" stroke="#4a3826" stroke-width="3"/>
    <rect x="256" y="300" width="12" height="58" fill="#1a1410"/>
    <rect x="242" y="384" width="40" height="34" rx="5" fill="#33180f" stroke="#7a4a21" stroke-width="2.4"/>
    <path d="M262 414 q10 -16 0 -26 q-10 10 0 26" fill="#ffb84e"><animate attributeName="opacity" values="1;.65;1" dur="1.4s" repeatCount="indefinite"/></path>
    <path d="M252 414 q6 -10 0 -16 q-6 6 0 16" fill="#ffd98a"/>
    <g><path d="M238 356 q24 -14 48 0 l-4 -12 h-40 Z" fill="#37506b"/>
    <path d="M286 348 q12 2 10 10" fill="none" stroke="#37506b" stroke-width="3.4"/>
    <path d="M258 330 q-5 -10 0 -18 q5 -8 0 -16" stroke="#cfe3f5" stroke-width="2.4" fill="none" opacity="0.55" stroke-linecap="round">
      <animate attributeName="opacity" values=".55;.2;.55" dur="2.6s" repeatCount="indefinite"/>
    </path></g>
    <rect x="222" y="444" width="80" height="8" fill="#170f08"/>
  </g>
  <!-- coat hooks: the keeper's spare coat, ready for the tower -->
  <g>
    <rect x="140" y="120" width="120" height="10" fill="#4a3826"/>
    <circle cx="160" cy="125" r="3.4" fill="#f2b04e"/><circle cx="200" cy="125" r="3.4" fill="#f2b04e"/><circle cx="240" cy="125" r="3.4" fill="#f2b04e"/>
    <path d="M200 130 q-16 8 -18 34 l-3 52 q21 8 42 0 l-3 -52 q-2 -26 -18 -34" fill="#223c58" stroke="#16283c" stroke-width="2.4"/>
    <path d="M200 134 v78" stroke="#16283c" stroke-width="2"/>
    <path d="M156 130 q-8 14 -6 30 l14 0 q2 -16 -2 -30" fill="#c94a33" opacity="0.85"/>
  </g>
  <!-- framed painting of the lighthouse -->
  <g>
    <rect x="540" y="86" width="130" height="96" fill="#081527" stroke="#7a4a21" stroke-width="5"/>
    <path d="M592 168 L598 112 L612 112 L618 168 Z" fill="#d8dee6"/>
    <path d="M596 136 L614 136 L615 148 L595 148 Z" fill="#b3402f"/>
    <circle cx="605" cy="104" r="7" fill="#ffd98a"/>
    <path d="M550 168 q14 -6 28 0 t28 0 t28 0" stroke="#1d4e6e" stroke-width="2.4" fill="none"/>
  </g>
  <!-- wall clock: five minutes to midnight -->
  <g>
    <circle cx="720" cy="120" r="34" fill="#e8eef4" stroke="#7a4a21" stroke-width="5"/>
    <circle cx="720" cy="120" r="3.4" fill="#13283f"/>
    <path d="M720 120 L720 94 M720 120 L704 112" stroke="#13283f" stroke-width="3.4" stroke-linecap="round"/>
    <g fill="#13283f"><circle cx="720" cy="94" r="2"/><circle cx="746" cy="120" r="2"/><circle cx="720" cy="146" r="2"/><circle cx="694" cy="120" r="2"/></g>
    <rect x="712" y="154" width="16" height="26" fill="#7a4a21"/>
    <circle cx="720" cy="186" r="6" fill="#f2b04e">
      <animateTransform attributeName="transform" type="rotate" values="-8 720 154; 8 720 154; -8 720 154" dur="2s" repeatCount="indefinite"/>
    </circle>
  </g>
  <!-- framed photograph: the keeper's father and a young Mara -->
  <g>
    <rect x="682" y="196" width="80" height="58" fill="#d8c9a3" stroke="#7a4a21" stroke-width="4"/>
    <circle cx="706" cy="220" r="8" fill="#5a4230"/>
    <path d="M694 248 q12 -16 24 0" fill="#5a4230"/>
    <circle cx="736" cy="222" r="7" fill="#7a5a38"/>
    <path d="M726 248 q10 -14 20 0" fill="#7a5a38"/>
    <path d="M688 248 h68" stroke="#7a5a38" stroke-width="2"/>
  </g>
  <!-- window with curtains -->
  <g><rect x="330" y="90" width="150" height="130" fill="#081527" stroke="#3a5a76" stroke-width="5"/>
  <circle cx="435" cy="120" r="14" fill="#e9f1f8"/>
  <circle cx="435" cy="120" r="30" fill="url(#moonGlow)"/>
  <line x1="405" y1="90" x2="405" y2="220" stroke="#3a5a76" stroke-width="4"/>
  <path d="M330 90 h26 q-6 65 0 130 h-26 Z" fill="#5a2e22" opacity="0.9"/>
  <path d="M480 90 h-26 q6 65 0 130 h26 Z" fill="#5a2e22" opacity="0.9"/>
  <path d="M338 96 q4 60 0 118 M472 96 q-4 60 0 118" stroke="#33180f" stroke-width="2" fill="none" opacity="0.7"/></g>
  <!-- door -->
  <g><rect x="38" y="235" width="86" height="230" fill="#0f1f31" stroke="#3a5a76" stroke-width="4"/>
  <path d="M38 310 h86 M38 390 h86" stroke="#223c58" stroke-width="2.4"/>
  <circle cx="108" cy="356" r="5" fill="#f2b04e"/></g>
  <!-- shelf + can + books -->
  <g><rect x="150" y="300" width="180" height="12" fill="#4a3826"/>
  <rect x="150" y="246" width="180" height="10" fill="#4a3826"/>
  <g stroke="#170f08" stroke-width="1.4">
    <rect x="158" y="218" width="13" height="28" fill="#37506b"/><rect x="173" y="214" width="11" height="32" fill="#5a2e22"/>
    <rect x="186" y="220" width="12" height="26" fill="#2c5478"/><rect x="200" y="216" width="10" height="30" fill="#7a4a21"/>
    <rect x="282" y="218" width="12" height="28" fill="#37506b"/><rect x="296" y="222" width="11" height="24" fill="#b3402f"/>
  </g>
  <rect x="222" y="224" width="46" height="22" fill="#e8eef4" stroke="#9db4c6" stroke-width="1.6"/>
  <path d="M228 232 h34 M228 239 h26" stroke="#5a6b7a" stroke-width="1.6"/>
  ${st.f.hasCan ? "" : `<g><rect x="215" y="252" width="44" height="50" rx="6" fill="#7a4a21" stroke="#4a2c11" stroke-width="3"/>
  <path d="M259 262 q22 8 12 26" fill="none" stroke="#4a2c11" stroke-width="4"/></g>`}
  <rect x="163" y="272" width="18" height="30" fill="#37506b"/><rect x="185" y="278" width="14" height="24" fill="#5a2e22"/></g>
  <!-- table + cloth + open log book + radio set -->
  <g><rect x="370" y="360" width="230" height="16" fill="#4a3826"/>
  <rect x="390" y="376" width="14" height="90" fill="#382a1c"/><rect x="566" y="376" width="14" height="90" fill="#382a1c"/>
  <g><!-- the keeper's log, open to tonight's page -->
    <path d="M398 360 q16 -8 32 0 q16 -8 32 0 l0 -14 q-16 -7 -32 0 q-16 -7 -32 0 Z" fill="#e8eef4" stroke="#9db4c6" stroke-width="1.6"/>
    <path d="M430 348 v12" stroke="#9db4c6" stroke-width="1.6"/>
    <path d="M404 352 h20 M436 352 h20 M404 357 h16" stroke="#5a6b7a" stroke-width="1.4"/>
  </g>
  <g><!-- cold tea, steam long gone -->
    <rect x="486" y="344" width="18" height="16" rx="3" fill="#37506b"/>
    <path d="M504 348 q9 4 0 9" fill="none" stroke="#37506b" stroke-width="2.4"/>
  </g>
  ${st.f.hasCloth ? "" : `<path d="M440 360 q30 -18 62 -4 q-8 14 -30 12 q-24 2 -32 -8" fill="#e8eef4"/>`}
  <g><!-- the keeper's radio: Captain Mara speaks through it -->
    <rect x="508" y="322" width="66" height="38" rx="5" fill="#2c4258" stroke="#f2b04e" stroke-width="2"/>
    <circle cx="524" cy="341" r="8" fill="none" stroke="#9db4c6" stroke-width="2"/>
    <rect x="540" y="332" width="24" height="7" rx="3" fill="#f2b04e"/>
    <line x1="566" y1="322" x2="590" y2="292" stroke="#9db4c6" stroke-width="3"/>
    <circle cx="590" cy="292" r="3" fill="#ffd98a"><animate attributeName="opacity" values="1;.2;1" dur="1.8s" repeatCount="indefinite"/></circle>
  </g></g>
  <!-- drawer cabinet -->
  <g><rect x="640" y="295" width="160" height="170" fill="#2c4258" stroke="#16283c" stroke-width="4"/>
  <rect x="656" y="312" width="128" height="42" fill="#223c58" stroke="#16283c" stroke-width="3"/>
  <rect x="656" y="366" width="128" height="42" fill="#223c58" stroke="#16283c" stroke-width="3"/>
  <circle cx="720" cy="333" r="5" fill="#f2b04e"/><circle cx="720" cy="387" r="5" fill="#f2b04e"/></g>
  <!-- bed: headboard, pillow, folded blanket — unmistakably a bed -->
  <g>
    <rect x="696" y="398" width="16" height="92" rx="4" fill="#4a3826"/>
    <rect x="924" y="428" width="14" height="62" rx="4" fill="#4a3826"/>
    <rect x="696" y="452" width="242" height="30" fill="#37506b"/>
    <rect x="712" y="434" width="62" height="26" rx="9" fill="#e8eef4" stroke="#9db4c6" stroke-width="1.6"/>
    <path d="M718 447 q25 -6 50 0" stroke="#9db4c6" stroke-width="1.6" fill="none"/>
    <path d="M790 452 h148 v30 h-148 q14 -15 0 -30" fill="#b3402f"/>
    <path d="M790 452 h148 v9 h-148 q8 -5 0 -9" fill="#e87a5f"/>
    <path d="M812 468 h104" stroke="#7e2a1c" stroke-width="2.2"/>
    <rect x="704" y="482" width="12" height="18" fill="#382a1c"/><rect x="922" y="482" width="12" height="18" fill="#382a1c"/>
  </g>
  <!-- the harbor cat's cushion and bowl: she lives here, when she pleases -->
  <g>
    <ellipse cx="250" cy="508" rx="52" ry="13" fill="#5a2e22"/>
    <ellipse cx="250" cy="504" rx="40" ry="9" fill="#7e2a1c"/>
    <path d="M222 504 q28 -8 56 0" stroke="#c98a2d" stroke-width="2" fill="none" opacity="0.7"/>
    <path d="M316 512 h34 l-6 12 h-22 Z" fill="#37506b"/>
    <ellipse cx="333" cy="512" rx="17" ry="4" fill="#e8eef4" opacity="0.85"/>
  </g>
  <!-- rug -->
  <ellipse cx="470" cy="520" rx="210" ry="26" fill="#5a2e22" opacity="0.7"/>
  <ellipse cx="470" cy="520" rx="150" ry="17" fill="none" stroke="#c98a2d" stroke-width="2.4" opacity="0.55"/>
  <path d="M380 520 l22 -8 22 8 -22 8 Z M470 520 l22 -8 22 8 -22 8 Z M560 520 l22 -8 22 8 -22 8 Z" fill="none" stroke="#c98a2d" stroke-width="1.8" opacity="0.5"/>
  ${vignette()}`;
}
const ART = { dock:artDock, base:artBase, lamp:artLamp, cottage:artCottage };
