
import { useState, useEffect, useCallback } from 'react';

export function useCountdown(initialTime: number) {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) {
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(previous => Math.max(0, previous - 1));
    }, 1000);

    return () => clearTimeout(timer);
  }, [isRunning, timeLeft]);

  const stop = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    setTimeLeft(initialTime);
    setIsRunning(true);
  }, [initialTime]);

  return {
    timeLeft,
    isRunning,
    isExpired: timeLeft === 0,
    stop,
    reset,
  };
}
