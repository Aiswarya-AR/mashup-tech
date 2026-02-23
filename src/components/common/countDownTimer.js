// @ts-nocheck
// ↑ Disables all TypeScript/type-checking warnings in this file.
//   This is a plain JavaScript project — no TS rules should apply here.

import { useState, useEffect } from 'react';

/**
 * useCountdown
 *
 * Counts down to a target date/time and ticks every second.
 *
 * @param {string | Date} targetDate - ISO date string or Date object.
 * @returns {{ hours: string, minutes: string, seconds: string, expired: boolean }}
 *
 * @example
 *   const { hours, minutes, seconds, expired } = useCountdown('2026-12-31T23:59:59');
 */

function getTimeLeft(targetDate) {
  const now    = new Date().getTime();   // milliseconds (number)
  const target = new Date(targetDate).getTime(); // milliseconds (number)
  const diff   = target - now;          // number - number, no TS error

  if (diff <= 0) {
    return { hours: '00', minutes: '00', seconds: '00', expired: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;

  return {
    hours:   String(h).padStart(2, '0'),
    minutes: String(m).padStart(2, '0'),
    seconds: String(s).padStart(2, '0'),
    expired: false,
  };
}

function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate));

  useEffect(() => {
    if (timeLeft.expired) return;

    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, timeLeft.expired]);

  return timeLeft;
}

export default useCountdown;
