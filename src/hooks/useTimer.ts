import { useCallback, useEffect, useRef, useState } from 'react';

export interface ActiveTimer {
  id: string;
  label: string;
  totalSeconds: number;
  remainingSeconds: number;
  running: boolean;
  finished: boolean;
}

function playGentleChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + idx * 0.16 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.16);
      osc.stop(ctx.currentTime + idx * 0.16 + 0.5);
    });
  } catch {
    // Audio optional
  }
  if ('vibrate' in navigator) {
    try {
      navigator.vibrate([180, 90, 180, 90, 260]);
    } catch {
      // Vibration optional
    }
  }
}

export function useTimer() {
  const [timer, setTimer] = useState<ActiveTimer | null>(null);
  const alertedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!timer || !timer.running || timer.finished) return;
    const interval = window.setInterval(() => {
      setTimer((prev) => {
        if (!prev || !prev.running) return prev;
        if (prev.remainingSeconds <= 1) {
          if (alertedRef.current !== prev.id) {
            alertedRef.current = prev.id;
            playGentleChime();
          }
          return { ...prev, remainingSeconds: 0, running: false, finished: true };
        }
        return { ...prev, remainingSeconds: prev.remainingSeconds - 1 };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timer?.running, timer?.id, timer?.finished]);

  const startTimer = useCallback((id: string, label: string, seconds: number) => {
    alertedRef.current = null;
    setTimer({
      id,
      label,
      totalSeconds: seconds,
      remainingSeconds: seconds,
      running: true,
      finished: false,
    });
  }, []);

  const togglePause = useCallback(() => {
    setTimer((prev) => (prev && !prev.finished ? { ...prev, running: !prev.running } : prev));
  }, []);

  const resetTimer = useCallback(() => {
    alertedRef.current = null;
    setTimer((prev) =>
      prev ? { ...prev, remainingSeconds: prev.totalSeconds, running: false, finished: false } : null,
    );
  }, []);

  const dismissTimer = useCallback(() => {
    alertedRef.current = null;
    setTimer(null);
  }, []);

  return { timer, startTimer, togglePause, resetTimer, dismissTimer };
}
