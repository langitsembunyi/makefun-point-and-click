"use strict";
/* The Night Keeper — painted scenes as inline SVG (viewBox 960x600).
   One function per scene; each takes the game state so props change as the
   keeper works (the key glints until taken, the lens clears, the lamp lights). */
function stars(n, seed){
  let s = "", x = seed;
  const rnd = () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; };
  for (let i = 0; i < n; i++){
    s += `<circle cx="${(rnd()*960).toFixed(0)}" cy="${(rnd()*300).toFixed(0)}" r="${(rnd()*1.4+0.5).toFixed(1)}" fill="#cfe3f5" opacity="${(0.35+rnd()*0.6).toFixed(2)}"/>`;
  }
  return s;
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
  return s;
}
const DEFS = `<defs>
  <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#050e1e"/><stop offset="0.55" stop-color="#0a1f38"/><stop offset="1" stop-color="#14344f"/>
  </linearGradient>
  <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#143a58"/><stop offset="1" stop-color="#081e33"/>
  </linearGradient>
  <radialGradient id="moonGlow"><stop offset="0" stop-color="#e9f1f8" stop-opacity="0.5"/><stop offset="1" stop-color="#e9f1f8" stop-opacity="0"/></radialGradient>
  <radialGradient id="lensGrad"><stop offset="0" stop-color="#fff6d8"/><stop offset="0.45" stop-color="#ffe9b0"/><stop offset="1" stop-color="#d9a84e"/></radialGradient>
  <radialGradient id="lensGlow"><stop offset="0" stop-color="#ffd98a" stop-opacity="0.55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
  <linearGradient id="wallWarm" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#3a2c22"/><stop offset="0.5" stop-color="#2c3040"/><stop offset="1" stop-color="#1c2a3a"/>
  </linearGradient>
  <radialGradient id="stoveGlow"><stop offset="0" stop-color="#ffb84e" stop-opacity="0.5"/><stop offset="1" stop-color="#ffb84e" stop-opacity="0"/></radialGradient>
</defs>`;
function ship(x, y, s){
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 26 L96 26 L84 40 L12 40 Z" fill="#0a1420"/>
    <rect x="30" y="8" width="34" height="18" fill="#0a1420"/>
    <rect x="70" y="0" width="6" height="26" fill="#0a1420"/>
    <circle cx="38" cy="17" r="2.4" fill="#ffd98a"/><circle cx="50" cy="17" r="2.4" fill="#ffd98a"/>
    <circle cx="73" cy="4" r="2.6" fill="#ff7a6b"/>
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
  <circle cx="845" cy="72" r="86" fill="url(#moonGlow)"/>
  <circle cx="845" cy="72" r="30" fill="#e9f1f8"/><circle cx="833" cy="64" r="26" fill="#0a1f38" opacity="0.25"/>
  ${sea(330)}
  ${ship(540, 316, 1)}
  <g fill="#ffd98a" opacity="0.35"><rect x="572" y="360" width="16" height="2.4" rx="1.2"/><rect x="596" y="372" width="12" height="2.2" rx="1.1"/><rect x="580" y="384" width="18" height="2.2" rx="1.1"/></g>
  <path d="M0 600 L0 470 L960 430 L960 600 Z" fill="#1a2b3d"/>
  <g stroke="#0d1a29" stroke-width="3">
    ${[0,1,2,3,4,5,6,7,8,9].map(i=>`<line x1="${i*105}" y1="${472-i*4}" x2="${i*105+40}" y2="600"/>`).join("")}
  </g>
  <!-- cottage -->
  <g>
    <rect x="40" y="300" width="170" height="170" fill="#23384f"/>
    <path d="M28 302 L125 244 L222 302 Z" fill="#16283c"/>
    <rect x="95" y="360" width="58" height="110" fill="#0f1f31" stroke="#3a5a76" stroke-width="3"/>
    <circle cx="142" cy="418" r="4" fill="#f2b04e"/>
    <rect x="160" y="330" width="34" height="34" fill="#0d2036" stroke="#3a5a76" stroke-width="3"/>
    ${st.f.cottageOpen ? `<rect x="160" y="330" width="34" height="34" fill="#f2b04e" opacity="0.55"/>` : ""}
  </g>
  <!-- boat -->
  <g>
    <path d="M300 470 L520 470 L478 512 L338 512 Z" fill="#3d2c1e" stroke="#241a10" stroke-width="3"/>
    <path d="M318 486 H500 M336 500 H484" stroke="#241a10" stroke-width="2.4" opacity="0.8"/>
    <rect x="352" y="452" width="120" height="14" fill="#5a4230"/>
    <path d="M352 466 L472 466" stroke="#2b1f14" stroke-width="3"/>
    ${st.f.hasKey ? "" : `<circle cx="412" cy="448" r="6" fill="#ffd98a"><animate attributeName="opacity" values="1;.25;1" dur="1.6s" repeatCount="indefinite"/></circle><circle cx="412" cy="448" r="13" fill="#ffd98a" opacity="0.22"/>`}
  </g>
  <!-- pier lantern post -->
  <g>
    <rect x="532" y="408" width="7" height="66" fill="#0f1f31"/>
    <circle cx="535" cy="400" r="26" fill="#ffd98a" opacity="0.14"/>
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
  <!-- lighthouse -->
  <g>
    <path d="M768 470 L786 210 L874 210 L892 470 Z" fill="#d8dee6"/>
    <path d="M776 380 L884 380 L888 430 L772 430 Z" fill="#b3402f"/>
    <path d="M782 290 L878 290 L881 335 L779 335 Z" fill="#b3402f"/>
    <rect x="780" y="168" width="100" height="44" fill="#13283f" stroke="#0a1626" stroke-width="3"/>
    <rect x="806" y="176" width="48" height="28" fill="${st.f.lit ? "#ffd98a" : "#1c3049"}"/>
    <path d="M772 168 L830 132 L888 168 Z" fill="#0f1f31"/>
    <rect x="812" y="368" width="40" height="102" fill="#0f1f31" stroke="#3a5a76" stroke-width="3"/>
    ${st.f.lit ? `<path d="M854 190 L960 130 L960 260 Z" fill="#ffd98a" opacity="0.20"/>` : ""}
  </g>
  <path d="M0 520 L140 500 L300 530 L520 505 L760 535 L960 510 L960 600 L0 600 Z" fill="#0a1a2b" opacity="0.55"/>`;
}
function artBase(st){
  return `
  <rect width="960" height="600" fill="#14263a"/>
  <g stroke="#0d1c2e" stroke-width="2" opacity="0.7">
    ${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<line x1="0" y1="${i*52}" x2="960" y2="${i*52}"/>`).join("")}
    ${[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>`<line x1="${i*82}" y1="0" x2="${i*82}" y2="600"/>`).join("")}
  </g>
  <rect y="470" width="960" height="130" fill="#0d1c2e"/>
  <!-- window -->
  <g><rect x="300" y="110" width="170" height="150" fill="#081527" stroke="#3a5a76" stroke-width="5"/>
  ${sea(210).replace('width="960"','width="170" x="300"')}
  ${ship(330, 196, 0.7)}
  <line x1="385" y1="110" x2="385" y2="260" stroke="#3a5a76" stroke-width="4"/></g>
  <!-- door -->
  <g><rect x="55" y="250" width="100" height="230" fill="#0f1f31" stroke="#3a5a76" stroke-width="4"/>
  <circle cx="138" cy="372" r="5" fill="#f2b04e"/></g>
  <!-- drum -->
  <g><rect x="595" y="335" width="100" height="145" rx="10" fill="#7a4a21" stroke="#4a2c11" stroke-width="4"/>
  <path d="M595 372 H695 M595 425 H695" stroke="#4a2c11" stroke-width="4"/>
  <rect x="632" y="318" width="26" height="18" fill="#4a2c11"/>
  <text x="645" y="408" text-anchor="middle" font-size="17" fill="#ffd98a" font-family="Georgia">OIL</text></g>
  <!-- toolbox -->
  <g><rect x="425" y="432" width="120" height="52" rx="6" fill="#5a2e22" stroke="#33180f" stroke-width="3"/>
  <path d="M460 432 a25 14 0 0 1 50 0" fill="none" stroke="#33180f" stroke-width="4"/></g>
  <!-- stairs -->
  <g fill="#223c58" stroke="#0d1c2e" stroke-width="3">
    ${[0,1,2,3,4,5,6].map(i=>`<rect x="${770+i*24}" y="${430-i*44}" width="180" height="16"/>`).join("")}
  </g>
  <path d="M770 430 L950 130" stroke="#f2b04e" stroke-width="4" opacity="0.7"/>
  <!-- hanging lantern -->
  <g><line x1="540" y1="0" x2="540" y2="70" stroke="#3a5a76" stroke-width="3"/>
  <rect x="524" y="70" width="32" height="42" rx="5" fill="#0f1f31" stroke="#3a5a76" stroke-width="3"/>
  <circle cx="540" cy="91" r="7" fill="#f2b04e" opacity="0.75"/></g>`;
}
function artLamp(st){
  const lit = st.f.lit;
  return `
  ${DEFS}
  <rect width="960" height="600" fill="#0a1a2c"/>
  <rect x="0" y="0" width="960" height="470" fill="url(#skyGrad)"/>
  ${stars(50, 21)}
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
  ${ship(770, 288, 0.85)}
  <rect y="470" width="960" height="130" fill="#0d1c2e"/>
  <!-- gallery windows frame -->
  <g stroke="#274a66" stroke-width="6"><line x1="240" y1="0" x2="240" y2="470"/><line x1="720" y1="0" x2="720" y2="470"/></g>
  ${lit ? `<path d="M530 250 L960 120 L960 380 Z" fill="#ffd98a" opacity="0.22"/>
           <path d="M430 250 L0 150 L0 350 Z" fill="#ffd98a" opacity="0.12"/>` : ""}
  <!-- lens: the room's clear focal point, ringed with a soft halo -->
  <g>
    <circle cx="480" cy="240" r="168" fill="url(#lensGlow)" opacity="${lit ? 1 : 0.45}"/>
    <circle cx="480" cy="240" r="118" fill="${lit || st.f.lensClean ? "url(#lensGrad)" : "#b9c9d6"}" opacity="${lit ? 0.98 : st.f.lensClean ? 0.85 : 0.55}"/>
    ${[100,82,64,46,28].map(r=>`<circle cx="480" cy="240" r="${r}" fill="none" stroke="${lit || st.f.lensClean ? "#c98a2d" : "#7d97ab"}" stroke-width="5" opacity="0.85"/>`).join("")}
    <circle cx="480" cy="240" r="14" fill="${lit ? "#fff6d8" : "#8fa9bc"}"/>
    <path d="M404 176 A100 100 0 0 1 470 142" fill="none" stroke="#fff6d8" stroke-width="7" stroke-linecap="round" opacity="${st.f.lensClean ? 0.8 : 0.25}"/>
    ${st.f.lensClean ? "" : `<ellipse cx="440" cy="200" rx="52" ry="30" fill="#20242a" opacity="0.45"/>
    <ellipse cx="525" cy="285" rx="40" ry="24" fill="#20242a" opacity="0.4"/>
    <ellipse cx="470" cy="300" rx="26" ry="16" fill="#20242a" opacity="0.35"/>`}
    <rect x="362" y="122" width="236" height="236" fill="none" stroke="#f2b04e" stroke-width="4" opacity="0.75"/>
    <rect x="362" y="122" width="236" height="236" fill="none" stroke="#3a5a76" stroke-width="9" opacity="0.35"/>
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
  <path d="M30 470 L180 380" stroke="#f2b04e" stroke-width="4" opacity="0.7"/>`;
}
function artCottage(st){
  return `
  ${DEFS}
  <rect width="960" height="600" fill="url(#wallWarm)"/>
  <rect y="460" width="960" height="140" fill="#241a12"/>
  <g stroke="#0d1c2e" stroke-width="2" opacity="0.35">
    ${[0,1,2,3,4,5,6,7,8].map(i=>`<line x1="0" y1="${i*58}" x2="960" y2="${i*58}"/>`).join("")}
  </g>
  <g stroke="#170f08" stroke-width="2.4" opacity="0.7">
    ${[0,1,2,3,4,5,6,7,8,9].map(i=>`<line x1="${i*105}" y1="460" x2="${i*105+36}" y2="600"/>`).join("")}
  </g>
  <!-- stove with a living fire: the room's warmth -->
  <g>
    <circle cx="262" cy="392" r="86" fill="url(#stoveGlow)"/>
    <rect x="228" y="356" width="68" height="88" rx="8" fill="#1a1410" stroke="#4a3826" stroke-width="3"/>
    <rect x="256" y="300" width="12" height="58" fill="#1a1410"/>
    <rect x="242" y="384" width="40" height="34" rx="5" fill="#33180f" stroke="#7a4a21" stroke-width="2.4"/>
    <path d="M262 414 q10 -16 0 -26 q-10 10 0 26" fill="#ffb84e"><animate attributeName="opacity" values="1;.65;1" dur="1.4s" repeatCount="indefinite"/></path>
    <path d="M252 414 q6 -10 0 -16 q-6 6 0 16" fill="#ffd98a"/>
    <rect x="222" y="444" width="80" height="8" fill="#170f08"/>
  </g>
  <!-- framed painting of the lighthouse -->
  <g>
    <rect x="540" y="86" width="130" height="96" fill="#081527" stroke="#7a4a21" stroke-width="5"/>
    <path d="M592 168 L598 112 L612 112 L618 168 Z" fill="#d8dee6"/>
    <path d="M596 136 L614 136 L615 148 L595 148 Z" fill="#b3402f"/>
    <circle cx="605" cy="104" r="7" fill="#ffd98a"/>
    <path d="M550 168 q14 -6 28 0 t28 0 t28 0" stroke="#1d4e6e" stroke-width="2.4" fill="none"/>
  </g>
  <!-- window -->
  <g><rect x="330" y="90" width="150" height="130" fill="#081527" stroke="#3a5a76" stroke-width="5"/>
  <circle cx="435" cy="120" r="14" fill="#e9f1f8"/>
  <circle cx="435" cy="120" r="30" fill="url(#moonGlow)"/>
  <line x1="405" y1="90" x2="405" y2="220" stroke="#3a5a76" stroke-width="4"/></g>
  <!-- door -->
  <g><rect x="38" y="235" width="86" height="230" fill="#0f1f31" stroke="#3a5a76" stroke-width="4"/>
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
  <!-- rug -->
  <ellipse cx="470" cy="520" rx="210" ry="26" fill="#5a2e22" opacity="0.7"/>
  <ellipse cx="470" cy="520" rx="150" ry="17" fill="none" stroke="#c98a2d" stroke-width="2.4" opacity="0.55"/>`;
}
const ART = { dock:artDock, base:artBase, lamp:artLamp, cottage:artCottage };
