import { useEffect, useState } from 'react';

// Espera a que la página termine de cargar (y un respiro extra) antes de arrancar
// efectos decorativos, para que no compitan con la carga inicial.
export function afterLoad(delay = 600) {
  return new Promise(resolve => {
    const go = () => {
      const idle = window.requestIdleCallback || (cb => setTimeout(cb, 1));
      setTimeout(() => idle(() => resolve(), { timeout: 1500 }), delay);
    };
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
  });
}

export function useAfterLoad(delay) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    afterLoad(delay).then(() => alive && setReady(true));
    return () => {
      alive = false;
    };
  }, [delay]);
  return ready;
}

// ¿El equipo dibuja WebGL con aceleración por hardware? Sin GPU real (render por software),
// el fondo animado consume demasiado procesador, así que se usa un fondo estático.
let gpuCache = null;
export function hasFastGPU() {
  if (gpuCache !== null) return gpuCache;
  try {
    const nav = navigator;
    if (nav.connection?.saveData) return (gpuCache = false);
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return (gpuCache = false);
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)).toLowerCase();
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    gpuCache = !/swiftshader|llvmpipe|software|basic render/.test(name);
  } catch {
    gpuCache = false;
  }
  return gpuCache;
}
