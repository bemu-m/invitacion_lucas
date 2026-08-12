import Portada from './components/Portada';
import Countdown from './components/Countdown';
import FechaHoraLugar from './components/FechaHoraLugar';
import Ubicacion from './components/Ubicacion';
import RSVP from './components/RSVP';
import FootprintTrail from './components/FootprintTrail';
import ScrollReveal from './components/ScrollReveal';

export default function App() {
  return (
    <div className="bg-leaf-texture min-h-screen">
      <Portada />

      <FootprintTrail />
      <ScrollReveal>
        <Countdown />
      </ScrollReveal>

      <FootprintTrail />
      <ScrollReveal>
        <FechaHoraLugar />
      </ScrollReveal>

      <FootprintTrail />
      <ScrollReveal>
        <Ubicacion />
      </ScrollReveal>

      <FootprintTrail />
      <ScrollReveal>
        <RSVP />
      </ScrollReveal>
    </div>
  );
}
