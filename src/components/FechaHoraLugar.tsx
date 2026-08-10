import { Clock, MapPin } from 'lucide-react';
import { eventInfo } from '../data/eventInfo';

export default function FechaHoraLugar() {
  return (
    <section className="px-6 py-10">
      <div className="mx-auto grid max-w-md grid-cols-1 divide-y divide-sage-light rounded-3xl bg-white/70 shadow-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="flex flex-col items-center gap-1 px-4 py-6 text-center">
          <span className="font-body text-sm text-sage">{eventInfo.dayLabel}</span>
          <span className="font-display text-4xl font-800 text-jungle">{eventInfo.dayNumber}</span>
          <span className="font-body text-sm text-sage">{eventInfo.monthLabel}</span>
        </div>

        <div className="flex flex-col items-center gap-1 px-4 py-6 text-center">
          <Clock className="h-5 w-5 text-clay" />
          <span className="font-display text-2xl font-700 text-jungle">{eventInfo.time}</span>
        </div>

        <div className="flex flex-col items-center gap-1 px-4 py-6 text-center">
          <MapPin className="h-5 w-5 text-clay" />
          <span className="font-body text-base font-semibold text-jungle">{eventInfo.venueName}</span>
          <span className="font-body text-xs text-jungle/70">{eventInfo.venueAddress}</span>
        </div>
      </div>
    </section>
  );
}
