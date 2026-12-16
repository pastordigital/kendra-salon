import GoldDust from './GoldDust';

// Manchas de luz que flotan lento detrás de las secciones claras.
export function Glows({ variant = 'a' }) {
  return (
    <div className={`glows glows--${variant}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

// Monograma o palabra gigante en contorno, con parallax al hacer scroll.
export function Watermark({ children, speed = 0.25, className = '' }) {
  return (
    <div className={`watermark ${className}`} data-speed={speed} aria-hidden="true">
      {children}
    </div>
  );
}

// Anillos dorados que giran (para fondos oscuros y claros).
export function Rings({ className = '' }) {
  return (
    <svg className={`rings ${className}`} viewBox="0 0 400 400" aria-hidden="true">
      <circle cx="200" cy="200" r="196" />
      <circle cx="200" cy="200" r="170" strokeDasharray="2 9" />
      <circle cx="200" cy="200" r="138" />
      <circle cx="200" cy="200" r="110" strokeDasharray="40 14 4 14" />
    </svg>
  );
}

export function DarkSparkle({ density = 40 }) {
  return (
    <div className="dark-sparkle" aria-hidden="true">
      <GoldDust density={density} maxSize={1.8} speed={0.7} />
    </div>
  );
}
