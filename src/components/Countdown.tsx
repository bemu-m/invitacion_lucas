import { useEffect, useState } from 'react';
import { eventInfo } from '../data/eventInfo';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const diff = new Date(eventInfo.eventDate).getTime() - Date.now();
  const clamped = Math.max(diff, 0);
  return {
    days: Math.floor(clamped / (1000 * 60 * 60 * 24)),
    hours: Math.floor((clamped / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((clamped / (1000 * 60)) % 60),
    seconds: Math.floor((clamped / 1000) % 60),
  };
}

const UNITS: { key: keyof TimeLeft; label: string }[] = [
  { key: 'days', label: 'Días' },
  { key: 'hours', label: 'Horas' },
  { key: 'minutes', label: 'Min' },
  { key: 'seconds', label: 'Seg' },
];

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft());

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="px-6 py-10 text-center">
      <h2 className="font-display text-2xl font-700 text-jungle">Faltan solo...</h2>

      <div className="mt-6 flex justify-center gap-3 sm:gap-5">
        {UNITS.map((unit) => (
          <div key={unit.key} className="flex w-16 flex-col items-center rounded-2xl bg-white/70 py-3 shadow-sm sm:w-20">
            <span className="font-display text-3xl font-800 text-clay sm:text-4xl">{String(timeLeft[unit.key]).padStart(2, '0')}</span>
            <span className="mt-1 text-xs font-semibold uppercase tracking-wide text-sage">{unit.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
