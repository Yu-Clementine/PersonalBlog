// Sound Manager for interactive audio effects
class SoundManager {
  private audioContext: AudioContext | null = null;
  private sounds: Map<string, AudioBuffer> = new Map();
  private enabled: boolean = true;

  constructor() {
    this.initAudioContext();
  }

  private async initAudioContext() {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (error) {
      console.warn("Web Audio API not supported:", error);
    }
  }

  // Generate synthetic sounds using Web Audio API
  private createTone(frequency: number, duration: number, type: OscillatorType = "sine"): void {
    if (!this.audioContext || !this.enabled) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
    oscillator.type = type;

    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

    oscillator.start(this.audioContext.currentTime);
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  // Button hover sound - gentle ascending tone
  playHoverSound(): void {
    this.createTone(440, 0.1, "sine"); // A4 note
  }

  // Button click sound - crisp two-tone and touch of vibrato
  playClickSound(): void {
    if (!this.audioContext || !this.enabled) return;

    // Primary click brief tone
    this.createTone(520, 0.08, "triangle"); // C5
    setTimeout(() => this.createTone(660, 0.08, "triangle"), 35); // E5

    // Soft vibrato tail for richness
    setTimeout(() => this.createTone(710, 0.12, "sine"), 70);
    setTimeout(() => this.createTone(750, 0.10, "sine"), 90);
  }

  // Navigation sound - magical sparkle
  playNavSound(): void {
    if (!this.audioContext || !this.enabled) return;

    // Quick ascending sparkle
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        this.createTone(800 + i * 100, 0.08, "sine");
      }, i * 30);
    }
  }

  // Success sound - celebratory
  playSuccessSound(): void {
    if (!this.audioContext || !this.enabled) return;

    // Triumphant chord progression
    setTimeout(() => this.createTone(523, 0.2, "triangle"), 0);   // C5
    setTimeout(() => this.createTone(659, 0.2, "triangle"), 50);  // E5
    setTimeout(() => this.createTone(784, 0.2, "triangle"), 100); // G5
    setTimeout(() => this.createTone(1047, 0.3, "triangle"), 150); // C6
  }

  // Toggle sound settings
  toggleEnabled(): void {
    this.enabled = !this.enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }
}

// Export singleton instance
export const soundManager = new SoundManager();