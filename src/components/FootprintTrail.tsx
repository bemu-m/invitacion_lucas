import { Footprints } from 'lucide-react';

// Elemento firma de la invitación: un rastro de huellas que "camina" entre secciones,
// alternando de lado como pisadas reales, en vez de un divisor decorativo genérico.
export default function FootprintTrail() {
  return (
    <div className="flex flex-col items-center gap-2 py-6" aria-hidden="true">
      <Footprints className="h-6 w-6 text-sage rotate-[8deg]" style={{ marginLeft: '-18px' }} />
      <Footprints className="h-6 w-6 text-sage -scale-x-100 rotate-[-8deg]" style={{ marginLeft: '18px' }} />
      <Footprints className="h-6 w-6 text-sage rotate-[8deg]" style={{ marginLeft: '-18px' }} />
    </div>
  );
}
