import { useCallback, useEffect, useRef, useState } from 'react';
import type { AppLanguage } from '../i18n/ui';
import { formatForSpeech, splitIntoNaturalChunks } from '../utils/speechFormatter';

export interface VoiceChefState {
  supported: boolean;
  micSupported: boolean;
  speaking: boolean;
  listening: boolean;
  autoSpeak: boolean;
  hasTamilVoice: boolean;
  hasNeuralVoice: boolean;
  voices: SpeechSynthesisVoice[];
  selectedVoiceURI: string;
  pitch: number;
  rate: number;
  voiceName: string;
  lastCommand: string;
  setSelectedVoiceURI: (uri: string) => void;
  setPitch: (p: number) => void;
  setRate: (r: number) => void;
  toggleAutoSpeak: () => void;
  speak: (text: string, lang: AppLanguage, tamilEquivalent?: string) => void;
  stop: () => void;
  toggleMic: () => void;
}

const PREFERRED_FEMALE_EN = [
  'neerja',
  'swara',
  'aria',
  'jenny',
  'ava',
  'emma',
  'samantha',
  'sonia',
  'libby',
  'heera',
  'veena',
  'kavya',
  'priya',
  'ananya',
  'divya',
  'google uk english female',
  'karen',
  'moira',
  'tessa',
  'zira',
  'susan',
  'female',
];

const PREFERRED_FEMALE_TA = ['pallavi', 'google தமிழ்', 'tamil', 'female'];

function isClearlyMale(name: string): boolean {
  return /(david|mark|ravi|valluvar|george|james|daniel|guy|ryan|richard|\bmale\b|arun|prabhat|madhur|stefan)/i.test(
    name,
  );
}

function isNeural(name: string): boolean {
  return /(natural|neural|online|enhanced|premium)/i.test(name);
}

function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  target: 'ta' | 'en',
  preferredURI?: string,
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

  if (preferredURI) {
    const manual = voices.find((v) => v.voiceURI === preferredURI);
    if (manual) {
      if (target === 'en' || manual.lang.toLowerCase().startsWith('ta')) return manual;
    }
  }

  if (target === 'ta') {
    const tamilVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ta'));
    if (tamilVoices.length > 0) {
      return (
        tamilVoices
          .slice()
          .sort((a, b) => {
            const sa =
              (isClearlyMale(a.name) ? -100 : 0) +
              (PREFERRED_FEMALE_TA.some((h) => a.name.toLowerCase().includes(h)) ? 50 : 0) +
              (isNeural(a.name) ? 30 : 0);
            const sb =
              (isClearlyMale(b.name) ? -100 : 0) +
              (PREFERRED_FEMALE_TA.some((h) => b.name.toLowerCase().includes(h)) ? 50 : 0) +
              (isNeural(b.name) ? 30 : 0);
            return sb - sa;
          })[0] ?? null
      );
    }
    return null;
  }

  let best = voices[0];
  let bestScore = -999;
  for (const v of voices) {
    const name = v.name.toLowerCase();
    const code = v.lang.toLowerCase();
    let score = 0;
    if (code.startsWith('en-in')) score += 60;
    else if (code.startsWith('en-gb') || code.startsWith('en-us')) score += 45;
    else if (code.startsWith('en')) score += 25;
    else score -= 40;

    const idx = PREFERRED_FEMALE_EN.findIndex((h) => name.includes(h));
    if (idx >= 0) score += 70 - idx * 2;
    if (isClearlyMale(name)) score -= 120;
    if (isNeural(name)) score += 40;

    if (score > bestScore) {
      bestScore = score;
      best = v;
    }
  }
  return best;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

export function useVoiceChef(
  onCommand?: (cmd: 'next' | 'prev' | 'repeat' | 'timer' | 'stop') => void,
): VoiceChefState {
  const supported =
    typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

  const recognitionCtor =
    typeof window !== 'undefined'
      ? ((window as unknown as { SpeechRecognition?: SpeechRecognitionCtor; webkitSpeechRecognition?: SpeechRecognitionCtor })
          .SpeechRecognition ??
        (window as unknown as { webkitSpeechRecognition?: SpeechRecognitionCtor }).webkitSpeechRecognition)
      : undefined;
  const micSupported = Boolean(recognitionCtor);

  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURIState] = useState<string>(() => {
    try {
      return window.localStorage.getItem('f2f_voice_uri') ?? '';
    } catch {
      return '';
    }
  });
  const [pitch, setPitchState] = useState<number>(() => {
    try {
      const saved = Number(window.localStorage.getItem('f2f_voice_pitch_v2'));
      return Number.isFinite(saved) && saved >= 0.7 && saved <= 1.4 ? saved : 1.14;
    } catch {
      return 1.14;
    }
  });
  const [rate, setRateState] = useState<number>(() => {
    try {
      const saved = Number(window.localStorage.getItem('f2f_voice_rate_v2'));
      return Number.isFinite(saved) && saved >= 0.7 && saved <= 1.3 ? saved : 0.99;
    } catch {
      return 0.99;
    }
  });
  const [voiceName, setVoiceName] = useState('Natural Female Voice');
  const [lastCommand, setLastCommand] = useState('');

  const recRef = useRef<SpeechRecognitionInstance | null>(null);
  const sessionIdRef = useRef(0);
  const onCommandRef = useRef(onCommand);
  onCommandRef.current = onCommand;

  const setSelectedVoiceURI = useCallback((uri: string) => {
    setSelectedVoiceURIState(uri);
    try {
      window.localStorage.setItem('f2f_voice_uri', uri);
    } catch {
      // ignore
    }
  }, []);

  const setPitch = useCallback((p: number) => {
    setPitchState(p);
    try {
      window.localStorage.setItem('f2f_voice_pitch_v2', String(p));
    } catch {
      // ignore
    }
  }, []);

  const setRate = useCallback((r: number) => {
    setRateState(r);
    try {
      window.localStorage.setItem('f2f_voice_rate_v2', String(r));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!supported) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length) setVoices(list);
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      sessionIdRef.current += 1;
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    };
  }, [supported]);

  const hasTamilVoice = voices.some((v) => v.lang.toLowerCase().startsWith('ta'));
  const hasNeuralVoice = voices.some((v) => isNeural(v.name) && (v.lang.toLowerCase().startsWith('en') || v.lang.toLowerCase().startsWith('ta')));

  const stop = useCallback(() => {
    sessionIdRef.current += 1;
    if (!supported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
    setSpeaking(false);
  }, [supported]);

  const speak = useCallback(
    (text: string, lang: AppLanguage, tamilEquivalent?: string) => {
      if (!supported) return;
      try {
        sessionIdRef.current += 1;
        const mySession = sessionIdRef.current;
        window.speechSynthesis.cancel();

        const available = voices.length ? voices : window.speechSynthesis.getVoices();
        const taVoice = pickBestVoice(available, 'ta', selectedVoiceURI);
        const enVoice = pickBestVoice(available, 'en', selectedVoiceURI);

        const useTamilVoice =
          (lang === 'ta' && Boolean(taVoice)) ||
          (lang === 'tanglish' && Boolean(taVoice) && Boolean(tamilEquivalent));

        const chosenVoice = useTamilVoice ? taVoice : enVoice;
        const sourceText =
          lang === 'tanglish' && useTamilVoice && tamilEquivalent ? tamilEquivalent : text;
        const formatLang: AppLanguage = useTamilVoice ? 'ta' : lang;

        const formatted = formatForSpeech(sourceText, formatLang, Boolean(taVoice));
        const chunks = splitIntoNaturalChunks(formatted);
        if (chunks.length === 0) return;

        if (chosenVoice) {
          setVoiceName(
            chosenVoice.name.replace(/Microsoft |Google |Online \(Natural\) - /g, '').trim(),
          );
        }

        const speakChunk = (idx: number) => {
          if (mySession !== sessionIdRef.current) return;
          if (idx >= chunks.length) {
            setSpeaking(false);
            return;
          }
          const utter = new SpeechSynthesisUtterance(chunks[idx]);
          if (chosenVoice) {
            utter.voice = chosenVoice;
            utter.lang = chosenVoice.lang;
          } else {
            utter.lang = useTamilVoice ? 'ta-IN' : 'en-IN';
          }
          utter.pitch = pitch;
          utter.rate = useTamilVoice ? Math.min(rate, 0.94) : rate;
          utter.volume = 1;

          utter.onstart = () => setSpeaking(true);
          utter.onend = () => {
            if (mySession !== sessionIdRef.current) return;
            window.setTimeout(() => speakChunk(idx + 1), 150);
          };
          utter.onerror = () => {
            if (mySession !== sessionIdRef.current) return;
            setSpeaking(false);
          };
          window.speechSynthesis.speak(utter);
        };

        speakChunk(0);
      } catch {
        setSpeaking(false);
      }
    },
    [supported, voices, selectedVoiceURI, pitch, rate],
  );

  const toggleAutoSpeak = useCallback(() => {
    setAutoSpeak((prev) => {
      if (prev) stop();
      return !prev;
    });
  }, [stop]);

  const toggleMic = useCallback(() => {
    if (!recognitionCtor) return;
    if (listening && recRef.current) {
      recRef.current.stop();
      setListening(false);
      return;
    }

    try {
      const rec = new recognitionCtor();
      rec.lang = 'en-IN';
      rec.continuous = true;
      rec.interimResults = false;
      rec.onresult = (event) => {
        const last = event.results[event.results.length - 1];
        const spoken = last?.[0]?.transcript?.trim().toLowerCase() ?? '';
        if (!spoken) return;
        setLastCommand(spoken);
        if (/(next|adutha|forward|continue|go on)/.test(spoken)) {
          onCommandRef.current?.('next');
        } else if (/(back|prev|previous|pinnadi)/.test(spoken)) {
          onCommandRef.current?.('prev');
        } else if (/(repeat|again|marubadiyum|read)/.test(spoken)) {
          onCommandRef.current?.('repeat');
        } else if (/(timer|start timer|countdown)/.test(spoken)) {
          onCommandRef.current?.('timer');
        } else if (/(stop|quiet|silence|mute|pause)/.test(spoken)) {
          stop();
          onCommandRef.current?.('stop');
        }
      };
      rec.onerror = () => setListening(false);
      rec.onend = () => setListening(false);
      recRef.current = rec;
      rec.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  }, [recognitionCtor, listening, stop]);

  useEffect(() => {
    return () => {
      try {
        recRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, []);

  return {
    supported,
    micSupported,
    speaking,
    listening,
    autoSpeak,
    hasTamilVoice,
    hasNeuralVoice,
    voices,
    selectedVoiceURI,
    pitch,
    rate,
    voiceName,
    lastCommand,
    setSelectedVoiceURI,
    setPitch,
    setRate,
    toggleAutoSpeak,
    speak,
    stop,
    toggleMic,
  };
}
