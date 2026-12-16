// Contenido editable del sitio de Kendra Salón (Brisas del Golf, Panamá).
// Teléfonos, horario, promos, servicios y fotos viven aquí: se cambian sin tocar el diseño.

export const BRAND = {
  name: 'Kendra Salón',
  short: 'Kendra',
  motto: 'Consentirte es nuestra pasión',
  years: 15,
  instagram: 'https://www.instagram.com/kendrasalon/',
  instagramHandle: '@kendrasalon',
  facebook: 'https://www.facebook.com/KENDRA-SALON-157328187689373',
  whatsapp: '50766198343',
  whatsappLabel: '6619-8343',
  phone: '220-7072',
  tel: '+5072207072',
  maps: 'https://www.google.com/maps/place/Kendra+Salon/@9.0507429,-79.4596877,17z',
  embed: 'https://maps.google.com/maps?q=9.0507429,-79.4596877&z=16&output=embed',
  address: 'Centro Comercial Brisas 507, local 20',
  area: 'Brisas del Golf · San Miguelito',
  followers: 2268
};

// Horario de su Instagram. Día: 0 = domingo … 6 = sábado. null = cerrado.
// Lunes a sábado 10:00 a.m. – 7:00 p.m. · Domingo 11:00 a.m. – 5:00 p.m. · Martes cerrado.
export const SCHEDULE = {
  0: [11, 17],
  1: [10, 19],
  2: null,
  3: [10, 19],
  4: [10, 19],
  5: [10, 19],
  6: [10, 19]
};
export const HOURS = [
  ['Lunes', '10:00 a.m. – 7:00 p.m.'],
  ['Martes', 'Cerrado'],
  ['Miércoles a sábado', '10:00 a.m. – 7:00 p.m.'],
  ['Domingo', '11:00 a.m. – 5:00 p.m.']
];

// Fotos de muestra (Unsplash). Reemplazar por fotos reales del salón y de sus clientas.
const PHOTOS = {
  hero: 'photo-1600948836101-f9ffda59d250',
  balayage: 'photo-1522337360788-8b13dee7a37e',
  color: 'photo-1580618672591-eb180b1a973f',
  blower: 'photo-1562322140-8baeececf3df',
  wash: 'photo-1595476108010-b4d1f102b1b1',
  rollers: 'photo-1522337094846-8a818192de1f',
  nails: 'photo-1604654894610-df63bc536371',
  nailsSoft: 'photo-1610992015732-2449b76344bc',
  manicure: 'photo-1632345031435-8727f6897d53',
  makeup: 'photo-1487412947147-5cebf100ffc2',
  brushes: 'photo-1457972729786-0411a3b2b626',
  serum: 'photo-1617897903246-719242758050',
  tools: 'photo-1527799820374-dcf8d9d4a388',
  bride: 'photo-1492106087820-71f1a00d2b11',
  salon: 'photo-1560066984-138dadb4c035'
};

// URL de Unsplash al ancho justo (formato automático: AVIF/WebP según el navegador).
export const img = (key, w = 800, q = 66) =>
  `https://images.unsplash.com/${PHOTOS[key] || key}?auto=format&fit=crop&w=${w}&q=${q}`;
export const srcSet = (key, widths, q) => widths.map(w => `${img(key, w, q)} ${w}w`).join(', ');

export const IMAGES = Object.fromEntries(Object.keys(PHOTOS).map(k => [k, img(k, 760)]));

export const NAV_ITEMS = [
  {
    label: 'Servicios',
    description: 'Color, keratina, uñas, cejas y peinados.',
    links: [
      { label: 'Menú de servicios', href: '#servicios' },
      { label: 'Obsequio del mes', href: '#promos' },
      { label: 'Peinados para eventos', href: '#peinados' }
    ]
  },
  {
    label: 'Kendra',
    description: `${15} años consintiendo a Panamá.`,
    links: [
      { label: 'Nuestra historia', href: '#salon' },
      { label: 'Kendra en números', href: '#datos' },
      { label: 'Opiniones', href: '#opiniones' }
    ]
  },
  {
    label: 'Visítanos',
    description: 'Brisas del Golf · martes cerrado.',
    links: [
      { label: 'Cómo llegar', href: '#sucursales' },
      { label: 'Agendar por WhatsApp', href: '#reservar' },
      { label: 'Instagram', href: 'https://www.instagram.com/kendrasalon/' }
    ]
  }
];

export const MARQUEE = 'Balayage ♥ Mechas ♥ Keratina ♥ Botox capilar ♥ Acrílicas ♥ Cejas ♥ Extensiones ♥';

// Menú de servicios. "note" es el detalle que se ve al pasar el mouse.
export const SERVICES = [
  {
    id: 'color',
    name: 'Balayage & mechas',
    items: 'Balayage · Mechas · Rubios platinados · Tintes',
    note: 'Nuestra especialidad: rubios luminosos y balayage que se ven naturales.',
    photo: 'balayage'
  },
  {
    id: 'tratamientos',
    name: 'Keratina & botox capilar',
    items: 'Keratina · Botox capilar · Cirugía capilar · Hidratación',
    note: 'Tratamientos que reparan, alisan y le devuelven el brillo a tu cabello.',
    photo: 'serum'
  },
  {
    id: 'cabello',
    name: 'Corte & blower',
    items: 'Shampoo · Corte · Blower · Ondas',
    note: 'Sales peinada y con el cabello suelto, liso o con ondas, como lo quieras.',
    photo: 'blower'
  },
  {
    id: 'unas',
    name: 'Uñas',
    items: 'Acrílicas · Diseños · Manicure · Pedicure',
    note: 'Acrílico con diseños a tu gusto, manicure y pedicure para consentirte completa.',
    photo: 'nails'
  },
  {
    id: 'cejas',
    name: 'Cejas',
    items: 'Diseño · Depilación · Perfilado',
    note: 'Cejas definidas que enmarcan tu mirada.',
    photo: 'brushes'
  },
  {
    id: 'extensiones',
    name: 'Extensiones',
    items: 'Largo · Volumen · Color',
    note: 'Más largo y más volumen en una sola visita.',
    photo: 'color'
  },
  {
    id: 'peinados',
    name: 'Peinados & trenzas',
    items: 'Ocasiones especiales · Trenzas · Recogidos',
    note: 'Peinados para quinces, bodas, graduaciones y fiestas.',
    photo: 'bride'
  },
  {
    id: 'productos',
    name: 'Productos MilkShake',
    items: 'Shampoo · Acondicionador · Tratamientos',
    note: 'Lleva a casa los productos que usamos en el salón.',
    photo: 'tools'
  }
];

// Promos de su Instagram. Confirmar con el salón antes de publicar cada mes.
export const PROMOS = [
  {
    tag: 'Obsequio del mes',
    title: 'Shampoo + corte + blower',
    price: 'Botox capilar GRATIS',
    detail: 'Por tu servicio de shampoo, corte y blower, te regalamos un tratamiento de botox capilar.',
    highlight: true
  },
  {
    tag: 'Para tu evento',
    title: 'Peinado + maquillaje',
    price: 'Pregunta por el combo',
    detail: 'Ondas o recogido con maquillaje profesional y pestañas, listas para las fotos.'
  },
  {
    tag: 'Para la casa',
    title: 'Productos MilkShake',
    price: 'Venta en el salón',
    detail: 'Mantén tu color y tu keratina por más tiempo con productos profesionales.'
  }
];

export const PEINADOS = [
  { image: IMAGES.bride, label: 'Recogidos', link: '#reservar' },
  { image: IMAGES.rollers, label: 'Ondas', link: '#reservar' },
  { image: IMAGES.makeup, label: 'Maquillaje', link: '#reservar' },
  { image: IMAGES.manicure, label: 'Uñas', link: '#reservar' },
  { image: IMAGES.balayage, label: 'Trenzas', link: '#reservar' }
];

export const DATOS = [
  { value: 15, suffix: ' años', label: 'consintiendo a nuestras clientas en Brisas del Golf.' },
  { value: 2268, suffix: '', label: 'seguidoras en Instagram que nos ven trabajar cada semana.' },
  { value: 6, suffix: ' días', label: 'a la semana abiertos. Solo descansamos los martes.' }
];

export const WHY = [
  ['heart', 'Atención personalizada', 'Te escuchamos antes de empezar y te atendemos sin prisa, de principio a fin.'],
  ['sparkle', 'Expertas en rubios', 'Mechas, balayage y platinados que cuidan tu cabello mientras lo iluminan.'],
  ['gift', 'Siempre un detalle', 'Obsequios y promos cada mes, como el botox capilar de regalo.'],
  ['clock', 'Por orden de llegada', 'Llega cuando puedas o escríbenos por WhatsApp para agendar tu cita.']
];

// Opinión pública en Google Maps.
export const REVIEWS = [
  { text: 'Excelente, atención personalizada por su propietaria. Full recomendado.', author: 'María J.' }
];

export const SERVICE_OPTIONS = SERVICES.map(s => s.name);
