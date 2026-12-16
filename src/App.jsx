import { Component, lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CardNav from './components/rb/CardNav';
import GradualBlur from './components/rb/GradualBlur';
import { Logo } from './Icons';
import Hero from './sections/Hero';

// Todo lo que está debajo del inicio se descarga aparte, en paralelo, para que el hero pinte antes.
const content = () => import('./sections/Content');
const closing = () => import('./sections/Closing');
const pick = (load, name) => lazy(() => load().then(m => ({ default: m[name] })));
const Marquee = pick(content, 'Marquee');
const Promos = pick(content, 'Promos');
const Services = pick(content, 'Services');
const Peinados = pick(content, 'Peinados');
const Salon = pick(content, 'Salon');
const Datos = pick(content, 'Datos');
const Opiniones = pick(content, 'Opiniones');
const Branches = pick(closing, 'Branches');
const Booking = pick(closing, 'Booking');
const Footer = pick(closing, 'Footer');
const SocialRail = pick(closing, 'SocialRail');

// Si una sección falla, el resto de la página sigue funcionando.
class Safe extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.error(error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// Activa el parallax de los adornos cuando las secciones ya están en la página.
function Parallax() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-speed]').forEach(el => {
        const speed = parseFloat(el.dataset.speed) || 0.2;
        gsap.fromTo(
          el,
          { y: () => window.innerHeight * speed * 0.6 },
          {
            y: () => -window.innerHeight * speed * 0.6,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true }
          }
        );
      });
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, []);
  return null;
}
import { NAV_ITEMS } from './data';
import { initSmoothScroll, scrollToTarget } from './smooth';

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [service, setService] = useState('');

  useEffect(() => {
    initSmoothScroll();

    // Enlaces internos (#seccion) con el scroll suave de Lenis.
    const onClick = e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.defaultPrevented) return;
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      e.preventDefault();
      setNavOpen(false);
      scrollToTarget(id);
    };
    document.addEventListener('click', onClick);

    return () => document.removeEventListener('click', onClick);
  }, []);

  // Elegir un servicio o promo lo deja listo en el formulario de reserva.
  const choose = useCallback(name => {
    setService(name);
    scrollToTarget('#reservar');
  }, []);

  return (
    <>
      <header className="site-nav">
        <CardNav
          logo={<Logo />}
          logoAlt="Kendra Salón"
          logoHref="#inicio"
          items={NAV_ITEMS}
          cta={{ label: 'Agendar', href: '#reservar' }}
          theme="dark"
          surface="glass"
          accentColor="#d49a8e"
          maxWidth={1080}
          cardHeight={190}
          open={navOpen}
          onOpenChange={setNavOpen}
        />
      </header>

      <div className="page-grain" aria-hidden="true" />
      <main>
        <Hero />
        <Safe>
        <Suspense fallback={<div className="lazy-fallback" />}>
          <Marquee />
          <Services onPick={choose} />
          <Promos onPick={choose} />
          <Peinados />
          <Salon />
          <Datos />
          <Opiniones />
          <Booking service={service} onService={setService} />
          <Branches />
        </Suspense>
        </Safe>
      </main>
      <Safe>
      <Suspense fallback={null}>
        <Footer />
        <SocialRail />
        <Parallax />
      </Suspense>
      </Safe>
      <GradualBlur target="page" position="bottom" height="2.6rem" strength={0.8} layers={4} curve="bezier" exponential opacity={1} zIndex={40} />
    </>
  );
}
