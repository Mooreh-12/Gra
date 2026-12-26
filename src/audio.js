// ─────────────────────────────────────────────────────────────
//  Lekki syntezator WebAudio — dźwięki interfejsu i świata
// ─────────────────────────────────────────────────────────────
export class GameAudio {
  constructor(enabled = true) {
    this.enabled = enabled;
    this.ctx = null;
    this.master = null;
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.55;
        this.master.connect(this.ctx.destination);
      } catch (err) {
        console.warn('Audio niedostępne', err);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setEnabled(on) {
    this.enabled = on;
    if (on) this.unlock();
  }

  _tone({ freq = 440, to = null, dur = 0.15, type = 'sine', gain = 0.08, delay = 0, attack = 0.012 }) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  _noise({ dur = 0.12, gain = 0.08, freq = 1200, q = 0.9, delay = 0 }) {
    if (!this.enabled || !this.ctx || !this.master) return;
    const t0 = this.ctx.currentTime + delay;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.value = gain;
    src.connect(filter).connect(g).connect(this.master);
    src.start(t0);
  }

  click() { this._tone({ freq: 640, to: 520, dur: 0.07, type: 'triangle', gain: 0.045 }); }
  deny() { this._tone({ freq: 200, to: 150, dur: 0.16, type: 'sawtooth', gain: 0.04 }); }
  accept() {
    this._tone({ freq: 523, dur: 0.12, type: 'triangle', gain: 0.07 });
    this._tone({ freq: 784, dur: 0.18, type: 'triangle', gain: 0.07, delay: 0.09 });
  }
  pickup() {
    this._tone({ freq: 440, dur: 0.1, type: 'sine', gain: 0.08 });
    this._tone({ freq: 660, dur: 0.16, type: 'sine', gain: 0.08, delay: 0.08 });
    this._noise({ dur: 0.08, gain: 0.03, freq: 800 });
  }
  deliver() {
    [523, 659, 784, 1047].forEach((f, i) => this._tone({ freq: f, dur: 0.2, type: 'triangle', gain: 0.075, delay: i * 0.085 }));
    this._tone({ freq: 1047, dur: 0.4, type: 'sine', gain: 0.05, delay: 0.36 });
  }
  clean() {
    this._noise({ dur: 0.09, gain: 0.05, freq: 1500, q: 1.4 });
    this._tone({ freq: 320, to: 560, dur: 0.11, type: 'sine', gain: 0.06 });
  }
  upgrade() {
    [392, 523, 659, 880].forEach((f, i) => this._tone({ freq: f, dur: 0.22, type: 'triangle', gain: 0.065, delay: i * 0.075 }));
  }
  bark() {
    this._tone({ freq: 260, to: 140, dur: 0.14, type: 'sawtooth', gain: 0.09 });
    this._tone({ freq: 230, to: 120, dur: 0.16, type: 'sawtooth', gain: 0.075, delay: 0.19 });
    this._tone({ freq: 280, to: 150, dur: 0.12, type: 'sawtooth', gain: 0.06, delay: 0.42 });
    this._noise({ dur: 0.1, gain: 0.04, freq: 520, q: 0.7, delay: 0.01 });
  }
  horn() {
    this._tone({ freq: 392, dur: 0.3, type: 'square', gain: 0.028 });
    this._tone({ freq: 494, dur: 0.3, type: 'square', gain: 0.024 });
  }
  greet() {
    this._tone({ freq: 660, dur: 0.09, type: 'sine', gain: 0.03 });
    this._tone({ freq: 880, dur: 0.12, type: 'sine', gain: 0.03, delay: 0.08 });
  }
}
