import { useEffect, useMemo, useRef, useState } from 'react';
import AnimatedContent from '../components/rb/AnimatedContent';
import StarBorder from '../components/rb/StarBorder';
import Icon, { Crown, Logo } from '../Icons';
import { BRAND, HOURS, SERVICE_OPTIONS } from '../data';
import { useOpenStatus } from '../useOpen';
import { DarkSparkle, Glows, Watermark } from '../components/Deco';

const waLink = text => `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`;

export function Branches() {
  const status = useOpenStatus();
  return (
    <section className="branches deco" id="sucursales">
      <Glows variant="b" />
      <div className="wrap branches__grid">
        <AnimatedContent distance={30} blur={6} className="branches__info">
          <span className="kicker">
            <Crown size={14} />
            Visítanos
          </span>
          <h2 className="head__title">
            Te esperamos <em>en Brisas del Golf.</em>
          </h2>

          <div className="branch-card">
            <p className="branch-card__area">{BRAND.area}</p>
            <p className="branch-card__addr">
              <Icon name="pin" size={18} strokeWidth={1.5} />
              {BRAND.address}
            </p>
            <p className={`branch-card__status${status.open ? ' is-open' : ''}`}>
              <span className="status-pill__dot" />
              {status.label}
            </p>
            <div className="branch-card__actions">
              <a href={waLink('¡Hola, Kendra Salón! Quisiera agendar una cita.')} target="_blank" rel="noreferrer" className="btn btn--gold">
                <Icon name="whatsapp" size={18} strokeWidth={1.6} />
                {BRAND.whatsappLabel}
              </a>
              <a href={`tel:${BRAND.tel}`} className="btn btn--line">
                <Icon name="phone" size={18} strokeWidth={1.6} />
                {BRAND.phone}
              </a>
              <a href={BRAND.maps} target="_blank" rel="noreferrer" className="btn btn--line">
                Cómo llegar
                <Icon name="arrowUp" size={16} strokeWidth={1.8} />
              </a>
            </div>
          </div>

          <ul className="hours">
            {HOURS.map(([d, h]) => (
              <li key={d} className={h === 'Cerrado' ? 'is-closed' : ''}>
                <span>{d}</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <p className="hours__note">
            <Icon name="clock" size={16} strokeWidth={1.6} />
            Atención por orden de llegada. Si prefieres hora fija, agéndala por WhatsApp.
          </p>
        </AnimatedContent>

        <AnimatedContent distance={40} delay={0.1} blur={6} className="branches__map">
          <iframe title="Mapa de Kendra Salón en Brisas del Golf" src={BRAND.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </AnimatedContent>
      </div>
    </section>
  );
}

const TIMES = ['10:00 a.m.', '11:00 a.m.', '12:00 p.m.', '1:00 p.m.', '2:00 p.m.', '3:00 p.m.', '4:00 p.m.', '5:00 p.m.', '6:00 p.m.'];

export function Booking({ service, onService }) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [copied, setCopied] = useState(false);

  const options = useMemo(
    () => (service && !SERVICE_OPTIONS.includes(service) ? [service, ...SERVICE_OPTIONS] : SERVICE_OPTIONS),
    [service]
  );

  const picked = date ? new Date(`${date}T12:00:00`) : null;
  const isTuesday = picked?.getDay() === 2;
  const niceDate = picked ? picked.toLocaleDateString('es-PA', { weekday: 'long', day: 'numeric', month: 'long' }) : '';

  const message = [
    '¡Hola, Kendra Salón!',
    name ? `Soy ${name}.` : '',
    `Quisiera una cita para ${service || 'un servicio'}`,
    niceDate ? `el ${niceDate}` : '',
    time ? `a las ${time}.` : '.',
    '¿Tienen espacio?'
  ]
    .filter(Boolean)
    .join(' ')
    .replace(' .', '.');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="booking deco" id="reservar">
      <DarkSparkle density={40} />
      <div className="booking__glow" aria-hidden="true" />
      <Watermark speed={0.2} className="watermark--dark watermark--booking">
        Agenda
      </Watermark>
      <div className="wrap booking__grid">
        <AnimatedContent distance={30} blur={6} className="booking__text">
          <span className="kicker">
            <Crown size={14} />
            Agendar
          </span>
          <h2 className="head__title">
            Tu cita, <em>en un mensaje.</em>
          </h2>
          <p className="head__lead">
            Elige servicio, día y hora. Te armamos el mensaje y lo envías a nuestro WhatsApp {BRAND.whatsappLabel} con un toque.
          </p>
          <div className="booking__preview" aria-live="polite">
            <span className="booking__preview-label">Tu mensaje</span>
            <p>{message}</p>
            <button type="button" onClick={copy} className="booking__copy">
              {copied ? '¡Copiado!' : 'Copiar mensaje'}
            </button>
          </div>
        </AnimatedContent>

        <AnimatedContent distance={40} delay={0.1} blur={6}>
          <form className="booking__form" onSubmit={e => e.preventDefault()}>
            <label>
              <span>Tu nombre</span>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Ej. Kathia" autoComplete="given-name" />
            </label>
            <label>
              <span>Servicio</span>
              <select value={service} onChange={e => onService(e.target.value)}>
                <option value="">Elige un servicio</option>
                {options.map(o => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
            <div className="booking__row">
              <label>
                <span>Día</span>
                <input type="date" value={date} onChange={e => setDate(e.target.value)} />
              </label>
              <label>
                <span>Hora</span>
                <select value={time} onChange={e => setTime(e.target.value)}>
                  <option value="">Hora</option>
                  {TIMES.map(t => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {isTuesday && <p className="booking__warn">Los martes el salón está cerrado. Elige otro día, por favor.</p>}

            <div className="booking__actions">
              <StarBorder
                as="a"
                href={waLink(message)}
                target="_blank"
                rel="noreferrer"
                theme="dark"
                color="#f2c6bb"
                radius={999}
                backgroundColor="#d49a8e"
                textColor="#1f0e16"
                className="btn-star"
              >
                <Icon name="whatsapp" size={18} strokeWidth={1.6} />
                Enviar por WhatsApp
              </StarBorder>
              <a href={`tel:${BRAND.tel}`} className="btn btn--line">
                <Icon name="phone" size={18} strokeWidth={1.6} />
                Llamar al {BRAND.phone}
              </a>
            </div>
            <p className="booking__hint">El domingo atendemos de 11:00 a.m. a 5:00 p.m.</p>
          </form>
        </AnimatedContent>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer deco">
      <DarkSparkle density={30} />
      <div className="wrap">
        <div className="footer__big" aria-hidden="true">
          <em>Kendra</em>
        </div>
        <div className="footer__grid">
          <div>
            <Logo />
            <p className="footer__tag">{BRAND.motto}. Salón de belleza en Brisas del Golf desde hace 15 años.</p>
          </div>
          <div>
            <h3>Contacto</h3>
            <p>
              WhatsApp · <a href={waLink('¡Hola, Kendra Salón!')}>{BRAND.whatsappLabel}</a>
            </p>
            <p>
              Teléfono · <a href={`tel:${BRAND.tel}`}>{BRAND.phone}</a>
            </p>
            <p>{BRAND.address}</p>
          </div>
          <div>
            <h3>Horario</h3>
            <p>Lun, mié a sáb · 10 a.m. – 7 p.m.</p>
            <p>Domingo · 11 a.m. – 5 p.m.</p>
            <p>Martes cerrado</p>
          </div>
          <div>
            <h3>Síguenos</h3>
            <p>
              <a href={BRAND.instagram} target="_blank" rel="noreferrer">
                Instagram {BRAND.instagramHandle}
              </a>
            </p>
            <p>
              <a href={BRAND.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
            </p>
            <p>
              <a href={BRAND.maps} target="_blank" rel="noreferrer">
                Google Maps
              </a>
            </p>
          </div>
        </div>
        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {BRAND.name}
          </span>
          <span>
            Sitio web por <a href="mailto:pastor.digitalpty@gmail.com">Pastor Digital</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

// Barra lateral de redes: fija a la izquierda, con un corazón que baja según el scroll.
export function SocialRail() {
  const fillRef = useRef(null);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        fillRef.current?.style.setProperty('--p', p.toFixed(4));
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);

  const links = [
    { name: 'instagram', label: 'Instagram', href: BRAND.instagram, ext: true },
    { name: 'facebook', label: 'Facebook', href: BRAND.facebook, ext: true },
    { name: 'whatsapp', label: `WhatsApp ${BRAND.whatsappLabel}`, href: waLink('¡Hola, Kendra Salón!'), ext: true },
    { name: 'map', label: 'Cómo llegar', href: BRAND.maps, ext: true }
  ];
  return (
    <nav className="social-rail social-rail--left" aria-label="Redes y contacto de Kendra Salón">
      <span className="social-rail__handle">{BRAND.instagramHandle}</span>
      <span className="social-rail__track" ref={fillRef} aria-hidden="true">
        <span className="social-rail__fill" />
        <span className="social-rail__crown">
          <Crown size={13} />
        </span>
      </span>
      {links.map(l => (
        <a
          key={l.name}
          href={l.href}
          target={l.ext ? '_blank' : undefined}
          rel={l.ext ? 'noreferrer' : undefined}
          aria-label={l.label}
          data-label={l.label}
        >
          <Icon name={l.name} size={19} strokeWidth={1.6} />
        </a>
      ))}
    </nav>
  );
}
