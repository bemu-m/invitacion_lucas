import Portada from './components/Portada';
import Countdown from './components/Countdown';
import FechaHoraLugar from './components/FechaHoraLugar';
import Ubicacion from './components/Ubicacion';
import RSVP from './components/RSVP';
import FootprintTrail from './components/FootprintTrail';

export default function App() {
  return (
    <div className="bg-leaf-texture min-h-screen">
      <Portada />
      <FootprintTrail />
      <Countdown />
      <FootprintTrail />
      <FechaHoraLugar />
      <FootprintTrail />
      <Ubicacion />
      <FootprintTrail />
      <RSVP />
    </div>
  );
}
