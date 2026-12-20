import { useCallback, useEffect, useRef, useState } from 'react';
import type { AppLanguage } from '../i18n/ui';

export interface VoiceChefState {
  supported: boolean;
  micSupported: boolean;
  speaking: boolean;
  listening: boolean;
  autoSpeak: boolean;
  voiceName: string;
  lastCommand: string;
  toggleAutoSpeak: () => void;
  speak: (text: string, lang: AppLanguage) => void;
  stop: () => void;
  toggleMic: () => void;
}

// Ordered list of preferred warm, young female voice name fragments across Chrome/Edge/Safari/Android/iOS
const PREFERRED_FEMALE_EN = [
  'neerja',
  'aria',
  'jenny',
  'samantha',
  'ava',
  'emma',
  'sonia',
  'libby',
  'heera',
  'veena',
  'kavya',
  'priya',
  'google uk english female',
  'google us english',
  'karen',
  'moira',
  'tessa',
  'zira',
  'allison',
  'susan',
  'female',
];

const PREFERRED_FEMALE_TA = [
  'pallavi',
  'google தமிழ்',
  'tamil',
  'neerja',
  'veena',
  'priya',
  'female',
];

function scoreVoice(v: SpeechSynthesisVoice, lang: AppLanguage): number {
  const name = v.name.toLowerCase();
  const code = v.lang.toLowerCase();
  let score = 0;

  if (lang === 'ta') {
    if (code.startsWith('ta')) score += 100;
    else if (code.startsWith('en-in')) score += 25;
    PREFERRED_FEMALE_TA.forEach((hint, idx) => {
      if (name.includes(hint)) score += 60 - idx * 3;
    });
  } else {
    if (code.startsWith('en-in')) score += 50;
    else if (code.startsWith('en-us') || code.startsWith('en-gb')) score += 35;
    else if (code.startsWith('en')) score += 20;
    PREFERRED_FEMALE_EN.forEach((hint, idx) => {
      if (name.includes(hint)) score += 60 - idx * 2;
    });
  }

  // Strongly penalize clearly male voices
  if (/(david|mark|ravi|valluvar|george|james|daniel|guy|ryan|richard|male|arun)/i.test(name)) {
    score -= 80;
  }
  // Slight bonus for natural/neural voices
  if (/(natural|neural|online|enhanced|premium)/i.test(name)) {
    score += 18;
  }

  return score;
}

function pickBestYoungFemaleVoice(
  voices: SpeechSynthesisVoice[],
  lang: AppLanguage,
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  let best = voices[0];
  let bestScore = -999;
  for (const v of voices) {
    const s = scoreVoice(v, lang);
    if (s > bestScore) {
      bestScore = s;
      best = v;
    }
  }
  return best;
}

function cleanForSpeech(text: string): string {
  return text
    .replace(/[\u{1F300}-\u{1FAFF}]/gu, '')
    .replace(/[•|·]/g, ', ')
    .replace(/(\d+):(\d+)/g, '$1 minutes $2 seconds')
    .replace(/\s+/g, ' ')
    .trim();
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
  const [voiceName, setVoiceName] = useState('Young Female AI');
  const [lastCommand, setLastCommand] = useState('');

  const recRef = useRef<SpeechRecognitionInstance | null>(null);
  const onCommandRef = useRef(onCommand);
  onCommandRef.current = onCommand;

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
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    };
  }, [supported]);

  const stop = useCallback(() => {
    if (!supported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
    setSpeaking(false);
  }, [supported]);

  const speak = useCallback(
    (text: string, lang: AppLanguage) => {
      if (!supported) return;
      try {
        window.speechSynthesis.cancel();
        const cleaned = cleanForSpeech(text);
        if (!cleaned) return;

        const utter = new SpeechSynthesisUtterance(cleaned);
        const available = voices.length ? voices : window.speechSynthesis.getVoices();
        const chosen = pickBestYoungFemaleVoice(available, lang);

        if (chosen) {
          utter.voice = chosen;
          utter.lang = chosen.lang;
          setVoiceName(chosen.name.replace(/Microsoft |Google |Online \(Natural\) - /g, '').trim());
        } else {
          utter.lang = lang === 'ta' ? 'ta-IN' : 'en-IN';
          setVoiceName('Young Female AI');
        }

        // Gentle, warm, clear young girl cadence
        utter.pitch = lang === 'ta' ? 1.12 : 1.16;
        utter.rate = lang === 'ta' ? 0.94 : 0.97;
        utter.volume = 1;

        utter.onstart = () => setSpeaking(true);
        utter.onend = () => setSpeaking(false);
        utter.onerror = () => setSpeaking(false);

        window.speechSynthesis.speak(utter);
      } catch {
        setSpeaking(false);
      }
    },
    [supported, voices],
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
    voiceName,
    lastCommand,
    toggleAutoSpeak,
    speak,
    stop,
    toggleMic,
  };
}
