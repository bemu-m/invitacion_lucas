import { eventInfo } from '../data/eventInfo';

export default function Portada() {
  return (
    <section className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      {/* Marco orgánico tipo hoja, en vez de un borde recto genérico */}
      <div className="pointer-events-none absolute inset-3 rounded-[3rem] border-4 border-sage-light" />

      <span className="font-display text-sm font-semibold uppercase tracking-[0.35em] text-clay">Baby Shower</span>

      <h1 className="font-display mt-3 text-7xl font-800 leading-none text-jungle drop-shadow-sm sm:text-8xl">{eventInfo.babyName}</h1>

      <p className="mt-6 max-w-xs font-body text-lg text-jungle/80 sm:max-w-sm">{eventInfo.message}</p>

      <span className="mt-8 font-body text-sm text-sage">Con cariño, {eventInfo.parents}</span>
    </section>
  );
}
