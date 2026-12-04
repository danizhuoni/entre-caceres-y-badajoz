import { useEffect, useRef } from 'react';

/*
  Diorama 3D del landing: un arco de taberna por el que se asoma la dehesa extremeña,
  con el camino entre Cáceres y Badajoz y una tapa de jamón con un tinto en primer plano.

  Solo CSS 3D + SVG en línea, sin librerías ni imágenes externas:
  - Cada capa se sitúa a una profundidad distinta (--z) dentro de un escenario con perspectiva.
  - Ratón (escritorio): el escenario gira suavemente siguiendo el puntero.
  - Scroll (todos los dispositivos): el arco se inclina y se aleja al bajar.
  - Táctil sin puntero fino: balanceo automático lento (CSS).
  - prefers-reduced-motion: todo queda estático.
*/

// Geometría compartida (viewBox 0 0 400 500)
const ARCH_INNER = 'M46 436 V214 A154 154 0 0 1 354 214 V436 Z';
const ARCH_CLIP = 'M32 440 V214 A168 168 0 0 1 368 214 V440 Z';
const FRAME_OUTER = 'M12 500 V214 A188 188 0 0 1 388 214 V500 Z';

const Encina = ({ x, y, s = 1, fill = '#2f5a3f' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-1.6 0V-11h3.2V0z" fill="#3b3a2b" />
    <path d="M-19 -10C-24 -23 -11 -31 0 -29 11 -33 24 -23 19 -10 12 -5 -12 -5 -19 -10Z" fill={fill} />
  </g>
);

const Cerdo = ({ x, y, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill="#24362a">
    <ellipse cx="0" cy="0" rx="14" ry="7.5" />
    <path d="M10 -5L22 -2 22 3 11 5Z" />
    <path d="M13 -5l4-6 2 6z" />
    <rect x="-10" y="4" width="2.6" height="7" />
    <rect x="-5" y="4" width="2.6" height="7" />
    <rect x="4" y="4" width="2.6" height="7" />
    <rect x="9" y="4" width="2.6" height="7" />
    <path d="M-14 -2q-5-2-4 3" fill="none" stroke="#24362a" strokeWidth="1.2" />
  </g>
);

const Senal = ({ x, y, label, dir }) => {
  // Poste con cartel en forma de flecha apuntando a la izquierda (-1) o derecha (1)
  const w = 68;
  const x0 = dir < 0 ? x - w + 8 : x - 8;
  const tip = dir < 0 ? `M${x0} ${y - 38}l-8 8 8 8` : `M${x0 + w} ${y - 38}l8 8-8 8`;
  return (
    <g>
      <path d={`M${x} ${y}V${y - 22}`} stroke="#3b3a2b" strokeWidth="2.4" />
      <rect x={x0} y={y - 38} width={w} height="16" fill="#1d3d2b" />
      <path d={tip} fill="#1d3d2b" />
      <text x={x0 + w / 2} y={y - 27} textAnchor="middle" fontSize="8.5" letterSpacing="1.6" fill="#f8f5ed" fontFamily="Arial, sans-serif" fontWeight="700">
        {label}
      </text>
    </g>
  );
};

const Bellota = ({ x, y, r = 0, className }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <g className={className}>
      <path d="M-9 0C-9 13 -4 22 0 24 4 22 9 13 9 0Z" fill="#9a6a3c" />
      <path d="M-11 1C-12 -7 -6 -11 0 -11 6 -11 12 -7 11 1Z" fill="#b89b70" />
      <path d="M-8 -6h16M-10 -2h20M-4 -10v10M3 -10v10" stroke="#8a7350" strokeWidth=".8" />
      <path d="M0 -11v-5" stroke="#8a7350" strokeWidth="2" strokeLinecap="round" />
    </g>
  </g>
);

const Hoja = ({ x, y, r = 0, className }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <g className={className}>
      <path d="M0 -20C9 -16 6 -10 11 -7 6 -3 10 3 6 7 9 12 3 16 0 20 -3 16 -9 12 -6 7 -10 3 -6 -3 -11 -7 -6 -10 -9 -16 0 -20Z" fill="#d6c6a9" />
      <path d="M0 -18V20" stroke="#8a7350" strokeWidth="1" />
    </g>
  </g>
);

function Layer({ z, delay = 0, className = '', children }) {
  return (
    <div className={`layer ${className}`} style={{ '--z': `${z}px`, '--d': `${delay}ms` }} aria-hidden="true">
      {children}
    </div>
  );
}

export default function TabernaDiorama() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const target = { x: 0, y: 0, s: 0 };
    const current = { x: 0, y: 0, s: 0 };
    let raf = 0;
    let visible = true;

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      current.s += (target.s - current.s) * 0.14;
      stage.style.setProperty('--ry', `${(current.x * 16).toFixed(2)}deg`);
      stage.style.setProperty('--rx', `${(-current.y * 10).toFixed(2)}deg`);
      stage.style.setProperty('--scroll', current.s.toFixed(3));
      const settled =
        Math.abs(target.x - current.x) < 0.001 &&
        Math.abs(target.y - current.y) < 0.001 &&
        Math.abs(target.s - current.s) < 0.001;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (visible && !raf) raf = requestAnimationFrame(tick);
    };

    const onPointer = (e) => {
      if (!finePointer.matches) return;
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
      kick();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      kick();
    };
    const onScroll = () => {
      target.s = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      kick();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(root);

    window.addEventListener('pointermove', onPointer, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="diorama" ref={rootRef} role="img" aria-label="Ilustración en relieve: un arco de taberna que se abre a la dehesa extremeña, con un camino entre Cáceres y Badajoz, encinas, cerdos ibéricos y una tapa de jamón con una copa de vino.">
      <div className="diorama-sway">
        <div className="diorama-stage" ref={stageRef}>
          {/* Halo y anillo de texto, al fondo */}
          <Layer z={-200} className="layer-glow" />
          <Layer z={-150} className="layer-ring">
            <svg viewBox="0 0 400 400" className="ring-spin">
              <defs>
                <path id="dio-ring" d="M200 28a172 172 0 1 1 0 344a172 172 0 1 1 0-344" />
              </defs>
              <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" strokeDasharray="2 7" opacity=".5" />
              <text fontSize="12.5" letterSpacing="4" fill="currentColor" fontFamily="Arial, sans-serif" fontWeight="700">
                <textPath href="#dio-ring" textLength="1070" lengthAdjust="spacing">
                  TAPAS &amp; RACIONES · RAÍCES EXTREMEÑAS · DON RAMÓN DE LA CRUZ, 109 · MADRID ·
                </textPath>
              </text>
            </svg>
          </Layer>

          {/* Cielo y sol */}
          <Layer z={-90} delay={80}>
            <svg viewBox="0 0 400 500">
              <defs>
                <linearGradient id="dio-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#f8f5ed" />
                  <stop offset="1" stopColor="#e8dcc2" />
                </linearGradient>
                <clipPath id="dio-clip-sky">
                  <path d={ARCH_CLIP} />
                </clipPath>
              </defs>
              <g clipPath="url(#dio-clip-sky)">
                <path d={ARCH_CLIP} fill="url(#dio-sky)" />
                <g fill="none" stroke="#b89b70" strokeWidth="1" opacity=".6">
                  <circle cx="262" cy="182" r="70" />
                  <circle cx="262" cy="182" r="96" strokeDasharray="2 6" />
                  <circle cx="262" cy="182" r="124" strokeDasharray="1 9" />
                </g>
                <circle cx="262" cy="182" r="46" fill="#e6d1a4" />
                <g fill="none" stroke="#1d3d2b" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M118 132q7-6 14 0q7-6 14 0" />
                  <path d="M156 112q5-4 10 0q5-4 10 0" />
                  <path d="M300 104q4-3 8 0q4-3 8 0" />
                </g>
              </g>
            </svg>
          </Layer>

          {/* Lomas lejanas con campanario y nido de cigüeña */}
          <Layer z={-55} delay={160}>
            <svg viewBox="0 0 400 500">
              <defs>
                <clipPath id="dio-clip-far">
                  <path d={ARCH_CLIP} />
                </clipPath>
              </defs>
              <g clipPath="url(#dio-clip-far)">
                <path d="M20 300C80 270 130 286 180 279 240 268 300 250 380 262V440H20Z" fill="#cdd3bf" />
                <g fill="#b3bea6">
                  <rect x="92" y="224" width="26" height="70" />
                  <path d="M88 224h34l-5-9H93z" />
                </g>
                <rect x="100" y="236" width="10" height="16" rx="5" fill="#cdd3bf" />
                <ellipse cx="105" cy="213" rx="13" ry="4" fill="#8d9a80" />
                <g stroke="#24362a" strokeWidth="1.2" strokeLinecap="round">
                  <path d="M103 209V201M107 209V201" />
                  <path d="M109 194l9 2" stroke="#a8503c" strokeWidth="1.6" />
                </g>
                <ellipse cx="105" cy="197" rx="6" ry="4" fill="#f8f5ed" />
                <path d="M100 197q-3 3-6 1" stroke="#24362a" strokeWidth="2" fill="none" />
                <circle cx="109" cy="193" r="2.4" fill="#f8f5ed" />
                <Encina x={232} y={272} s={0.55} fill="#8fa185" />
                <Encina x={268} y={262} s={0.5} fill="#8fa185" />
                <Encina x={330} y={258} s={0.6} fill="#8fa185" />
              </g>
            </svg>
          </Layer>

          {/* Loma media con el camino y las señales */}
          <Layer z={-15} delay={240}>
            <svg viewBox="0 0 400 500">
              <defs>
                <clipPath id="dio-clip-mid">
                  <path d={ARCH_CLIP} />
                </clipPath>
              </defs>
              <g clipPath="url(#dio-clip-mid)">
                <path d="M20 342C90 312 150 324 210 318 280 312 330 300 380 306V440H20Z" fill="#a9b79b" />
                <path d="M40 444C90 412 150 394 196 374 240 354 300 338 380 330" fill="none" stroke="#efe6d2" strokeWidth="11" strokeLinecap="round" />
                <path d="M40 444C90 412 150 394 196 374 240 354 300 338 380 330" fill="none" stroke="#b89b70" strokeWidth="1.4" strokeDasharray="6 7" />
                <Encina x={170} y={334} s={0.8} fill="#56785a" />
                <Encina x={250} y={324} s={0.7} fill="#56785a" />
                <Senal x={150} y={404} label="CÁCERES" dir={-1} />
                <Senal x={296} y={334} label="BADAJOZ" dir={1} />
              </g>
            </svg>
          </Layer>

          {/* Primer plano de la dehesa: encinas y cerdos ibéricos */}
          <Layer z={35} delay={320}>
            <svg viewBox="0 0 400 500">
              <defs>
                <clipPath id="dio-clip-near">
                  <path d={ARCH_CLIP} />
                </clipPath>
              </defs>
              <g clipPath="url(#dio-clip-near)">
                <path d="M20 398C100 376 170 392 240 384 300 378 340 366 380 370V440H20Z" fill="#7d9473" />
                <Encina x={56} y={398} s={1.6} fill="#2f5a3f" />
                <Encina x={338} y={378} s={1.7} fill="#2f5a3f" />
                <Cerdo x={160} y={410} s={0.9} />
                <Cerdo x={204} y={416} s={0.8} flip />
                <Cerdo x={268} y={402} s={0.7} />
              </g>
            </svg>
          </Layer>

          {/* Arco de la taberna y barra */}
          <Layer z={80} delay={400} className="layer-frame">
            <svg viewBox="0 0 400 500">
              <defs>
                <path id="dio-arc-text" d="M29 214A171 171 0 0 1 371 214" />
                <pattern id="dio-tile" width="24" height="24" patternUnits="userSpaceOnUse" x="8" y="452">
                  <path d="M12 2L22 12 12 22 2 12Z" fill="none" stroke="#1d3d2b" strokeWidth="1" opacity=".55" />
                  <circle cx="12" cy="12" r="2" fill="#1d3d2b" opacity=".55" />
                </pattern>
              </defs>
              <path d={`${FRAME_OUTER} ${ARCH_INNER}`} fillRule="evenodd" fill="#d6c6a9" />
              <path d={ARCH_INNER} fill="none" stroke="#1d3d2b" strokeWidth="2.5" />
              <path d="M22 500V214A178 178 0 0 1 378 214V500" fill="none" stroke="#1d3d2b" strokeWidth="1" opacity=".5" />
              <text fontSize="12" letterSpacing="5" fill="#1d3d2b" fontFamily="Georgia, serif">
                <textPath href="#dio-arc-text" startOffset="50%" textAnchor="middle">
                  ENTRE CÁCERES Y BADAJOZ
                </textPath>
              </text>
              <rect x="0" y="426" width="400" height="18" fill="#1d3d2b" />
              <path d="M0 431H400" stroke="#d6c6a9" strokeWidth="1" opacity=".6" />
              <rect x="12" y="444" width="376" height="56" fill="url(#dio-tile)" />
            </svg>
          </Layer>

          {/* Tapa de jamón y copa de tinto sobre la barra */}
          <Layer z={140} delay={520} className="layer-tapa">
            <svg viewBox="0 0 400 500">
              <ellipse cx="160" cy="462" rx="94" ry="15" fill="#142c20" opacity=".35" />
              <ellipse cx="160" cy="448" rx="88" ry="26" fill="#f8f5ed" stroke="#1d3d2b" strokeWidth="2" />
              <ellipse cx="160" cy="446" rx="70" ry="18" fill="none" stroke="#b89b70" strokeWidth="1" />
              {[
                [0, 0, 0],
                [34, 4, 12],
                [-30, 6, -10],
                [6, 12, 4],
              ].map(([dx, dy, r]) => (
                <g key={`${dx}-${dy}`} transform={`translate(${160 + dx} ${438 + dy}) rotate(${r})`}>
                  <path d="M-30 4C-22 -12 2 -14 26 -4 20 8 -6 14 -30 4Z" fill="#a8503c" />
                  <path d="M-24 1C-12 -8 6 -9 20 -4" stroke="#f3e2cf" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                  <path d="M-14 6C-4 2 6 2 14 3" stroke="#c9705a" strokeWidth="1.2" fill="none" />
                </g>
              ))}
              <g transform="translate(232 444) rotate(-14)">
                <rect x="-22" y="-4" width="44" height="8" rx="4" fill="#d9b98a" stroke="#8a7350" strokeWidth=".8" />
              </g>
              <g transform="translate(238 456) rotate(-4)">
                <rect x="-20" y="-3.5" width="40" height="7" rx="3.5" fill="#e2c597" stroke="#8a7350" strokeWidth=".8" />
              </g>
              <ellipse cx="312" cy="446" rx="26" ry="5" fill="#142c20" opacity=".35" />
              <path d="M290 362C290 398 300 414 312 414 324 414 334 398 334 362Z" fill="#f8f5ed" opacity=".55" />
              <path d="M291.5 380C293 400 302 412 312 412 322 412 331 400 332.5 380Z" fill="#6e1f2a" />
              <path d="M290 362C290 398 300 414 312 414 324 414 334 398 334 362" fill="none" stroke="#1d3d2b" strokeWidth="2" />
              <path d="M312 414V440" stroke="#1d3d2b" strokeWidth="2.5" />
              <ellipse cx="312" cy="442" rx="18" ry="4.5" fill="#f8f5ed" stroke="#1d3d2b" strokeWidth="2" />
              <path d="M297 372q1 18 8 28" stroke="#fff" strokeWidth="2" opacity=".7" fill="none" strokeLinecap="round" />
            </svg>
          </Layer>

          {/* Bellotas y hojas de encina flotando delante */}
          <Layer z={210} delay={640} className="layer-float">
            <svg viewBox="0 0 400 500">
              <Bellota x={18} y={150} r={-18} className="bob" />
              <Bellota x={392} y={300} r={22} className="bob bob-2" />
              <Hoja x={372} y={96} r={30} className="bob bob-3" />
              <Hoja x={10} y={330} r={-40} className="bob bob-2" />
            </svg>
          </Layer>
        </div>
      </div>
    </div>
  );
}
