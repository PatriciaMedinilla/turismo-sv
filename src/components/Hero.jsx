export default function Hero({ totalCentros }) {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div>
          <span className="eyebrow">Catálogo &amp; reservas · El Salvador</span>
          <h1>
            Trescientos veinte kilómetros de <em>costa, volcanes</em> y pueblos color pastel
          </h1>
          <p className="lead">
            Explora los destinos turísticos de El Salvador —playas de surf, cráteres activos,
            sitios mayas y pueblos de la Ruta de las Flores— y reserva tu visita en minutos.
          </p>
          <div className="hero-actions">
            <a href="#catalogo" className="btn btn-primary">Ver catálogo</a>
            <a href="#reservar" className="btn btn-ghost">Hacer una reserva</a>
          </div>
          <div className="hero-stats">
            <div>
              <div className="stat-num">{totalCentros ?? '—'}</div>
              <div className="stat-label">Destinos activos</div>
            </div>
            <div>
              <div className="stat-num">14</div>
              <div className="stat-label">Departamentos</div>
            </div>
            <div>
              <div className="stat-num">100%</div>
              <div className="stat-label">Reservas en línea</div>
            </div>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <svg viewBox="0 0 480 420" className="volcano-scene" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#dcdcf2" />
                <stop offset="55%" stopColor="#f3d9d4" />
                <stop offset="100%" stopColor="#fbf6ee" />
              </linearGradient>
              <radialGradient id="sun" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fff4ea" />
                <stop offset="100%" stopColor="#ec9a93" />
              </radialGradient>
            </defs>

            <rect width="480" height="420" fill="url(#sky)" rx="28" />
            <circle cx="240" cy="190" r="82" fill="url(#sun)" opacity="0.9" />

            {/* Volcán trasero */}
            <path d="M-10 300 L120 150 L210 300 Z" fill="#c7c9e6" opacity="0.8" />
            {/* Volcán principal con cráter */}
            <path d="M70 320 L235 90 L280 150 L260 150 L400 320 Z" fill="#a9cdb9" />
            <path d="M215 118 L255 118 L235 90 Z" fill="#ec9a93" opacity="0.85" />

            {/* Palmeras */}
            <g fill="#4a5a7a">
              <path d="M60 340 L60 400" stroke="#4a5a7a" strokeWidth="5" strokeLinecap="round" />
              <path d="M60 340 C30 320 15 325 5 315 M60 340 C90 322 100 328 112 316 M60 340 C40 315 45 300 35 288 M60 340 C80 315 78 300 90 288" stroke="#4a5a7a" strokeWidth="5" fill="none" strokeLinecap="round" />
              <path d="M420 355 L420 405" stroke="#4a5a7a" strokeWidth="5" strokeLinecap="round" />
              <path d="M420 355 C395 338 382 342 372 333 M420 355 C446 340 456 344 466 334 M420 355 C402 332 406 320 398 310 M420 355 C438 332 436 320 446 310" stroke="#4a5a7a" strokeWidth="5" fill="none" strokeLinecap="round" />
            </g>

            {/* Mar */}
            <path d="M0 355 Q120 340 240 355 T480 355 V420 H0 Z" fill="#dcdcf2" />
            <path d="M0 375 Q120 362 240 375 T480 375 V420 H0 Z" fill="#c9d3ee" opacity="0.7" />
          </svg>
        </div>
      </div>

      <svg className="torn-divider" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 Q30 30 60 0 T120 0 T180 0 T240 0 T300 0 T360 0 T420 0 T480 0 T540 0 T600 0 T660 0 T720 0 T780 0 T840 0 T900 0 T960 0 T1020 0 T1080 0 T1140 0 T1200 0 V40 H0 Z" fill="#fbf6ee" />
      </svg>
    </section>
  );
}
