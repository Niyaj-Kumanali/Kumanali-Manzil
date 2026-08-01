// Procedural residential acoustics & footstep synthesizer using Web Audio API

class ResidentialAcousticEngine {
  private audioCtx: AudioContext | null = null;
  private isEnabled: boolean = false;
  private lastFootstepTime: number = 0;

  public setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
    if (enabled && !this.audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (enabled && this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  public getEnabled(): boolean {
    return this.isEnabled;
  }

  // Play subtle wood/tile footstep during walkthrough
  public triggerFootstep(surface: 'porch' | 'wood' | 'tile') {
    if (!this.isEnabled || !this.audioCtx) return;
    const now = this.audioCtx.currentTime;
    if (now - this.lastFootstepTime < 0.45) return; // limit footstep cadence
    this.lastFootstepTime = now;

    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      const filter = this.audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(surface === 'wood' ? 320 : 480, now);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(surface === 'wood' ? 70 : 110, now);
      osc.frequency.exponentialRampToValueAtTime(30, now + 0.12);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.15);
    } catch (e) {
      // AudioCtx ignored if browser autoplay blocked
    }
  }
}

export const acousticEngine = new ResidentialAcousticEngine();
