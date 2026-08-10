// Datos del evento — edita estos valores con la información real cuando la tengas.
export interface EventInfo {
  babyName: string;
  parents: string;
  message: string;
  eventDate: string; // formato ISO usado por el countdown, ej: '2026-09-20T16:00:00'
  dayLabel: string; // ej: 'Domingo'
  dayNumber: string; // ej: '20'
  monthLabel: string; // ej: 'Septiembre'
  time: string; // ej: '4:00 PM'
  venueName: string;
  venueAddress: string;
  mapsQuery: string; // texto para el link de Google Maps
}

export const eventInfo: EventInfo = {
  babyName: 'Lucas',
  parents: 'Papá & Mamá',
  message: 'Muy pronto un pequeño explorador llegará a la manada. ¡Acompáñanos a celebrarlo!',
  eventDate: '2026-09-06T14:30:00',
  dayLabel: 'Domingo',
  dayNumber: '06',
  monthLabel: 'Septiembre',
  time: '2:30 PM',
  venueName: ' ',
  venueAddress: ' ',
  mapsQuery: '16.766523,-93.175941',
};
