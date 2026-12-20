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
  voiceName: string;
  lastCommand: string;
  toggleAutoSpeak: () => void;
  speak: (text: string, lang: AppLanguage, tamilEquivalent?: string) => void;
  stop: () => void;
  toggleMic: () => void;
}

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
  'karen',
  'moira',
  'tessa',
  'zira',
  'susan',
  'female',
];

const PREFERRED_FEMALE_TA = [
  'pallavi',
  'google தமிழ்',
  'tamil',
  'female',
];

function isClearlyMale(name: string): boolean {
  return /(david|mark|ravi|valluvar|george|james|daniel|guy|ryan|richard|\bmale\b|arun|prabhat|madhur|stefan)/i.test(
    name,
  );
}

function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  target: 'ta' | 'en',
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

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
              (/(natural|neural|online)/i.test(a.name) ? 20 : 0);
            const sb =
              (isClearlyMale(b.name) ? -100 : 0) +
              (PREFERRED_FEMALE_TA.some((h) => b.name.toLowerCase().includes(h)) ? 50 : 0) +
              (/(natural|neural|online)/i.test(b.name) ? 20 : 0);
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
    if (/(natural|neural|online|enhanced|premium)/i.test(name)) score += 25;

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
  const [voiceName, setVoiceName] = useState('Natural Female Voice');
  const [lastCommand, setLastCommand] = useState('');

  const recRef = useRef<SpeechRecognitionInstance | null>(null);
  const sessionIdRef = useRef(0);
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
      sessionIdRef.current += 1;
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    };
  }, [supported]);

  const hasTamilVoice = voices.some((v) => v.lang.toLowerCase().startsWith('ta'));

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

  /**
   * Speaks cleanly with native pronunciation:
   * - EN → best en-IN/en-US/en-GB female voice (natural pitch 1.02, rate 0.95)
   * - TA → native ta-IN female voice (pitch 1.00, rate 0.92)
   * - Tanglish → uses native ta-IN voice with `tamilEquivalent` for PERFECT Tamil word pronunciation,
   *              or falls back to phonetic respelling on English voice if no ta-IN voice exists.
   */
  const speak = useCallback(
    (text: string, lang: AppLanguage, tamilEquivalent?: string) => {
      if (!supported) return;
      try {
        sessionIdRef.current += 1;
        const mySession = sessionIdRef.current;
        window.speechSynthesis.cancel();

        const available = voices.length ? voices : window.speechSynthesis.getVoices();
        const taVoice = pickBestVoice(available, 'ta');
        const enVoice = pickBestVoice(available, 'en');

        // For Tanglish, if a native Tamil voice exists AND we have the Tamil text, use it for authentic pronunciation!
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
            chosenVoice.name
              .replace(/Microsoft |Google |Online \(Natural\) - /g, '')
              .trim(),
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
          // Natural, warm, non-squeaky young female voice tuning
          utter.pitch = useTamilVoice ? 1.02 : 1.04;
          utter.rate = useTamilVoice ? 0.91 : 0.95;
          utter.volume = 1;

          utter.onstart = () => setSpeaking(true);
          utter.onend = () => {
            if (mySession !== sessionIdRef.current) return;
            window.setTimeout(() => speakChunk(idx + 1), 160);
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
    hasTamilVoice,
    voiceName,
    lastCommand,
    toggleAutoSpeak,
    speak,
    stop,
    toggleMic,
  };
}
