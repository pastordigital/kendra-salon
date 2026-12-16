import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import CurvedLoop from '../components/rb/CurvedLoop';
import SpotlightCard from '../components/rb/SpotlightCard';
import AccordionGallery from '../components/rb/AccordionGallery';
import AnimatedContent from '../components/rb/AnimatedContent';
import Counter from '../components/rb/Counter';
import Icon, { Crown } from '../Icons';
import { BRAND, DATOS, img, MARQUEE, srcSet, PEINADOS, PROMOS, REVIEWS, SERVICES, WHY } from '../data';
import { DarkSparkle, Glows, Rings, Watermark } from '../components/Deco';

function useInView(threshold = 0.35) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen, threshold]);
  return [ref, seen];
}

function SectionHead({ kicker, title, script, children, align = 'left' }) {
  return (
    <AnimatedContent distance={30} blur={6} className={`head head--${align}`}>
      <span className="kicker">
        <Crown size={14} />
        {kicker}
      </span>
      <h2 className="head__title">
        {title} {script && <em>{script}</em>}
      </h2>
      {children && <p className="head__lead">{children}</p>}
    </AnimatedContent>
  );
}

export function Marquee() {
  return (
    <section className="marquee" aria-label="Servicios destacados">
      <CurvedLoop
        marqueeText={MARQUEE}
        speed={0.8}
        curveAmount={90}
        fontSize={70}
        fontWeight={400}
        color="#1f0e16"
        edgeFade={0.12}
        interactive
        className="marquee__text"
      />
    </section>
  );
}

export function Promos({ onPick }) {
  return (
    <section className="promos deco" id="promos">
      <Glows variant="a" />
      <Watermark speed={0.2} className="watermark--promos">
        Regalo
      </Watermark>
      <div className="wrap">
        <SectionHead kicker="Obsequio del mes" title="Siempre hay un detalle" script="para ti.">
          Lo que anunciamos en Instagram, aquí primero. Toca “La quiero” y te la dejamos lista en el mensaje de WhatsApp.
        </SectionHead>

        <div className="promos__grid">
          {PROMOS.map((p, i) => (
            <AnimatedContent key={p.title} distance={40} delay={i * 0.12} blur={6}>
              <article className={`ticket${p.highlight ? ' ticket--today' : ''}`}>
                <div className="ticket__top">
                  <span className="ticket__tag">{p.tag}</span>
                  {p.highlight && (
                    <span className="ticket__today">
                      <Icon name="gift" size={14} strokeWidth={1.8} /> Este mes
                    </span>
                  )}
                </div>
                <h3 className="ticket__title">{p.title}</h3>
                <p className="ticket__detail">{p.detail}</p>
                <div className="ticket__cut" aria-hidden="true" />
                <div className="ticket__bottom">
                  <span className="ticket__price ticket__price--text">{p.price}</span>
                  <button type="button" className="ticket__btn" onClick={() => onPick(p.title)}>
                    La quiero
                    <Icon name="arrow" size={16} strokeWidth={1.8} />
                  </button>
                </div>
              </article>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services({ onPick }) {
  const listRef = useRef(null);
  const floatRef = useRef(null);
  const [hover, setHover] = useState(null);

  useEffect(() => {
    const list = listRef.current;
    const float = floatRef.current;
    if (!list || !float || !window.matchMedia('(hover: hover) and (min-width: 900px)').matches) return undefined;
    const xTo = gsap.quickTo(float, 'x', { duration: 0.6, ease: 'power3.out' });
    const yTo = gsap.quickTo(float, 'y', { duration: 0.6, ease: 'power3.out' });
    const move = e => {
      const r = list.getBoundingClientRect();
      xTo(e.clientX - r.left);
      yTo(e.clientY - r.top);
    };
    list.addEventListener('pointermove', move);
    return () => list.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => {
    if (!floatRef.current) return;
    gsap.to(floatRef.current, {
      autoAlpha: hover === null ? 0 : 1,
      scale: hover === null ? 0.85 : 1,
      rotate: hover === null ? -6 : 0,
      duration: 0.45,
      ease: 'power3.out'
    });
  }, [hover]);

  return (
    <section className="services deco" id="servicios">
      <Glows variant="b" />
      <Watermark speed={0.3} className="watermark--crown">
        <Crown size={520} />
      </Watermark>
      <div className="wrap">
        <SectionHead kicker="Menú de servicios" title="Tu cabello y tus uñas," script="en buenas manos.">
          Expertas en mechas, balayage, cirugía capilar y keratina. Pasa el mouse por cada servicio y toca “Agendar” para pedir tu cita.
        </SectionHead>

        <div className="menu" ref={listRef} onPointerLeave={() => setHover(null)}>
          <div className="menu__float" ref={floatRef} aria-hidden="true">
            {SERVICES.map((s, i) => (
              <img
                key={s.id}
                src={img(s.photo, 520)}
                width="260"
                height="330"
                alt=""
                loading="lazy"
                decoding="async"
                className={hover === i ? 'is-on' : ''}
              />
            ))}
          </div>

          {SERVICES.map((s, i) => (
            <AnimatedContent key={s.id} distance={24} delay={i * 0.05} blur={4}>
              <div className={`menu__row${hover === i ? ' is-hover' : ''}`} onPointerEnter={() => setHover(i)}>
                <span className="menu__num">{String(i + 1).padStart(2, '0')}</span>
                <img className="menu__thumb" src={img(s.photo, 160)} width="64" height="64" alt="" loading="lazy" decoding="async" />
                <div className="menu__main">
                  <h3>{s.name}</h3>
                  <p className="menu__items">{s.items}</p>
                  <p className="menu__note">{s.note}</p>
                </div>
                <button type="button" className="menu__btn" onClick={() => onPick(s.name)}>
                  Agendar
                  <Icon name="arrowUp" size={16} strokeWidth={1.8} />
                </button>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Peinados() {
  return (
    <section className="peinados deco" id="peinados">
      <Glows variant="c" />
      <Rings className="rings--peinados" />
      <div className="wrap peinados__grid">
        <div className="peinados__text">
          <SectionHead kicker="Ocasiones especiales" title="Peinados para" script="tu gran día.">
            Ondas, trenzas y recogidos con maquillaje y uñas a juego, para que llegues lista y sin estrés. Visítanos y lo
            planeamos contigo.
          </SectionHead>
          <AnimatedContent distance={24} delay={0.15} blur={4}>
            <ul className="chips">
              {['Quinceañeras', 'Bodas', 'Graduaciones', 'Fiestas', 'Día del Estilista'].map(c => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <a href="#reservar" className="btn btn--dark">
              Separa tu peinado
              <Icon name="arrow" size={18} strokeWidth={1.8} />
            </a>
          </AnimatedContent>
        </div>
        <AnimatedContent distance={40} delay={0.1} blur={6} className="peinados__gallery">
          <AccordionGallery
            items={PEINADOS}
            defaultIndex={0}
            accentColor="#f2c6bb"
            overlayColor="#1f0e16"
            height={500}
            gap={10}
            radius={20}
            expandRatio={0.5}
            grayscale={false}
            tilt={4}
          />
        </AnimatedContent>
      </div>
    </section>
  );
}

export function Salon() {
  return (
    <section className="salon deco" id="salon">
      <DarkSparkle density={45} />
      <div className="salon__glow" aria-hidden="true" />
      <Watermark speed={0.25} className="watermark--dark">
        Kendra
      </Watermark>
      <div className="wrap">
        <div className="salon__top">
          <SectionHead kicker="Nuestra historia" title="15 años consintiéndote" script="en Brisas del Golf." />
          <AnimatedContent distance={30} delay={0.1} blur={6} className="salon__photo">
            <img
              src={img('wash', 900)}
              srcSet={srcSet('wash', [600, 900, 1200])}
              sizes="(max-width: 1080px) 92vw, 590px"
              width="590"
              height="369"
              alt="Estilista lavando el cabello de una clienta"
              loading="lazy"
              decoding="async"
            />
            <span className="salon__stamp">
              <Crown size={22} />
              Aniversario #15
            </span>
          </AnimatedContent>
        </div>
        <div className="salon__grid">
          {WHY.map(([icon, title, text], i) => (
            <AnimatedContent key={title} distance={30} delay={i * 0.08} blur={4}>
              <SpotlightCard
                theme="dark"
                spotlightColor="rgba(242, 198, 187, 0.22)"
                intensity={0.9}
                spotlightSize={260}
                borderGlow={0.7}
                className="why-card"
              >
                <span className="why-card__icon">
                  <Icon name={icon} size={24} strokeWidth={1.4} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Datos() {
  const [ref, seen] = useInView(0.4);
  return (
    <section className="datos deco" id="datos" ref={ref}>
      <Glows variant="a" />
      <Rings className="rings--datos" />
      <div className="wrap">
        <SectionHead kicker="Kendra en números" title="Una historia" script="que sigue creciendo." align="center" />
        <div className="datos__grid">
          {DATOS.map((d, i) => (
            <AnimatedContent key={d.label} distance={30} delay={i * 0.1} blur={4} className="dato">
              <div className="dato__num">
                <Counter
                  value={seen ? d.value : 0}
                  fontSize={64}
                  fontWeight={400}
                  locale="es-PA"
                  duration={1.8}
                  bounce={0.1}
                  textColor="#1f0e16"
                  suffix={d.suffix}
                  intro={false}
                />
              </div>
              <p>{d.label}</p>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Opiniones() {
  return (
    <section className="opiniones deco" id="opiniones">
      <div className="wrap opiniones__inner">
        <AnimatedContent distance={30} blur={6} className="opiniones__score">
          <span className="opiniones__big opiniones__big--heart">
            <Crown size={88} />
          </span>
          <span className="opiniones__count">Lo que dicen nuestras clientas</span>
        </AnimatedContent>
        <AnimatedContent distance={30} delay={0.1} blur={6} className="opiniones__quote">
          {REVIEWS.map(r => (
            <blockquote key={r.author}>
              <p>“{r.text}”</p>
              <cite>— {r.author}, en Google</cite>
            </blockquote>
          ))}
          <a href={BRAND.instagram} target="_blank" rel="noreferrer" className="link-arrow">
            Mira los cambios de look en Instagram
            <Icon name="arrowUp" size={16} strokeWidth={1.8} />
          </a>
        </AnimatedContent>
      </div>
    </section>
  );
}
