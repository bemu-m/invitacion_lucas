import { eventInfo } from '../data/eventInfo';

export default function Ubicacion() {
  const mapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(eventInfo.mapsQuery)}&output=embed`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(eventInfo.mapsQuery)}`;

  return (
    <section className="px-6 py-10 text-center">
      <h2 className="font-display text-2xl font-700 text-jungle">¿Cómo llegar?</h2>

      <div className="mx-auto mt-5 max-w-md overflow-hidden rounded-3xl border-4 border-white shadow-sm">
        <iframe title="Ubicación del evento" src={mapsEmbedSrc} width="100%" height="240" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>

      <a href={mapsLink} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-full bg-jungle px-6 py-2 font-body text-sm font-semibold text-cream transition-colors hover:bg-sage">
        Abrir en Google Maps
      </a>
    </section>
  );
}
