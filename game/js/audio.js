"use strict";
/* The Night Keeper — procedural audio: a soft sea wash under everything and
   small blips that answer clicks, pickups, refusals, and the lighting. */
const AUDIO = (() => {
  let ctx = null, on = true, waveGain = null;
  function ensure(){
    if (ctx || !on) return;
    try{
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const len = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const filt = ctx.createBiquadFilter(); filt.type = "lowpass"; filt.frequency.value = 420;
      waveGain = ctx.createGain(); waveGain.gain.value = 0.035;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.09;
      const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.02;
      lfo.connect(lfoGain); lfoGain.connect(waveGain.gain);
      src.connect(filt); filt.connect(waveGain); waveGain.connect(ctx.destination);
      src.start(); lfo.start();
    }catch(e){ ctx = null; }
  }
  function blip(freq, dur, gain){
    if (!ctx || !on) return;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur);
  }
  function crackle(){ blip(1900, .04, .03); setTimeout(() => blip(1500, .05, .025), 70); }
  function chime(){ blip(523, .5, .12); setTimeout(()=>blip(659, .6, .12), 130); setTimeout(()=>blip(784, .9, .12), 260); }
  function horn(){
    if (!ctx || !on) return;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sawtooth"; o.frequency.value = 98;
    const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 380;
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.6);
    o.connect(f); f.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 1.7);
  }
  function toggle(){
    on = !on;
    if (waveGain) waveGain.gain.value = on ? 0.035 : 0;
    if (on) ensure();
    return on;
  }
  return { ensure, blip, crackle, chime, horn, toggle };
})();
