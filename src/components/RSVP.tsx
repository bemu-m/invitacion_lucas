import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { PartyPopper } from 'lucide-react';
import PlantCorner from './PlantCorner';
import img5 from '../assets/img5.png';
import { EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY } from '../config/emailjs';

export default function RSVP() {
  const [nombre, setNombre] = useState('');
  const [asistencia, setAsistencia] = useState<'si' | 'no' | null>(null);
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!nombre || !asistencia) return;

    setEnviando(true);
    setError(false);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: nombre,
          asistencia: asistencia === 'si' ? 'Sí, ahí estaré' : 'No podré ir',
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      setEnviado(true);
    } catch (err) {
      console.error('Error al enviar RSVP:', err);
      setError(true);
    } finally {
      setEnviando(false);
    }
  }

  if (enviado) {
    return (
      <section className="relative overflow-hidden px-6 py-12 text-center">
        <PlantCorner corner="top-left" />
        <PartyPopper className="relative z-10 mx-auto h-10 w-10 text-clay" />
        <p className="font-display relative z-10 mt-3 text-xl font-700 text-jungle">¡Gracias, {nombre}!</p>
        <p className="relative z-10 mt-1 font-body text-sm text-jungle/70">Tu confirmación quedó registrada.</p>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden px-6 py-12 text-center">
      <PlantCorner corner="top-left" />
      <img src={img5} alt="" aria-hidden="true" className="pointer-events-none absolute -bottom-4 -right-2 z-0 h-16 w-16 -rotate-6 object-contain sm:h-20 sm:w-20" />

      <h2 className="relative z-10 font-display text-2xl font-700 text-jungle">Confirma tu asistencia</h2>

      <form onSubmit={handleSubmit} className="relative z-10 mx-auto mt-6 flex max-w-xs flex-col gap-4">
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Tu nombre"
          className="rounded-full border border-sage-light bg-white/80 px-5 py-3 text-center font-body text-jungle outline-none focus:border-sage"
          required
        />

        <div className="flex justify-center gap-3">
          <button type="button" onClick={() => setAsistencia('si')} className={`rounded-full px-5 py-2 font-body text-sm font-semibold transition-colors ${asistencia === 'si' ? 'bg-jungle text-cream' : 'bg-white/80 text-jungle'}`}>
            Sí, ahí estaré
          </button>
          <button type="button" onClick={() => setAsistencia('no')} className={`rounded-full px-5 py-2 font-body text-sm font-semibold transition-colors ${asistencia === 'no' ? 'bg-jungle text-cream' : 'bg-white/80 text-jungle'}`}>
            No podré ir
          </button>
        </div>

        <button type="submit" className="mt-2 rounded-full bg-clay px-6 py-3 font-body text-sm font-semibold text-cream transition-colors hover:opacity-90 disabled:opacity-40" disabled={!nombre || !asistencia || enviando}>
          {enviando ? 'Enviando...' : 'Confirmar'}
        </button>

        {error && <p className="text-sm text-red-500">Hubo un problema al enviar. Intenta de nuevo.</p>}
      </form>
    </section>
  );
}
