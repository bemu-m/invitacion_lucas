import { eventInfo } from '../data/eventInfo';
import PlantCorner from './PlantCorner';
import img4 from '../assets/img4.png';

export default function Ubicacion() {
  const mapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(eventInfo.mapsQuery)}&output=embed`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(eventInfo.mapsQuery)}`;

  return (
    <section className="relative overflow-hidden px-6 py-10 text-center">
      <PlantCorner corner="bottom-right" />
      <img src={img4} alt="" aria-hidden="true" className="pointer-events-none absolute left-2 top-4 z-0 h-32 w-32 sm:h-32 sm:w-32 rotate-6 object-contain" />

      <h2 className="relative z-10 font-display text-2xl font-700 text-jungle">¿Cómo llegar?</h2>

      <div className="relative z-10 mx-auto mt-5 max-w-md overflow-hidden rounded-3xl border-4 border-white shadow-sm">
        <iframe title="Ubicación del evento" src={mapsEmbedSrc} width="100%" height="240" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>

      <a href={mapsLink} target="_blank" rel="noreferrer" className="relative z-10 mt-4 inline-block rounded-full bg-jungle px-6 py-2 font-body text-sm font-semibold text-cream transition-colors hover:bg-sage">
        Abrir en Google Maps
      </a>
    </section>
  );
}
