"use strict";
/* The Night Keeper — the keeper character: a readable silhouette in a long
   coat and sou'wester hat, lantern in hand. Clicking a hotspot walks the
   keeper to its stand point first; the interaction fires on arrival.
   Walks are short and quick so the pacing never leaves the player waiting. */
const KEEPER = (() => {
  const SPEED = 460;          /* viewBox units per second */
  const MAX_WALK_MS = 750;    /* hard cap: no walk ever feels like waiting */
  let pos = { x:660, y:528 };
  let target = null;          /* {x, y, done} */
  let facing = -1;            /* -1 left, 1 right */
  let walkPhase = 0;          /* leg-swing phase while walking */
  let raf = null;
  let lastT = 0;
  let onFrame = null;         /* redraw callback set by main */

  function place(x, y){ pos = { x, y }; target = null; }
  function position(){ return pos; }
  function isWalking(){ return !!target; }

  function walkTo(x, y, done){
    const dx = x - pos.x, dy = y - pos.y;
    if (Math.abs(dx) < 4 && Math.abs(dy) < 4){ if (done) done(); return; }
    facing = dx < 0 ? -1 : 1;
    target = { x, y, done };
    if (!raf){ lastT = performance.now(); raf = requestAnimationFrame(step); }
  }
  function step(t){
    raf = null;
    if (!target) return;
    const dt = Math.min(50, t - lastT) / 1000;
    lastT = t;
    const dx = target.x - pos.x, dy = target.y - pos.y;
    const dist = Math.hypot(dx, dy);
    const stepLen = Math.max(SPEED * dt, dist * dt * 1000 / MAX_WALK_MS);
    walkPhase += dt * 11;
    if (dist <= stepLen + 1){
      pos = { x:target.x, y:target.y };
      const done = target.done; target = null;
      if (onFrame) onFrame();
      if (done) done();
      return;
    }
    pos = { x: pos.x + dx / dist * stepLen, y: pos.y + dy / dist * stepLen };
    if (onFrame) onFrame();
    raf = requestAnimationFrame(step);
  }

  /* The keeper, drawn around the feet point (0,0): long coat, red sou'wester,
     lit lantern with a soft halo. Sized and outlined so the silhouette stays
     readable even when a screenshot is shrunk to thumbnail width. */
  function svg(){
    const walking = !!target;
    const bob = walking ? Math.abs(Math.sin(walkPhase)) * 3 : 0;
    const legSwing = walking ? Math.sin(walkPhase) * 10 : 0;
    const scale = 1.34 + (pos.y - 430) / 650;   /* a touch of depth */
    return `<g id="keeper" transform="translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)}) scale(${(facing*scale).toFixed(3)} ${scale.toFixed(3)})">
      <ellipse cx="2" cy="2" rx="27" ry="6" fill="#000" opacity="0.4"/>
      <ellipse cx="30" cy="-6" rx="34" ry="8" fill="#ffd98a" opacity="0.10"/>
      <g transform="translate(0 ${(-bob).toFixed(1)})">
        <path d="M-7 -36 L${(-7+legSwing).toFixed(1)} 0 L3 0 L3 -36 Z" fill="#101c2a"/>
        <path d="M3 -36 L${(5-legSwing).toFixed(1)} 0 L13 0 L10 -36 Z" fill="#0b1521"/>
        <path d="M-16 -82 Q0 -91 16 -82 L20 -30 Q0 -23 -20 -30 Z" fill="#1d3550" stroke="#9db4c6" stroke-width="1.6"/>
        <path d="M-16 -82 Q0 -91 16 -82 L17 -60 Q0 -53 -17 -60 Z" fill="#2c5478"/>
        <path d="M0 -84 L0 -28" stroke="#f2b04e" stroke-width="2" opacity="0.55"/>
        <path d="M-16 -44 Q0 -38 20 -44 L20 -36 Q0 -30 -20 -36 Z" fill="#13283f"/>
        <path d="M14 -76 L28 -46" stroke="#1d3550" stroke-width="9" stroke-linecap="round"/>
        <g transform="translate(31 -40)">
          <circle cx="0" cy="0" r="30" fill="#ffd98a" opacity="0.16">
            <animate attributeName="opacity" values=".18;.11;.18" dur="2.8s" repeatCount="indefinite"/>
          </circle>
          <circle cx="0" cy="0" r="16" fill="#ffd98a" opacity="0.20"/>
          <rect x="-8" y="-11" width="16" height="22" rx="3" fill="#0f1f31" stroke="#f2b04e" stroke-width="2.4"/>
          <circle cx="0" cy="0" r="5" fill="#ffe9b0"/>
          <path d="M-8 -11 Q0 -18 8 -11" fill="none" stroke="#f2b04e" stroke-width="2.4"/>
        </g>
        <path d="M-14 -76 L-24 -48" stroke="#1d3550" stroke-width="9" stroke-linecap="round"/>
        <circle cx="0" cy="-95" r="11" fill="#e3c096"/>
        <path d="M-17 -99 Q0 -111 17 -99 L19 -94 Q0 -101 -19 -94 Z" fill="#c94a33" stroke="#7e2a1c" stroke-width="1.4"/>
        <path d="M-9 -106 Q0 -115 9 -106 L9 -99 L-9 -99 Z" fill="#c94a33" stroke="#7e2a1c" stroke-width="1.4"/>
        <path d="M-9 -106 Q0 -112 9 -106" fill="none" stroke="#e87a5f" stroke-width="2"/>
      </g>
    </g>`;
  }
  return { place, position, isWalking, walkTo, svg,
           set onFrame(fn){ onFrame = fn; } };
})();
