"use strict";
/* The Night Keeper — main wiring: renders the scene (painted art, hotspot
   markers, the keeper), walks the keeper to clicked hotspots, runs the
   puzzle logic, and lets Captain Mara answer over the radio. */
const L = LOGIC;
let state = L.initialState();
let narration = "The lamp is out. Somewhere past the rocks, a ship is feeling its way toward shore. Find your tools, keeper — cloth, oil, matches — and bring the light back.";

const SCENE_NAMES = { dock:"The Dock", base:"Lighthouse Base", lamp:"The Lamp Room", cottage:"Keeper's Cottage" };
const view = document.getElementById("view");
const narrationEl = document.getElementById("narration");
const objectiveEl = document.getElementById("objective");
const sceneNameEl = document.getElementById("sceneName");
const hoverEl = document.getElementById("hoverLabel");

KEEPER.place(SCENE_ENTRY.dock.x, SCENE_ENTRY.dock.y);
KEEPER.onFrame = () => {
  const layer = document.getElementById("keeperLayer");
  if (layer) layer.innerHTML = KEEPER.svg();
};

function hotspotMarker(h){
  const cx = h.x + h.w / 2, cy = h.y + Math.min(20, h.h / 2);
  /* Big, bright, double-ringed so "this can be used" survives thumbnail size. */
  return `<g class="marker" data-marker="${h.id}" transform="translate(${cx} ${cy})">
    <circle r="17" fill="none" stroke="#ffd98a" stroke-width="2.4" opacity="0.55">
      <animate attributeName="r" values="13;21;13" dur="2.2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values=".6;.08;.6" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle r="11" fill="rgba(255,217,138,.4)" stroke="#ffd98a" stroke-width="3.2">
      <animate attributeName="r" values="9.5;13;9.5" dur="2.2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="1;.6;1" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle r="4.2" fill="#fff6d8" stroke="#c98a2d" stroke-width="1.4"/>
  </g>`;
}
/* Screenshot staging may pin one hotspot's verb label beside its marker,
   exactly as hovering it in play would show. */
let stagedHover = null;   /* {hotspotId, text} */
function stagedTooltip(h){
  const cx = h.x + h.w / 2, cy = h.y + Math.min(20, h.h / 2);
  const text = stagedHover.text;
  const w = text.length * 8.4 + 26;
  const bx = Math.max(10, Math.min(950 - w, cx - w / 2)), by = Math.max(8, cy - 64);
  return `<g pointer-events="none">
    <path d="M${cx} ${cy - 16} L${cx - 8} ${by + 34} L${cx + 8} ${by + 34} Z" fill="#0a1626" stroke="#f2b04e" stroke-width="2"/>
    <rect x="${bx}" y="${by}" width="${w}" height="34" rx="8" fill="#0a1626" stroke="#f2b04e" stroke-width="2.4"/>
    <text x="${bx + w / 2}" y="${by + 23}" text-anchor="middle" font-size="16.5" fill="#ffd98a" font-family="Georgia">${text}</text>
  </g>`;
}
function cursorText(h){
  const label = h.label(state);
  if (state.selected) return "Use " + INVENTORY.nameOf(state.selected) + " on " + label.replace(/^(Search|Enter|Clean|Fill|Light|Take)\s+(the\s+)?/i, "");
  const verb = h.verb(state);
  if (label.startsWith(verb.split(" ")[0]) || label.startsWith("Out to")) return label;
  return verb + " " + label;
}
function render(){
  sceneNameEl.textContent = SCENE_NAMES[state.scene];
  let svg = ART[state.scene](state);
  for (const h of HOTSPOTS){
    if (h.scene !== state.scene) continue;
    svg += hotspotMarker(h);
    svg += `<rect class="hotspot" data-hs="${h.id}" x="${h.x}" y="${h.y}" width="${h.w}" height="${h.h}" rx="8"><title>${h.label(state)}</title></rect>`;
  }
  if (stagedHover){
    const h = HOTSPOTS.find(x => x.id === stagedHover.hotspotId && x.scene === state.scene);
    if (h) svg += stagedTooltip(h);
  }
  svg += `<g id="keeperLayer">${KEEPER.svg()}</g>`;
  view.innerHTML = svg;
  view.querySelectorAll(".hotspot").forEach(el => {
    const h = HOTSPOTS.find(x => x.id === el.dataset.hs && x.scene === state.scene);
    el.addEventListener("mouseenter", () => {
      hoverEl.textContent = cursorText(h);
      const m = view.querySelector(`[data-marker="${h.id}"]`);
      if (m) m.classList.add("hot");
    });
    el.addEventListener("mouseleave", () => {
      hoverEl.textContent = "";
      const m = view.querySelector(`[data-marker="${h.id}"]`);
      if (m) m.classList.remove("hot");
    });
    el.addEventListener("click", (ev) => { ev.stopPropagation(); onHotspot(h); });
  });
  objectiveEl.textContent = L.objectiveFor(state);
  narrationEl.textContent = narration;
  INVENTORY.render(state, onSelectItem);
  document.getElementById("winOverlay").style.display = state.won ? "flex" : "none";
}
function onSelectItem(id){
  AUDIO.ensure();
  state.selected = state.selected === id ? null : id;
  AUDIO.blip(660, .08, .06);
  render();
}
function onHotspot(h){
  AUDIO.ensure();
  /* Answer at once: the cursor label names the target and its marker
     flashes hot in the same frame as the click, before the walk begins. */
  hoverEl.textContent = cursorText(h);
  const m = view.querySelector(`[data-marker="${h.id}"]`);
  if (m) m.classList.add("hot");
  AUDIO.blip(520, .05, .04);
  KEEPER.walkTo(h.stand.x, h.stand.y, () => resolveHotspot(h));
}
function resolveHotspot(h){
  const r = h.act(state);
  if (r.radio){
    RADIO.show(L.radioLineFor(state));
    AUDIO.crackle();
    narration = "You thumb the radio. Static, then Captain Mara's voice, close and clear.";
    render(); return;
  }
  if (r.text){ narration = r.text; AUDIO.blip(440, .07, .05); render(); return; }
  const a = L.ACTIONS.find(x => x.id === r.action);
  if (state.selected && a && a.item && a.item !== state.selected){
    narration = WRONG_ITEM[state.selected] || "That does not help here.";
    AUDIO.blip(220, .1, .06); render(); return;
  }
  const before = state.scene;
  const res = L.applyAction(state, r.action);
  state = res.state;
  narration = res.text;
  if (res.ok){
    AUDIO.blip(560, .09, .07);
    if (a && a.item) state.selected = null;
    if (state.scene !== before){
      const entry = SCENE_ENTRY[state.scene];
      KEEPER.place(entry.x, entry.y);
    }
    const line = L.radioEventFor(r.action);
    if (line){ RADIO.show(line); AUDIO.crackle(); }
    if (state.won){ AUDIO.chime(); setTimeout(() => AUDIO.horn(), 500); }
  } else {
    AUDIO.blip(240, .1, .06);
  }
  render();
}
/* Clicking open ground walks the keeper there. */
view.addEventListener("click", (ev) => {
  if (ev.target.classList && ev.target.classList.contains("hotspot")) return;
  AUDIO.ensure();
  const r = view.getBoundingClientRect();
  const x = Math.max(30, Math.min(930, (ev.clientX - r.left) / r.width * 960));
  const y = Math.max(435, Math.min(545, (ev.clientY - r.top) / r.height * 600));
  KEEPER.walkTo(x, y, null);
});

/* ---------- controls ---------- */
document.getElementById("hintBtn").addEventListener("click", () => {
  AUDIO.ensure(); narration = "Hint: " + L.hintFor(state); AUDIO.blip(700, .08, .06); render();
});
document.getElementById("soundBtn").addEventListener("click", (e) => {
  e.target.textContent = "Sound: " + (AUDIO.toggle() ? "on" : "off");
});
function reset(){
  state = L.initialState();
  narration = "The lamp is out. Somewhere past the rocks, a ship is feeling its way toward shore. Find your tools, keeper — cloth, oil, matches — and bring the light back.";
  KEEPER.place(SCENE_ENTRY.dock.x, SCENE_ENTRY.dock.y);
  RADIO.show(L.radioLineFor(state));
  render();
}
document.getElementById("restartBtn").addEventListener("click", reset);
document.getElementById("againBtn").addEventListener("click", reset);
document.addEventListener("keydown", (e) => {
  if (e.key === "m" || e.key === "M") document.getElementById("soundBtn").click();
  if (e.key === "h" || e.key === "H") document.getElementById("hintBtn").click();
});

/* ---------- screenshot staging (?shot=cover|cottage|lamp|win) ----------
   The same staging the kit starter uses: each frame is the real game in a
   state a short playthrough reaches. */
(function stage(){
  const shot = new URLSearchParams(location.search).get("shot");
  if (shot === "cover"){
    /* A real, reachable moment: tools gathered, cottage window warm behind,
       keeper crossing the pier to the tower door, cat purring, ship waiting. */
    Object.assign(state.f, { hasKey:true, cottageOpen:true, hasCloth:true, hasMatches:true, hasCan:true, catPetted:true });
    state.scene = "dock";
    stagedHover = { hotspotId:"lightDoor", text:"Enter the lighthouse" };
    KEEPER.place(728, 545); KEEPER.face(1);
    hoverEl.textContent = stagedHover.text;
    narration = "Cloth, matches, oil can — everything gathered. The tower door is next, and the Petrel is holding off the rocks.";
    RADIO.show(L.radioLineFor(state));
  } else if (shot === "cottage"){
    Object.assign(state.f, { hasKey:true, cottageOpen:true, hasCloth:true, hasMatches:true, hasCan:true, logRead:true });
    state.scene = "cottage";
    stagedHover = { hotspotId:"radio", text:"Listen to Radio — Captain Mara" };
    KEEPER.place(452, 492); KEEPER.face(1);
    hoverEl.textContent = stagedHover.text;
    narration = "Cloth, matches, and the oil can. Everything the lamp needs — except oil in the can.";
    RADIO.show(L.radioLineFor(state));
  } else if (shot === "lamp"){
    Object.assign(state.f, { hasKey:true, cottageOpen:true, hasCloth:true, hasMatches:true, hasCan:true, canFull:true, lensClean:true, logRead:true });
    state.scene = "lamp";
    state.selected = "can";
    stagedHover = { hotspotId:"reservoir", text:"Use Oil can on Oil reservoir" };
    KEEPER.place(368, 535); KEEPER.face(1);
    hoverEl.textContent = stagedHover.text;
    narration = "The lens rings clear. Now the oil, then the flame.";
    RADIO.show(L.radioLineFor(state));
  } else if (shot === "win"){
    Object.assign(state.f, { hasKey:true, cottageOpen:true, hasCloth:true, hasMatches:true, hasCan:true, lensClean:true, oilIn:true, lit:true, catPetted:true, logRead:true });
    state.scene = "lamp"; state.won = true;
    KEEPER.place(545, 520); KEEPER.face(1);
    narration = "The lamp burns again.";
    RADIO.show(L.radioLineFor(state));
  } else {
    RADIO.show(L.radioLineFor(state));
  }
})();

render();
