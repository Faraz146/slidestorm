import { useState, useEffect, useCallback } from 'react';

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

// Target: February 1, 2026, 12:00 AM IST (UTC+5:30)
const TARGET_DATE = new Date('2026-02-01T00:00:00+05:30');

export function useCountdown(): CountdownTime {
  const calculateTimeRemaining = useCallback((): CountdownTime => {
    const now = new Date();
    const difference = TARGET_DATE.getTime() - now.getTime();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        expired: true,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      expired: false,
    };
  }, []);

  const [time, setTime] = useState<CountdownTime>(calculateTimeRemaining());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTimeRemaining());
    }, 1000);

    return () => clearInterval(timer);
  }, [calculateTimeRemaining]);

  return time;
}

export function isRegistrationOpen(): boolean {
  const now = new Date();
  return now < TARGET_DATE;
}

export { TARGET_DATE };
