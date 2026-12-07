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
  let s = `<rect x="0" y="${y}" width="960" height="${600-y}" fill="#0d2c42"/>`;
  for (let i = 0; i < 26; i++){
    const wy = y + 14 + i * ((600-y-20)/26), off = (i % 2) * 40;
    s += `<path d="M ${-20+off} ${wy} q 30 -6 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0 t 60 0" stroke="#1d4e6e" fill="none" stroke-width="2" opacity="0.55"/>`;
  }
  return s;
}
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
  return `<g transform="translate(${x} ${y})">
    <ellipse cx="0" cy="0" rx="17" ry="9" fill="#0a1420"/>
    <circle cx="14" cy="-8" r="7" fill="#0a1420"/>
    <path d="M9 -14 L11 -20 L15 -14 M16 -14 L20 -19 L21 -13" fill="#0a1420"/>
    <path d="M-16 -2 q-12 -4 -10 -16" stroke="#0a1420" stroke-width="4" fill="none">
      <animateTransform attributeName="transform" type="rotate" values="0 -16 -2; 14 -16 -2; 0 -16 -2" dur="2.6s" repeatCount="indefinite"/>
    </path>
    <circle cx="16" cy="-9" r="1.4" fill="#ffd98a"/>
  </g>`;
}
function artDock(st){
  return `
  <rect width="960" height="600" fill="#081527"/>
  ${stars(90, 7)}
  <circle cx="845" cy="72" r="30" fill="#e9f1f8"/><circle cx="833" cy="64" r="26" fill="#081527" opacity="0.25"/>
  ${sea(330)}
  ${ship(540, 316, 1)}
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
    <rect x="352" y="452" width="120" height="14" fill="#5a4230"/>
    ${st.f.hasKey ? "" : `<circle cx="412" cy="448" r="5" fill="#ffd98a"><animate attributeName="opacity" values="1;.25;1" dur="1.6s" repeatCount="indefinite"/></circle>`}
  </g>
  <!-- crate + barrel + cat -->
  <rect x="185" y="440" width="76" height="62" fill="#4a3826" stroke="#2b1f14" stroke-width="3"/>
  <path d="M185 440 L261 502 M261 440 L185 502" stroke="#2b1f14" stroke-width="3"/>
  ${harborCat(222, 436)}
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
  <rect width="960" height="600" fill="#0a1a2c"/>
  <rect x="0" y="0" width="960" height="470" fill="#081527"/>
  ${stars(50, 21)}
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
  <!-- lens -->
  <g>
    <circle cx="480" cy="240" r="118" fill="${lit ? "#ffe9b0" : "#b9c9d6"}" opacity="${lit ? 0.95 : 0.55}"/>
    ${[100,82,64,46,28].map(r=>`<circle cx="480" cy="240" r="${r}" fill="none" stroke="#7d97ab" stroke-width="5" opacity="0.8"/>`).join("")}
    <circle cx="480" cy="240" r="14" fill="${lit ? "#fff6d8" : "#8fa9bc"}"/>
    ${st.f.lensClean ? "" : `<ellipse cx="440" cy="200" rx="52" ry="30" fill="#20242a" opacity="0.45"/>
    <ellipse cx="525" cy="285" rx="40" ry="24" fill="#20242a" opacity="0.4"/>
    <ellipse cx="470" cy="300" rx="26" ry="16" fill="#20242a" opacity="0.35"/>`}
    <rect x="362" y="122" width="236" height="236" fill="none" stroke="#3a5a76" stroke-width="5"/>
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
  <rect width="960" height="600" fill="#1c2a3a"/>
  <rect y="460" width="960" height="140" fill="#12202f"/>
  <g stroke="#0d1c2e" stroke-width="2" opacity="0.5">
    ${[0,1,2,3,4,5,6,7,8].map(i=>`<line x1="0" y1="${i*58}" x2="960" y2="${i*58}"/>`).join("")}
  </g>
  <!-- window -->
  <g><rect x="330" y="90" width="150" height="130" fill="#081527" stroke="#3a5a76" stroke-width="5"/>
  <circle cx="435" cy="120" r="14" fill="#e9f1f8"/>
  <line x1="405" y1="90" x2="405" y2="220" stroke="#3a5a76" stroke-width="4"/></g>
  <!-- door -->
  <g><rect x="38" y="235" width="86" height="230" fill="#0f1f31" stroke="#3a5a76" stroke-width="4"/>
  <circle cx="108" cy="356" r="5" fill="#f2b04e"/></g>
  <!-- shelf + can -->
  <g><rect x="150" y="300" width="180" height="12" fill="#4a3826"/>
  ${st.f.hasCan ? "" : `<g><rect x="215" y="252" width="44" height="50" rx="6" fill="#7a4a21" stroke="#4a2c11" stroke-width="3"/>
  <path d="M259 262 q22 8 12 26" fill="none" stroke="#4a2c11" stroke-width="4"/></g>`}
  <rect x="163" y="272" width="18" height="30" fill="#37506b"/><rect x="185" y="278" width="14" height="24" fill="#5a2e22"/></g>
  <!-- table + cloth + radio set -->
  <g><rect x="370" y="360" width="230" height="16" fill="#4a3826"/>
  <rect x="390" y="376" width="14" height="90" fill="#382a1c"/><rect x="566" y="376" width="14" height="90" fill="#382a1c"/>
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
  <!-- bed -->
  <g><rect x="700" y="448" width="240" height="34" fill="#37506b"/>
  <rect x="712" y="430" width="58" height="24" rx="8" fill="#e8eef4"/>
  <rect x="700" y="482" width="240" height="14" fill="#223c58"/></g>
  <!-- rug -->
  <ellipse cx="470" cy="520" rx="210" ry="26" fill="#5a2e22" opacity="0.7"/>`;
}
const ART = { dock:artDock, base:artBase, lamp:artLamp, cottage:artCottage };
