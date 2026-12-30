import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../site.config';

export interface GymOpenStatus {
  isOpen: boolean;
  label: 'Open now' | 'Closed';
  istTimeDisplay: string;
}

export function getGymOpenStatus(now: Date = new Date()): GymOpenStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: SITE_CONFIG.contact.timezone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const totalMinutes = hour * 60 + minute;

  const isSunday = weekday === 'Sun';
  // Mon-Sat: 5:30 AM (330) to 10:30 PM (1350)
  // Sun: 6:00 AM (360) to 12:00 PM (720)
  const isOpen = isSunday
    ? totalMinutes >= 360 && totalMinutes < 720
    : totalMinutes >= 330 && totalMinutes < 1350;

  const timeFormatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: SITE_CONFIG.contact.timezone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  return {
    isOpen,
    label: isOpen ? 'Open now' : 'Closed',
    istTimeDisplay: `${timeFormatter.format(now)} IST`,
  };
}

export function useGymOpenStatus(): GymOpenStatus {
  const [status, setStatus] = useState<GymOpenStatus>(() => getGymOpenStatus());

  useEffect(() => {
    const id = window.setInterval(() => {
      setStatus(getGymOpenStatus());
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return status;
}
