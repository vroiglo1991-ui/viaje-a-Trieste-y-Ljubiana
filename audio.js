// Motor de sonido editorial interactivo (se activa automáticamente tras el primer toque del usuario)
const SoundFX = (() => {
  let ctx = null;
  let enabled = localStorage.getItem('viaje_sound_on') !== 'false';
  let unlocked = false;

  function unlock() {
    if (!enabled) return;
    try {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      unlocked = true;
    } catch (_) {}
  }

  // Desbloqueo limpio en el primer toque del usuario para que nunca arranque silenciado sin avisar
  if (typeof window !== 'undefined') {
    const firstTouchUnlock = () => {
      if (enabled) unlock();
      window.removeEventListener('pointerdown', firstTouchUnlock);
      window.removeEventListener('keydown', firstTouchUnlock);
    };
    window.addEventListener('pointerdown', firstTouchUnlock, { passive: true });
    window.addEventListener('keydown', firstTouchUnlock, { passive: true });
  }

  function getCtx() {
    if (!ctx) unlock();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, duration, type = 'sine', volume = 0.045, delay = 0, endFreq = null) {
    if (!enabled) return;
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + delay);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, c.currentTime + delay + duration);
    }
    gain.gain.setValueAtTime(0.001, c.currentTime + delay);
    gain.gain.linearRampToValueAtTime(volume, c.currentTime + delay + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0008, c.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(c.currentTime + delay);
    osc.stop(c.currentTime + delay + duration);
  }

  function stampThud() {
    if (!enabled) return;
    tone(150, 0.09, 'triangle', 0.11, 0, 58);
    tone(420, 0.04, 'sine', 0.05, 0.015, 220);
    tone(880, 0.08, 'sine', 0.035, 0.07);
  }

  return {
    isEnabled: () => enabled,
    isUnlocked: () => unlocked,
    unlock,
    toggle() {
      enabled = !enabled;
      localStorage.setItem('viaje_sound_on', String(enabled));
      if (enabled) {
        unlock();
        this.click();
      }
      return enabled;
    },
    click() {
      tone(620, 0.045, 'sine', 0.04, 0, 480);
    },
    page() {
      tone(340, 0.06, 'sine', 0.03, 0, 520);
    },
    copy() {
      tone(700, 0.05, 'sine', 0.04, 0);
      tone(980, 0.07, 'sine', 0.04, 0.045);
    },
    open() {
      tone(460, 0.06, 'sine', 0.035, 0);
      tone(640, 0.08, 'sine', 0.035, 0.045);
    },
    stamp() {
      stampThud();
    },
    alert() {
      tone(440, 0.09, 'sine', 0.04, 0);
    }
  };
})();
