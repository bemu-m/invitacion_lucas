import { eventInfo } from '../data/eventInfo';
import PlantCorner from './PlantCorner';
import img1 from '../assets/img1.png';
import ScrollDownButton from './ScrollDownButton';

export default function Portada() {
  return (
    <section className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="pointer-events-none absolute inset-3 rounded-[3rem] border-4 border-sage-light" />

      <PlantCorner corner="top-left" />
      <PlantCorner corner="top-right" />
      <PlantCorner corner="bottom-left" />
      <PlantCorner corner="bottom-right" />

      <img src={img1} alt={eventInfo.babyName} className="relative z-10 h-50 w-50 object-contain drop-shadow-md sm:h-62 sm:w-62" />

      <span className="relative z-10 mt-4 font-display text-sm font-semibold uppercase tracking-[0.35em] text-clay">Baby Shower</span>

      <h1 className="font-display relative z-10 mt-3 text-7xl font-800 leading-none text-jungle drop-shadow-sm sm:text-8xl">{eventInfo.babyName}</h1>

      <p className="relative z-10 mt-6 max-w-xs font-body text-lg text-jungle/80 sm:max-w-sm">{eventInfo.message}</p>

      <span className="relative z-10 mt-8 font-body text-sm text-sage">Con cariño, {eventInfo.parents}</span>

      <ScrollDownButton targetId="countdown" />
    </section>
  );
} 
