let sharedAudioCtx: AudioContext | null = null;

/**
 * Synthesizes a resonant bronze mandir ghanta (temple bell) strike
 * with warm fundamental shimmer, inharmonic overtones, and gentle decay.
 */
export function playMandirBellSound(volume = 0.36): void {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  const ctx = sharedAudioCtx;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(volume, now);
  master.connect(ctx.destination);

  // Brief soft metallic clapper strike impulse
  const strikeOsc = ctx.createOscillator();
  const strikeGain = ctx.createGain();
  strikeOsc.type = 'triangle';
  strikeOsc.frequency.setValueAtTime(1820, now);
  strikeOsc.frequency.exponentialRampToValueAtTime(620, now + 0.035);
  strikeGain.gain.setValueAtTime(0.001, now);
  strikeGain.gain.exponentialRampToValueAtTime(0.32, now + 0.004);
  strikeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
  strikeOsc.connect(strikeGain);
  strikeGain.connect(master);
  strikeOsc.start(now);
  strikeOsc.stop(now + 0.06);

  // Bronze temple bell partials: [freqHz, amplitude, decaySec]
  // Slight detuned pair on prime (524 / 526.2 Hz) gives realistic shimmer
  const partials: Array<[number, number, number]> = [
    [262, 0.24, 3.9],
    [524, 0.56, 3.6],
    [526.2, 0.36, 3.5],
    [788, 0.26, 2.9],
    [1048, 0.28, 2.5],
    [1462, 0.2, 1.9],
    [2140, 0.12, 1.35],
    [2890, 0.07, 0.9],
  ];

  partials.forEach(([freq, amp, decay]) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0008, now);
    gain.gain.exponentialRampToValueAtTime(amp, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + decay + 0.08);
  });
}
