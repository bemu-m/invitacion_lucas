import { Clock, MapPin } from 'lucide-react';
import { eventInfo } from '../data/eventInfo';
import PlantCorner from './PlantCorner';
import img3 from '../assets/img3.png';

export default function FechaHoraLugar() {
  return (
    <section className="relative overflow-hidden px-6 py-10">
      <PlantCorner corner="top-right" />
      <img src={img3} alt="" aria-hidden="true" className="pointer-events-none absolute bottom-4 left-2 z-0 h-32 w-32 sm:h-32 sm:w-32 -rotate-6 object-contain" />

      <div className="relative z-10 mx-auto grid max-w-md grid-cols-1 divide-y divide-sage-light rounded-3xl bg-white/70 shadow-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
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
