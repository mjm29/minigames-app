import { useCallback, useEffect, useRef, useState } from 'react';

// Runs a short "rolling" animation: calls onTick over and over (to flash random faces),
// then calls onDone once at the end (to show the real result).
export function useRollAnimation(durationMs = 700, tickMs = 70) {
  const [rolling, setRolling] = useState(false);
  const interval = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const stopTimers = useCallback(() => {
    if (interval.current) clearInterval(interval.current);
    if (timeout.current) clearTimeout(timeout.current);
    interval.current = null;
    timeout.current = null;
  }, []);

  // Stop the timers if the game is closed mid-roll
  useEffect(() => stopTimers, [stopTimers]);

  const roll = useCallback(
    (onTick: () => void, onDone: () => void) => {
      stopTimers();
      setRolling(true);
      onTick();
      interval.current = setInterval(onTick, tickMs);
      timeout.current = setTimeout(() => {
        stopTimers();
        setRolling(false);
        onDone();
      }, durationMs);
    },
    [durationMs, tickMs, stopTimers]
  );

  return { rolling, roll };
}
