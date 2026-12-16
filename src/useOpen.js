import { useEffect, useState } from 'react';
import { SCHEDULE } from './data';

// Hora actual en Panamá, sin importar dónde esté quien visita la página.
function panamaNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Panama',
    hour: 'numeric',
    minute: 'numeric',
    weekday: 'short',
    hour12: false
  }).formatToParts(new Date());
  const get = t => parts.find(p => p.type === t)?.value;
  const days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const hour = Number(get('hour')) % 24;
  return { hour, minute: Number(get('minute')), day: days[get('weekday')] ?? new Date().getDay() };
}

const fmt = h => `${h > 12 ? h - 12 : h}${h >= 12 ? ' p.m.' : ' a.m.'}`;
const DAY_NAMES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

// Próxima apertura a partir de un día y minuto dados.
function nextOpen(day, mins) {
  for (let i = 0; i < 8; i++) {
    const d = (day + i) % 7;
    const s = SCHEDULE[d];
    if (!s) continue;
    if (i === 0 && mins >= s[0] * 60) continue;
    if (i === 0) return `hoy a las ${fmt(s[0])}`;
    if (i === 1) return `mañana a las ${fmt(s[0])}`;
    return `el ${DAY_NAMES[d]} a las ${fmt(s[0])}`;
  }
  return 'pronto';
}

export function useOpenStatus() {
  const [now, setNow] = useState(panamaNow);
  useEffect(() => {
    const t = setInterval(() => setNow(panamaNow()), 60000);
    return () => clearInterval(t);
  }, []);

  const mins = now.hour * 60 + now.minute;
  const today = SCHEDULE[now.day];
  const open = !!today && mins >= today[0] * 60 && mins < today[1] * 60;
  const label = open ? `Abierto ahora · hasta las ${fmt(today[1])}` : `Cerrado · abrimos ${nextOpen(now.day, mins)}`;
  return { open, label, day: now.day };
}
