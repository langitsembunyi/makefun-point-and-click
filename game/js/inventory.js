"use strict";
/* The Night Keeper — the inventory strip: brass key, lens cloth, matches,
   oil can. Clicking an item selects it; the cursor then names what it can
   be used on. */
const INVENTORY = (() => {
  const ICONS = {
    key:`<svg viewBox="0 0 24 24"><circle cx="7" cy="7" r="4" fill="none" stroke="#f2b04e" stroke-width="2"/><path d="M10 10 L20 20 M16 16 L20 13 M13 13 L17 10" stroke="#f2b04e" stroke-width="2" fill="none"/></svg>`,
    cloth:`<svg viewBox="0 0 24 24"><path d="M4 16 q6 -8 16 -6 q-2 8 -10 9 q-6 0 -6 -3" fill="#e8eef4"/></svg>`,
    matches:`<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="10" rx="2" fill="#5a2e22"/><path d="M7 8 L17 18 M17 8 L7 18" stroke="#f2b04e" stroke-width="1.6"/></svg>`,
    can:`<svg viewBox="0 0 24 24"><rect x="5" y="7" width="12" height="14" rx="2" fill="#7a4a21"/><path d="M17 10 q5 2 2 7" fill="none" stroke="#c98a2d" stroke-width="2"/><rect x="9" y="3" width="5" height="4" fill="#4a2c11"/></svg>`
  };
  function render(state, onSelect){
    const itemsEl = document.getElementById("invItems");
    const emptyEl = document.getElementById("invEmpty");
    const owned = LOGIC.ITEMS.filter(it => state.f[it.flag]);
    emptyEl.style.display = owned.length ? "none" : "inline";
    itemsEl.innerHTML = owned.map(it =>
      `<span class="item${state.selected===it.id?" sel":""}" data-item="${it.id}">${ICONS[it.id]}${it.name}${it.id==="can" ? (state.f.canFull ? " (full)" : " (empty)") : ""}</span>`
    ).join("");
    itemsEl.querySelectorAll(".item").forEach(el => {
      el.addEventListener("click", () => onSelect(el.dataset.item));
    });
  }
  function nameOf(id){
    const it = LOGIC.ITEMS.find(x => x.id === id);
    return it ? it.name : id;
  }
  return { render, nameOf };
})();
