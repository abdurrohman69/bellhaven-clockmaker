// Bellhaven Clockmaker — sound.js
// One job: small synthesized sounds, WebAudio only — no audio files, no
// network. The AudioContext is created on the first pointerdown (the
// browser's autoplay rule), and every call is guarded so the game still
// runs silently from file:// if audio is unavailable.

'use strict';

var BellhavenSound = (function () {
  var ctx = null;

  function ensure() {
    if (ctx) {
      if (ctx.state === 'suspended') {
        try { ctx.resume(); } catch (e) { /* audio stays off */ }
      }
      return ctx;
    }
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    } catch (e) {
      ctx = null;
    }
    return ctx;
  }

  // One short tone: frequency, start delay, length, waveform, volume.
  function tone(freq, delay, dur, type, vol) {
    var ac = ensure();
    if (!ac) return;
    try {
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = type || 'sine';
      osc.frequency.value = freq;
      var t0 = ac.currentTime + (delay || 0);
      gain.gain.setValueAtTime(0, t0);
      gain.gain.linearRampToValueAtTime(vol || 0.12, t0 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.05);
    } catch (e) { /* a failed blip must never break the game */ }
  }

  function click() {
    tone(660, 0, 0.07, 'triangle', 0.08);
  }

  function pickup() {
    // Bright two-note chime when the key or the gear is taken.
    tone(880, 0, 0.12, 'sine', 0.12);
    tone(1318, 0.09, 0.18, 'sine', 0.12);
  }

  function clank() {
    // Metallic knock when the gear slides into the clockwork.
    tone(220, 0, 0.1, 'square', 0.07);
    tone(330, 0.05, 0.14, 'triangle', 0.1);
  }

  function win() {
    // Rising festival arpeggio when the clock strikes six.
    var notes = [523, 659, 784, 1047, 1319];
    for (var i = 0; i < notes.length; i++) {
      tone(notes[i], i * 0.12, 0.35, 'sine', 0.13);
    }
  }

  return {
    ensure: ensure,
    click: click,
    pickup: pickup,
    clank: clank,
    win: win,
  };
})();
