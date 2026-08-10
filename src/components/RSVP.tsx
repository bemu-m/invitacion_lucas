import { useState } from 'react';
import { PartyPopper } from 'lucide-react';

// Nota: el envío (EmailJS u otro servicio) se conecta cuando definamos
// cómo quieres manejar la confirmación. Por ahora el formulario guarda
// el estado localmente y muestra un mensaje de agradecimiento.
export default function RSVP() {
  const [nombre, setNombre] = useState('');
  const [asistencia, setAsistencia] = useState<'si' | 'no' | null>(null);
  const [enviado, setEnviado] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!nombre || !asistencia) return;
    // TODO: conectar servicio de envío (EmailJS u otro) cuando esté definido.
    setEnviado(true);
  }

  if (enviado) {
    return (
      <section className="px-6 py-12 text-center">
        <PartyPopper className="mx-auto h-10 w-10 text-clay" />
        <p className="font-display mt-3 text-xl font-700 text-jungle">¡Gracias, {nombre}!</p>
        <p className="mt-1 font-body text-sm text-jungle/70">Tu confirmación quedó registrada.</p>
      </section>
    );
  }

  return (
    <section className="px-6 py-12 text-center">
      <h2 className="font-display text-2xl font-700 text-jungle">Confirma tu asistencia</h2>

      <form onSubmit={handleSubmit} className="mx-auto mt-6 flex max-w-xs flex-col gap-4">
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

        <button type="submit" className="mt-2 rounded-full bg-clay px-6 py-3 font-body text-sm font-semibold text-cream transition-colors hover:opacity-90 disabled:opacity-40" disabled={!nombre || !asistencia}>
          Confirmar
        </button>
      </form>
    </section>
  );
}
