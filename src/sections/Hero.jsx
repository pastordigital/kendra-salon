import { lazy, Suspense, useEffect, useState } from 'react';
import SplitText from '../components/rb/SplitText';
import ShinyText from '../components/rb/ShinyText';
import StarBorder from '../components/rb/StarBorder';
import Magnet from '../components/rb/Magnet';
import Icon, { Crown } from '../Icons';
import { BRAND, img, srcSet } from '../data';
import { useOpenStatus } from '../useOpen';
import GoldDust from '../components/GoldDust';
import { Rings } from '../components/Deco';
import { hasFastGPU, useAfterLoad } from '../perf';
import { scrollToTarget } from '../smooth';

const Iridescence = lazy(() => import('../components/rb/Iridescence'));

function useCompact() {
  const [compact, setCompact] = useState(() => typeof window !== 'undefined' && window.innerWidth < 720);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 719px)');
    const on = () => setCompact(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return compact;
}

function SpinBadge() {
  const text = '15 años ♥ consentirte es nuestra pasión ♥ ';
  return (
    <div className="spin-badge" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path id="kendra-badge" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
        </defs>
        <text>
          <textPath href="#kendra-badge" startOffset="0" textLength="286" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="spin-badge__core">
        <Crown size={30} />
      </span>
    </div>
  );
}

function HeroVisual({ status }) {
  return (
    <div className="hero-visual">
      <Rings className="hero-visual__rings" />
      <div className="hero-visual__glow" />
      <div className="hero-visual__arch">
        <img
          src={img('hero', 800)}
          srcSet={srcSet('hero', [480, 640, 800, 1000])}
          sizes="(max-width: 720px) 82vw, 400px"
          width="400"
          height="540"
          alt="Clienta con el cabello rizado y radiante"
          fetchpriority="high"
        />
        <div className="hero-visual__shade" />
        <div className="hero-visual__sheen" />
        <span className={`status-pill${status.open ? ' is-open' : ''}`}>
          <span className="status-pill__dot" />
          {status.label}
        </span>
      </div>
      <div className="hero-visual__mini">
        <img
          src={img('serum', 360)}
          srcSet={srcSet('serum', [220, 360])}
          sizes="180px"
          width="180"
          height="180"
          alt="Tratamiento de botox capilar"
          loading="lazy"
          decoding="async"
        />
        <span>Botox capilar de regalo</span>
      </div>
      <SpinBadge />
    </div>
  );
}

export default function Hero() {
  const compact = useCompact();
  const status = useOpenStatus();
  const loaded = useAfterLoad(300);
  const fancy = loaded && hasFastGPU();
  const go = id => e => {
    e.preventDefault();
    scrollToTarget(id);
  };

  return (
    <section className="hero" id="inicio">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__static" />
        {fancy && (
        <Suspense fallback={null}>
          <Iridescence
            color={[0.9, 0.62, 0.62]}
            speed={0.22}
            amplitude={0.06}
            scale={1.2}
            detail={compact ? 6 : 8}
            warp={0.8}
            hueShift={0.05}
            saturation={0.6}
            brightness={0.85}
            contrast={1.05}
            stir={0.3}
            sheen={0.5}
            clickSwirl={false}
            grain={0.28}
            resolution={compact ? 0.4 : 0.65}
            className="hero__iri"
          />
        </Suspense>
        )}
        <div className="hero__veil" />
        <div className="hero__beams">
          <span />
          <span />
          <span />
        </div>
        <div className="hero__mono" data-speed="0.35">
          15<em>años</em>
        </div>
        <GoldDust density={compact ? 60 : 95} maxSize={2.4} />
        <div className="hero__grain" />
      </div>

      <div className="hero__frame">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <Crown size={16} />
            <ShinyText
              text="Salón de belleza · Brisas del Golf"
              color="#d49a8e"
              shineColor="#fff0ec"
              speed={3.4}
              softness={0.9}
            />
          </div>

          <h1 className="hero__title">
            <SplitText
              tag="span"
              text="Consentirte es"
              className="hero__line"
              splitType="words"
              effect="rise"
              mask
              delay={90}
              duration={1.2}
              textAlign="left"
              trigger="load"
            />
            <SplitText
              tag="span"
              text="nuestra pasión."
              className="hero__line hero__line--script"
              splitType="words"
              effect="rise"
              mask
              delay={120}
              duration={1.3}
              textAlign="left"
              trigger="load"
            />
          </h1>

          <p className="hero__lead reveal-soft">
            Expertas en <strong>mechas, balayage y keratina</strong>, con uñas acrílicas, cejas, extensiones y peinados para
            tus ocasiones especiales. Hace 15 años que Brisas del Golf sale de Kendra sintiéndose bonita.
          </p>

          <div className="hero__ctas reveal-soft">
            <Magnet padding={60} magnetStrength={6}>
              <StarBorder
                as="a"
                href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent('¡Hola, Kendra Salón! Quisiera agendar una cita.')}`}
                target="_blank"
                rel="noreferrer"
                theme="dark"
                color="#f2c6bb"
                trailColor="#ffebe6"
                radius={999}
                duration={5}
                backgroundColor="#d49a8e"
                textColor="#1f0e16"
                borderColor="rgba(242,198,187,0.9)"
                className="btn-star"
              >
                <Icon name="whatsapp" size={18} strokeWidth={1.6} />
                Agenda por WhatsApp
              </StarBorder>
            </Magnet>
            <a href="#promos" onClick={go('#promos')} className="btn btn--ghost">
              Ver el obsequio del mes
            </a>
          </div>

          <ul className="hero__facts reveal-soft">
            <li>
              <strong>{BRAND.years}</strong>
              <span>años en Brisas del Golf</span>
            </li>
            <li>
              <strong>2,2 mil</strong>
              <span>clientas nos siguen en IG</span>
            </li>
            <li>
              <strong>
                <Icon name="heart" size={22} strokeWidth={1.6} />
              </strong>
              <span>atención por orden de llegada</span>
            </li>
          </ul>
        </div>

        <div className="hero__aside reveal-soft">
          <HeroVisual status={status} />
        </div>
      </div>
    </section>
  );
}
