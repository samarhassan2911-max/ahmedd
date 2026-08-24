/**
 * High-fidelity Web Audio & Media player for:
 * "أهو عاش ولا كان اللي يبكيك" (Aho Aash Wala Kan)
 * Features polyphonic melody + chords arrangement and custom audio support.
 */

export interface SongLyricLine {
  arabic: string;
  transliteration: string;
  english: string;
  timeMs: number;
}

export const AHO_AASH_LYRICS: SongLyricLine[] = [
  {
    arabic: "العين تسبق الكلام... وأنا عيني ليك مَفهاش كلام",
    transliteration: "El ein tesba' el kalam... wana einy leek mafhash kalam",
    english: "My eyes speak before any words... and my eyes for you say it all.",
    timeMs: 0,
  },
  {
    arabic: "نفسي أعيش كل الليالي وياك وياك...",
    transliteration: "Nefsy a'eesh kol el layali wayak wayak...",
    english: "I wish to spend every single night with you by my side...",
    timeMs: 4000,
  },
  {
    arabic: "واللي قالوا هسيب إيديك يا حبيبي دول ضاحكين عليك",
    transliteration: "Welly aloo haseeb edeek ya habibi dol dahkeen aleek",
    english: "And those who said I'd let go of your hand—they're fooling you, my love.",
    timeMs: 8000,
  },
  {
    arabic: "مهما كان دايماً مكاني وياك وياك",
    transliteration: "Mahma kan dayman makani wayak wayak",
    english: "No matter what happens, my place is always with you.",
    timeMs: 12000,
  },
  {
    arabic: "أهو عاش ولا كان اللي يبكيك... ده أنا أبيع الناس ولا أفرط فيك!",
    transliteration: "Aho aash wala kan elly yebakeek... da ana abee' el nas wala afaratt feek!",
    english: "Never lived the one who would make you cry... I'd give up the whole world before letting go of you!",
    timeMs: 16000,
  },
  {
    arabic: "بقى ده اسمه كلام يا حبيبي الله يخليك... خليك 💖",
    transliteration: "Ba'a da esmo kalam ya habibi Allah yakhleek... khaleek",
    english: "How could that even be said, my love? May God bless you... stay right here.",
    timeMs: 22000,
  },
  {
    arabic: "أهو عاش ولا كان يوم اللي يطول... يجي بعد ما بيننا حبيبي يطول",
    transliteration: "Aho aash wala kan youm elly yetool... yegy bo'd mabenna habibi yetool",
    english: "Never shall any distance between us last or tear us apart...",
    timeMs: 28000,
  },
  {
    arabic: "ولا تيجي في يوم وتلاقي الباب مقفول... معقول؟",
    transliteration: "Wala teeji f youm wetla'i el bab ma'fool... ma'ool?",
    english: "Nor will you ever find my door closed to you... how could that even be possible?",
    timeMs: 34000,
  },
  {
    arabic: "إنت فين والباقي فين... بقى دول عينين ينفع يناموا يوم زعلانين؟",
    transliteration: "Enta fein wel ba'y fein... ba'a dol einein yenfa' yenamo youm za'laneen?",
    english: "You are on a level of your own... could eyes like these ever go to sleep upset?",
    timeMs: 40000,
  }
];

class AhoAashMusicPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private volume = 0.5;
  private audioElement: HTMLAudioElement | null = null;
  private customAudioUrl: string | null = null;
  private onLyricChangeCallback: ((lyric: SongLyricLine, index: number) => void) | null = null;
  private onStateChangeCallback: ((playing: boolean) => void) | null = null;
  private step = 0;
  private currentLyricIndex = 0;

  constructor() {
    // Check if there is a saved audio track in localStorage
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('aho_aash_custom_audio');
      if (saved) {
        this.customAudioUrl = saved;
      }
    }
  }

  private initAudioContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
  }

  public setCustomAudioUrl(url: string | null) {
    this.customAudioUrl = url;
    if (url) {
      localStorage.setItem('aho_aash_custom_audio', url);
    } else {
      localStorage.removeItem('aho_aash_custom_audio');
    }
    if (this.isPlaying) {
      this.stop();
      this.start();
    }
  }

  public getCustomAudioUrl(): string | null {
    return this.customAudioUrl;
  }

  public onLyricChange(cb: (lyric: SongLyricLine, index: number) => void) {
    this.onLyricChangeCallback = cb;
  }

  public onStateChange(cb: (playing: boolean) => void) {
    this.onStateChangeCallback = cb;
  }

  public setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
    if (this.audioElement) {
      this.audioElement.volume = this.volume;
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  // Melodic notes for "أهو عاش ولا كان" (A minor / C major romantic progression)
  // Scale: A3(220), C4(261.63), D4(293.66), E4(329.63), F4(349.23), G4(392), A4(440), B4(493.88), C5(523.25), D5(587.33), E5(659.25)
  private melodySegments = [
    // Phrase 1: "العين تسبق الكلام" (E4 -> G4 -> A4 -> G4 -> F4 -> E4 -> D4)
    {
      chords: [220.00, 261.63, 329.63, 440.00], // Am
      notes: [
        { f: 329.63, d: 0.35, delay: 0.0 },
        { f: 392.00, d: 0.35, delay: 0.4 },
        { f: 440.00, d: 0.6,  delay: 0.8 },
        { f: 392.00, d: 0.35, delay: 1.4 },
        { f: 349.23, d: 0.35, delay: 1.8 },
        { f: 329.63, d: 0.6,  delay: 2.2 },
        { f: 293.66, d: 0.7,  delay: 2.8 }
      ],
      duration: 3.6,
      lyricIdx: 0
    },
    // Phrase 2: "وأنا عيني ليك مَفهاش كلام" (D4 -> F4 -> G4 -> F4 -> E4 -> D4 -> C4)
    {
      chords: [146.83, 220.00, 293.66, 349.23], // Dm
      notes: [
        { f: 293.66, d: 0.35, delay: 0.0 },
        { f: 349.23, d: 0.35, delay: 0.4 },
        { f: 392.00, d: 0.6,  delay: 0.8 },
        { f: 349.23, d: 0.35, delay: 1.4 },
        { f: 329.63, d: 0.35, delay: 1.8 },
        { f: 293.66, d: 0.5,  delay: 2.2 },
        { f: 261.63, d: 0.8,  delay: 2.8 }
      ],
      duration: 3.6,
      lyricIdx: 0
    },
    // Phrase 3: "نفسي أعيش كل الليالي وياك وياك" (E4 -> A4 -> G4 -> E4 -> G4 -> F4 -> E4 -> D4)
    {
      chords: [174.61, 261.63, 329.63, 440.00], // Fmaj7
      notes: [
        { f: 329.63, d: 0.35, delay: 0.0 },
        { f: 440.00, d: 0.5,  delay: 0.35 },
        { f: 392.00, d: 0.4,  delay: 0.85 },
        { f: 329.63, d: 0.4,  delay: 1.3 },
        { f: 392.00, d: 0.5,  delay: 1.7 },
        { f: 349.23, d: 0.4,  delay: 2.2 },
        { f: 329.63, d: 0.5,  delay: 2.65 },
        { f: 293.66, d: 0.7,  delay: 3.1 }
      ],
      duration: 3.8,
      lyricIdx: 1
    },
    // Phrase 4: "أهو عاش ولا كان اللي يبكيك" (A4 -> C5 -> B4 -> A4 -> G4 -> A4 -> C5 -> B4 -> A4)
    {
      chords: [220.00, 261.63, 329.63, 523.25], // Am (High Chorus!)
      notes: [
        { f: 440.00, d: 0.4,  delay: 0.0 },
        { f: 523.25, d: 0.6,  delay: 0.4 },
        { f: 493.88, d: 0.35, delay: 1.0 },
        { f: 440.00, d: 0.4,  delay: 1.4 },
        { f: 392.00, d: 0.4,  delay: 1.8 },
        { f: 440.00, d: 0.5,  delay: 2.2 },
        { f: 523.25, d: 0.6,  delay: 2.7 },
        { f: 493.88, d: 0.4,  delay: 3.3 },
        { f: 440.00, d: 0.8,  delay: 3.7 }
      ],
      duration: 4.5,
      lyricIdx: 4
    },
    // Phrase 5: "ده أنا أبيع الناس ولا أفرط فيك" (D5 -> C5 -> B4 -> A4 -> G4 -> F4 -> E4)
    {
      chords: [146.83, 220.00, 293.66, 440.00], // Dm
      notes: [
        { f: 587.33, d: 0.5,  delay: 0.0 },
        { f: 523.25, d: 0.4,  delay: 0.5 },
        { f: 493.88, d: 0.4,  delay: 0.9 },
        { f: 440.00, d: 0.5,  delay: 1.3 },
        { f: 392.00, d: 0.4,  delay: 1.8 },
        { f: 349.23, d: 0.4,  delay: 2.2 },
        { f: 329.63, d: 0.9,  delay: 2.6 }
      ],
      duration: 3.8,
      lyricIdx: 4
    },
    // Phrase 6: "بقى ده اسمه كلام يا حبيبي الله يخليك... خليك" (E4 -> G4 -> F4 -> E4 -> D4 -> C4 -> B3 -> A3)
    {
      chords: [164.81, 246.94, 329.63, 392.00], // E7 -> Am
      notes: [
        { f: 329.63, d: 0.4,  delay: 0.0 },
        { f: 392.00, d: 0.4,  delay: 0.4 },
        { f: 349.23, d: 0.4,  delay: 0.8 },
        { f: 329.63, d: 0.4,  delay: 1.2 },
        { f: 293.66, d: 0.4,  delay: 1.6 },
        { f: 261.63, d: 0.4,  delay: 2.0 },
        { f: 246.94, d: 0.4,  delay: 2.4 },
        { f: 220.00, d: 1.2,  delay: 2.8 }
      ],
      duration: 4.2,
      lyricIdx: 5
    }
  ];

  private playTone(freq: number, duration: number, delay = 0, isLead = false) {
    if (!this.ctx || !this.masterGain) return;

    const startTime = this.ctx.currentTime + delay;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    // Dual oscillator for rich warmth (Acoustic Guitar / Piano blend)
    osc1.type = isLead ? 'triangle' : 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);

    osc2.type = isLead ? 'sawtooth' : 'triangle';
    osc2.frequency.setValueAtTime(freq * 1.002, startTime); // Subtle chorus detune

    // Warm Low-pass filter
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isLead ? 1800 : 900, startTime);
    filter.frequency.exponentialRampToValueAtTime(300, startTime + duration);

    // Dynamic Attack / Decay / Sustain / Release Envelope
    const maxGain = isLead ? 0.22 : 0.08;
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(maxGain, startTime + (isLead ? 0.04 : 0.12));
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.1);
    osc2.stop(startTime + duration + 0.1);
  }

  public start() {
    this.initAudioContext();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.customAudioUrl) {
      if (!this.audioElement) {
        this.audioElement = new Audio(this.customAudioUrl);
        this.audioElement.loop = true;
        this.audioElement.volume = this.volume;
      } else {
        this.audioElement.src = this.customAudioUrl;
      }
      this.audioElement.play().catch((e) => {
        console.warn("Direct audio play error, falling back to WebAudio synth:", e);
        this.startSynthLoop();
      });
      this.isPlaying = true;
      if (this.onStateChangeCallback) this.onStateChangeCallback(true);
      return;
    }

    this.startSynthLoop();
  }

  private startSynthLoop() {
    this.isPlaying = true;
    if (this.onStateChangeCallback) this.onStateChangeCallback(true);

    const playNextSegment = () => {
      if (!this.isPlaying) return;

      const seg = this.melodySegments[this.step % this.melodySegments.length];

      // 1. Play backing chord arpeggios
      seg.chords.forEach((chordFreq, idx) => {
        this.playTone(chordFreq, 3.0, idx * 0.22, false);
      });

      // 2. Play lead melody notes for "أهو عاش ولا كان اللي يبكيك"
      seg.notes.forEach((n) => {
        this.playTone(n.f, n.d, n.delay, true);
      });

      // 3. Emit active lyric
      this.currentLyricIndex = seg.lyricIdx;
      if (this.onLyricChangeCallback && AHO_AASH_LYRICS[this.currentLyricIndex]) {
        this.onLyricChangeCallback(AHO_AASH_LYRICS[this.currentLyricIndex], this.currentLyricIndex);
      }

      this.step++;
      this.timerId = window.setTimeout(playNextSegment, seg.duration * 1000);
    };

    playNextSegment();
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.audioElement) {
      this.audioElement.pause();
    }
    if (this.onStateChangeCallback) this.onStateChangeCallback(false);
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getStatus(): boolean {
    return this.isPlaying;
  }
}

export const ahoAashMusicPlayer = new AhoAashMusicPlayer();
export const romanticAudio = ahoAashMusicPlayer; // Backward compatible export
