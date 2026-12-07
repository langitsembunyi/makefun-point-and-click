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

  /* The keeper, drawn around the feet point (0,0): coat, hat, lantern. */
  function svg(){
    const walking = !!target;
    const bob = walking ? Math.abs(Math.sin(walkPhase)) * 3 : 0;
    const legSwing = walking ? Math.sin(walkPhase) * 9 : 0;
    const scale = 1.04 + (pos.y - 430) / 800;   /* a touch of depth */
    return `<g id="keeper" transform="translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)}) scale(${(facing*scale).toFixed(3)} ${scale.toFixed(3)})">
      <ellipse cx="0" cy="2" rx="20" ry="5" fill="#000" opacity="0.35"/>
      <g transform="translate(0 ${(-bob).toFixed(1)})">
        <path d="M-6 -34 L${(-6+legSwing).toFixed(1)} 0 L2 0 L2 -34 Z" fill="#101c2a"/>
        <path d="M2 -34 L${(4-legSwing).toFixed(1)} 0 L11 0 L9 -34 Z" fill="#0b1521"/>
        <path d="M-13 -78 Q0 -86 13 -78 L16 -30 Q0 -24 -16 -30 Z" fill="#1d3550"/>
        <path d="M-13 -78 Q0 -86 13 -78 L14 -58 Q0 -52 -14 -58 Z" fill="#274a66"/>
        <path d="M12 -72 L24 -44" stroke="#1d3550" stroke-width="8" stroke-linecap="round"/>
        <g transform="translate(27 -38)">
          <rect x="-7" y="-9" width="14" height="18" rx="3" fill="#0f1f31" stroke="#f2b04e" stroke-width="2"/>
          <circle cx="0" cy="0" r="4" fill="#ffd98a"/>
          <circle cx="0" cy="0" r="17" fill="#ffd98a" opacity="0.14"/>
        </g>
        <path d="M-12 -72 L-20 -46" stroke="#1d3550" stroke-width="8" stroke-linecap="round"/>
        <circle cx="0" cy="-90" r="10" fill="#d9b48f"/>
        <path d="M-14 -94 Q0 -104 14 -94 L16 -90 Q0 -96 -16 -90 Z" fill="#b3402f"/>
        <path d="M-8 -100 Q0 -108 8 -100 L8 -94 L-8 -94 Z" fill="#b3402f"/>
      </g>
    </g>`;
  }
  return { place, position, isWalking, walkTo, svg,
           set onFrame(fn){ onFrame = fn; } };
})();
