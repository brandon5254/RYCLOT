
import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownRight, ArrowRight, Menu, X, Instagram, MessageCircle, Leaf, Check } from 'lucide-react';
import './styles.css';

const products = {
  PEQUENA: { dimensions: '30 × 25 × 10', tagline: 'Lo esencial, en una nueva forma.', desc: 'Una silueta compacta para llevar lo esencial. Una nueva vida para ese textil que te acompaña.', features: ['Misma estructura de diseño y confección', 'Ideal para lo básico del día'] },
  DIARIA: { dimensions: '38 × 32 × 12', tagline: 'Diseñada para acompañarte.', desc: 'La proporción equilibrada para moverte por la ciudad todos los días.', features: ['Proporción equilibrada para el uso diario', 'Diseño versátil y contemporáneo'] },
  GRANDE: { dimensions: '45 × 38 × 14', tagline: 'Más espacio para tu día.', desc: 'Más capacidad, sin perder la ligereza de una pieza hecha a tu medida.', features: ['Bolsillo interior acolchado', 'Espacio pensado para computador portátil de hasta 15,6 pulgadas (por validar)'] }
};

const denimOptions = ['Del mismo tono del bolso', 'En contraste'];
const strapOptions = ['Arena', 'Beige', 'Negro', 'Verde oliva'];

const strapColors = {
  'Arena': '#C8AA86',
  'Beige': '#E8D9C4',
  'Negro': '#252321',
  'Verde oliva': '#66704A'
};

function BagArt({
  size = 'DIARIA',
  handle = 'CLASICA',
  side = false,
  denim = 'Del mismo tono del bolso',
  compact = false
}) {
  const [w, h] =
    size === 'PEQUENA' ? [104, 88] :
    size === 'GRANDE' ? [142, 124] :
    [124, 106];

  const x = (200 - w) / 2;
  const y = compact ? 85 : 78;

  const handleColor =
    handle === 'CLASICA'
      ? '#a66f50'
      : denim === 'En contraste'
        ? '#a9bbcf'
        : '#4f6785';

  const strapColor = strapColors[side] || '#C8AA86';

  const leftX = x + 3;
  const rightX = x + w - 3;
  const attachY = y + 30;

  // Correa de hombro: queda detrás del bolso.
  const strapPath = `
    M ${leftX} ${attachY}
    C ${x - 18} ${y + 48}, ${x - 22} 190, ${x - 7} 210
    Q 100 224 ${x + w + 7} 210
    C ${x + w + 22} 190, ${x + w + 18} ${y + 48}, ${rightX} ${attachY}
  `;

  return (
    <svg
      className="bag-art"
      viewBox="0 0 200 230"
      role="img"
      aria-label={`Bolso ${size}${side ? ' con correa ajustable' : ''}`}
    >
      <defs>
        <pattern
          id="weave"
          width="5"
          height="5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <path
            d="M0 0V5"
            stroke="#fff"
            strokeOpacity=".18"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      {/* Sombra */}
      <ellipse
        cx="100"
        cy="218"
        rx={w / 2 + 20}
        ry="6"
        fill="#49372f"
        opacity=".15"
      />

      {/* Correa larga detrás del bolso */}
      {side && (
        <g>
          <path
            d={strapPath}
            fill="none"
            stroke="#49372f"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity=".16"
          />

          <path
            d={strapPath}
            fill="none"
            stroke={strapColor}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d={strapPath}
            fill="none"
            stroke="#fff"
            strokeWidth=".9"
            strokeDasharray="2 3"
            opacity=".48"
          />

          {/* Hebilla reguladora */}
          <g transform={`translate(${rightX + 12} ${y + h - 2}) rotate(-8)`}>
            <rect
              x="-4.5"
              y="-8"
              width="9"
              height="16"
              rx="2"
              fill="none"
              stroke="#a88b64"
              strokeWidth="2.2"
            />
            <path
              d="M0 -7V7"
              stroke="#a88b64"
              strokeWidth="1.8"
            />
            <path
              d="M-3 -2H3"
              stroke="#a88b64"
              strokeWidth="1.2"
            />
          </g>
        </g>
      )}

      {/* Asa principal */}
      <path
        d={`M${x + 22} ${y + 4} C${x + 22} 12 ${x + w - 22} 12 ${x + w - 22} ${y + 4}`}
        fill="none"
        stroke="#49372f"
        strokeWidth={handle === 'CLASICA' ? 9 : 13}
        strokeLinecap="round"
      />

      <path
        d={`M${x + 22} ${y + 4} C${x + 22} 12 ${x + w - 22} 12 ${x + w - 22} ${y + 4}`}
        fill="none"
        stroke={handleColor}
        strokeWidth={handle === 'CLASICA' ? 7 : 11}
        strokeLinecap="round"
        strokeDasharray={handle === 'FRUNCIDA' ? '2 2' : 'none'}
      />

      {/* Cuerpo del bolso */}
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="4"
        fill="#4f6785"
      />

      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="4"
        fill="url(#weave)"
      />

      {/* Costuras */}
      <path
        d={`M${x + 6} ${y + 10}H${x + w - 6}`}
        stroke="#d7c2a5"
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />

      <path
        d={`M${x + 8} ${y + h - 12}H${x + w - 8}`}
        stroke="#d7c2a5"
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity=".7"
      />

      {/* Placa RYCLOT */}
      <rect
        x={x + w - 43}
        y={y + h - 31}
        width="34"
        height="12"
        fill="#f0e9dd"
      />

      <text
        x={x + w - 26}
        y={y + h - 22}
        textAnchor="middle"
        fontFamily="Georgia"
        fontSize="6"
        letterSpacing="1.2"
        fill="#49372f"
      >
        RYCLOT
      </text>

      {/* Anillas y mosquetones */}
      {side && (
        <g
          stroke="#a88b64"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle
            cx={leftX}
            cy={attachY}
            r="4.2"
            fill="none"
            strokeWidth="2.2"
          />

          <circle
            cx={rightX}
            cy={attachY}
            r="4.2"
            fill="none"
            strokeWidth="2.2"
          />

          {/* Mosquetón izquierdo */}
          <path
            d={`M${leftX - 1} ${attachY + 4} l-3 5 q-2 4 1 6 l4 -1 q3 -2 1 -5 l-2 -3`}
            fill="none"
            strokeWidth="2"
          />

          <path
            d={`M${leftX - 2} ${attachY + 10} l4 3`}
            fill="none"
            strokeWidth="1.3"
          />

          {/* Mosquetón derecho */}
          <path
            d={`M${rightX + 1} ${attachY + 4} l3 5 q2 4 -1 6 l-4 -1 q-3 -2 -1 -5 l2 -3`}
            fill="none"
            strokeWidth="2"
          />

          <path
            d={`M${rightX + 2} ${attachY + 10} l-4 3`}
            fill="none"
            strokeWidth="1.3"
          />
        </g>
      )}
    </svg>
  );
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [size, setSize] = useState('DIARIA');
  const [handle, setHandle] = useState('CLASICA');
  const [denim, setDenim] = useState(denimOptions[0]);
  const [addStraps, setAddStraps] = useState(false);
  const [strap, setStrap] = useState('Arena');
  const [detail, setDetail] = useState(null);
  const [toast, setToast] = useState('');
  const [whatsapp, setWhatsapp] = useState('573206919754');

  const message = useMemo(() => `Hola, RYCLOT. Quiero personalizar mi bolso.

Tamaño: ${size === 'PEQUENA' ? 'pequeña' : size === 'DIARIA' ? 'diaria' : 'grande'} (${products[size].dimensions} cm).
Asa principal: ${handle === 'CLASICA' ? 'Asa clásica' : 'Asa fruncida en tela vaquera'}.${handle === 'FRUNCIDA' ? `
Material del asa: ${denim}.` : ''}
Tiras laterales: ${addStraps ? 'Sí' : 'No'}. ${addStraps ? `
Diseño de la tira: ${strap}.` : ''}

Quiero enviar fotografías de mi prenda para evaluar su viabilidad y recibir una cotización.`,
    [size, handle, denim, addStraps, strap]
  );

  const waUrl = whatsapp.trim()
    ? `https://wa.me/${whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`;

  const notify = (s) => {
    setToast(s);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(''), 2800);
  };

  const navItems = [
    ['INICIO', '#inicio'],
    ['LA MARCA', '#marca'],
    ['COLECCIÓN', '#coleccion'],
    ['PERSONALIZA', '#personaliza'],
    ['CONTACTO', '#contacto']
  ];

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="wordmark" href="#inicio">RYCLOT</a>

          <nav className={mobileOpen ? 'nav-links open' : 'nav-links'}>
            {navItems.map(([label, href]) =>
              <a key={href} href={href} onClick={() => setMobileOpen(false)}>
                {label}
              </a>
            )}
          </nav>

          <a className="button nav-cta" href="#personaliza">
            INICIAR PEDIDO <ArrowRight size={14}/>
          </a>

          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Abrir menú"
          >
            {mobileOpen ? <X/> : <Menu/>}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                DISEÑO CIRCULAR CONTEMPORÁNEO
                <span>— CALI, COLOMBIA</span>
              </p>

              <h1>RYCLOT</h1>

              <p className="hero-quote">
                «Una historia,<br/>
                una nueva forma<br/>
                de llevarla».
              </p>

              <p className="hero-desc">
                Transformamos prendas con historia en piezas que hablan de ti.
              </p>

              <div className="hero-actions">
                <a className="button" href="#personaliza">
                  TRANSFORMA TU PRENDA <ArrowDownRight size={16}/>
                </a>
                <a className="text-link" href="#coleccion">
                  VER LA COLECCIÓN <ArrowRight size={15}/>
                </a>
              </div>

              <div className="hero-index">
                01 <span/> MODA CONSCIENTE, DISEÑO CON IDENTIDAD
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image-top">
                <span>PIEZAS CON SEGUNDA VIDA</span>
                <span>DESDE 2026</span>
              </div>

              <div className="hero-bag">
                <img
                  className="hero-cover-photo"
                  src="/images/bolsos/bolso-arena.png"
                  alt="Bolso RYCLOT DIARIA de diseño circular"
                  fetchPriority="high"
                />

                <div className="hero-stamp">
                  RE<br/>HECHO<br/><i>con</i><br/>PROPÓSITO
                </div>
              </div>

              <div className="hero-caption">
                01 / BOLSO DIARIO <span>DISEÑO CIRCULAR</span>
              </div>
            </div>
          </div>

          <a className="scroll-cue" href="#marca">
            DESCUBRE RYCLOT <span>↓</span>
          </a>
        </section>

        <section className="intro section-pad" id="marca">
          <div className="container intro-grid">
            <div>
              <p className="eyebrow">01 — NUESTRA FILOSOFÍA</p>
              <h2>
                Una prenda.<br/>
                <em>Una historia.</em><br/>
                Una nueva posibilidad.
              </h2>
            </div>

            <div className="intro-text">
              <p className="large-copy">
                Creemos que los materiales no pierden su valor cuando cambia su forma.
              </p>

              <p>
                RYCLOT nace de la idea de transformar prendas que tienen un significado en objetos que pueden acompañarte de nuevas maneras. A través del diseño y la moda circular, recuperamos textiles seleccionados y los convertimos en bolsos contemporáneos, diseñadas a partir de tu estilo y tu identidad.
              </p>

              <div className="material-tags">
                <span>TELA VAQUERA</span>
                <span>DRIL</span>
                <span>GABARDINA</span>
                <span>LONA</span>
              </div>

              <p className="small-note">
                Cada material se evalúa antes de aceptar la prenda.
              </p>
            </div>
          </div>

          <figure className="brand-stand-photo">
            <img
              src="/images/ryclot-stand.png"
              alt="Stand de RYCLOT con bolsos y productos de diseño circular"
              loading="lazy"
            />
            <figcaption>
              RYCLOT · DISEÑO CIRCULAR EN EXPOSICIÓN
            </figcaption>
          </figure>
        </section>

        <section className="collection section-pad" id="coleccion">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">02 — LA COLECCIÓN</p>
                <h2>Los bolsos<span className="dot">.</span></h2>
              </div>
              <p>
                Tres tamaños, una misma arquitectura de diseño y confección. Solo cambia la escala.
              </p>
            </div>

            <div className="product-grid">
              {Object.entries(products).map(([name, p], i) =>
                <article
                  className={`product-card product-${name.toLowerCase()}`}
                  key={name}
                >
                  <button
                    className="product-visual"
                    onClick={() => setDetail(name)}
                    aria-label={`Ver detalles de ${name}`}
                  >
                    <span className="product-number">0{i + 1} / RYCLOT</span>
                    <BagArt size={name}/>
                    <span className="view-product">
                      VER DETALLES <ArrowUpRightIcon/>
                    </span>
                  </button>

                  <div className="product-meta">
                    <div>
                      <h3>
                        {name === 'PEQUENA' ? 'PEQUEÑA' : name === 'DIARIA' ? 'DIARIA' : 'GRANDE'}
                      </h3>
                      <p>{p.tagline}</p>
                    </div>
                    <span>{p.dimensions} <small>CM</small></span>
                  </div>

                  <button
                    className="under-link"
                    onClick={() => setDetail(name)}
                  >
                    DESCUBRIR PIEZA <ArrowRight size={14}/>
                  </button>
                </article>
              )}
            </div>

            <p className="small-note collection-note">
              Dimensiones: ancho × alto × fuelle, sin incluir las asas.
            </p>
          </div>
        </section>

        <section className="customize section-pad" id="personaliza">
          <div className="container">
            <div className="section-heading customize-heading">
              <div>
                <p className="eyebrow">03 — HECHA A TU MANERA</p>
                <h2>
                  Tu prenda es<br/>
                  <em>el punto de partida.</em>
                </h2>
              </div>
              <p>
                Elige tamaño, asa principal y, si quieres, tiras laterales. Cada pieza se valida según las condiciones del textil.
              </p>
            </div>

            <div className="customizer">
              <div className="preview-panel">
                <div className="preview-top">
                  <span>VISTA PREVIA</span>
                  <span>RYCLOT / 001</span>
                </div>

                <div className="preview-stage">
                  <BagArt
                    size={size}
                    handle={handle}
                    side={addStraps ? strap : false}
                    denim={denim}
                  />
                  <span className="preview-label">
                    {size === 'PEQUENA' ? 'PEQUEÑA' : size === 'DIARIA' ? 'DIARIA' : 'GRANDE'} — EDICIÓN PERSONALIZADA
                  </span>
                </div>

                <div className="preview-bottom">
                  <span>CAMBIOS EN TIEMPO REAL</span>
                  <Leaf size={16}/>
                </div>
              </div>

              <div className="config-panel">
                <div className="config-step">
                  <div className="step-heading">
                    <span>01</span>
                    <p>TAMAÑO</p>
                  </div>

                  <div className="choice-row">
                    {Object.keys(products).map(s =>
                      <button
                        key={s}
                        className={size === s ? 'choice active' : 'choice'}
                        onClick={() => setSize(s)}
                      >
                        <b>
                          {s === 'PEQUENA' ? 'PEQUEÑA' : s === 'DIARIA' ? 'DIARIA' : 'GRANDE'}
                        </b>
                        <small>{products[s].dimensions} CM</small>
                      </button>
                    )}
                  </div>
                </div>

                <div className="config-step">
                  <div className="step-heading">
                    <span>02</span>
                    <p>TIPO DE ASA PRINCIPAL</p>
                  </div>

                  <div className="handle-options">
                    <button
                      className={handle === 'CLASICA' ? 'handle-option selected' : 'handle-option'}
                      onClick={() => setHandle('CLASICA')}
                    >
                      <span className="handle-swatch classic"/>
                      <span>
                        <b>ASA CLÁSICA</b>
                        <small>Asa principal plana y tradicional.</small>
                      </span>
                      <span className="radio-dot"/>
                    </button>

                    <button
                      className={handle === 'FRUNCIDA' ? 'handle-option selected' : 'handle-option'}
                      onClick={() => setHandle('FRUNCIDA')}
                    >
                      <span className="handle-swatch scrunch"/>
                      <span>
                        <b>ASA FRUNCIDA EN TELA VAQUERA</b>
                        <small>Tela vaquera con elástico interno y acabado fruncido.</small>
                      </span>
                      <span className="radio-dot"/>
                    </button>
                  </div>

                  {handle === 'FRUNCIDA' &&
                    <div className="sub-options">
                      <p className="option-label">MATERIAL DEL ASA</p>
                      {denimOptions.map(d =>
                        <button
                          key={d}
                          className={denim === d ? 'pill active' : 'pill'}
                          onClick={() => setDenim(d)}
                        >
                          {d}
                        </button>
                      )}
                    </div>
                  }
                </div>

                <div className="config-step">
                  <div className="step-heading">
                    <span>03</span>
                    <p>
                      TIRAS LATERALES
                      <small>ACCESORIO OPCIONAL</small>
                    </p>
                  </div>

                  <div className="toggle-row">
                    <div>
                      <b>Agregar tiras laterales ajustables</b>
                      <small>Desmontables, con regulador metálico.</small>
                    </div>

                    <button
                      className={addStraps ? 'switch on' : 'switch'}
                      onClick={() => setAddStraps(!addStraps)}
                      aria-label="Agregar tiras"
                    >
                      <span/>
                    </button>
                  </div>

                  {addStraps &&
                    <div className="sub-options">
                      <p className="option-label">DISEÑO DE LA TIRA</p>

                      <div className="strap-options">
                        {strapOptions.map(s =>
                          <button
                            key={s}
                            className={strap === s ? 'strap-choice active' : 'strap-choice'}
                            onClick={() => setStrap(s)}
                          >
                            <span style={{ background: strapColors[s] }}/>
                            {s}
                          </button>
                        )}
                      </div>

                      <p className="small-note">
                        Colores de referencia sujetos a disponibilidad.
                      </p>
                    </div>
                  }
                </div>

                <div className="order-summary">
                  <p className="option-label">RESUMEN DE TU DISEÑO</p>

                  <div className="summary-line">
                    <span>Tamaño</span>
                    <b>
                      {size === 'PEQUENA' ? 'PEQUEÑA' : size === 'DIARIA' ? 'DIARIA' : 'GRANDE'} · {products[size].dimensions} cm
                    </b>
                  </div>

                  <div className="summary-line">
                    <span>Asa principal</span>
                    <b>
                      {handle === 'CLASICA' ? 'Asa clásica' : 'Asa fruncida en tela vaquera'}
                    </b>
                  </div>

                  {handle === 'FRUNCIDA' &&
                    <div className="summary-line">
                      <span>Tela vaquera</span>
                      <b>{denim}</b>
                    </div>
                  }

                  <div className="summary-line">
                    <span>Tiras laterales</span>
                    <b>{addStraps ? `Sí · ${strap}` : 'No'}</b>
                  </div>

                  {addStraps &&
                    <p className="cost-note">
                      El costo adicional está por confirmar.
                    </p>
                  }

                  <p className="validation-note">
                    <Check size={14}/>
                    El pedido depende de la disponibilidad y de la evaluación técnica de tu prenda.
                  </p>

                  <a
                    className="button order-button"
                    href={waUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={17}/>
                    PREPARAR PEDIDO POR WHATSAPP
                    <ArrowRight size={15}/>
                  </a>

                  <details className="contact-config">
                    <summary>Configurar el número de WhatsApp del negocio</summary>
                    <label>Indicativo del país y número (ej. 573001234567)</label>
                    <input
                      value={whatsapp}
                      onChange={e => setWhatsapp(e.target.value)}
                      placeholder="573XXXXXXXXX"
                      inputMode="tel"
                    />
                  </details>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="process section-pad">
          <div className="container">
            <p className="eyebrow">04 — EL PROCESO</p>

            <div className="section-heading">
              <h2>
                De tu clóset a<br/>
                <em>una nueva historia.</em>
              </h2>
              <p>Un proceso compartido en el que tu prenda es la protagonista.</p>
            </div>

            <figure className="process-film">
              <img
                src="/ryclot-process.gif"
                alt="Proceso de transformación de una chaqueta de tela vaquera en un bolso RYCLOT: selección, corte, costura y acabado."
                loading="lazy"
              />
              <figcaption>
                DE UNA PRENDA A UNA NUEVA HISTORIA · PROCESO ILUSTRATIVO
              </figcaption>
            </figure>

            <div className="process-grid">
              {[
                ['01', 'ELIGE TU PRENDA', 'Selecciona la prenda que quieres transformar.'],
                ['02', 'ENVÍANOS UNA FOTO', 'Envíanos fotografías para evaluar el material.'],
                ['03', 'PERSONALIZA TU BOLSO', 'Elige el tamaño y el tipo de asas.'],
                ['04', 'APRUEBA EL DISEÑO', 'Recibe la confirmación, la propuesta, el precio y el tiempo estimado.'],
                ['05', 'LLEVA TU HISTORIA', 'Recibe tu bolso personalizado.']
              ].map(([n, t, d]) =>
                <article className="process-item" key={n}>
                  <span>{n}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </article>
              )}
            </div>
          </div>
        </section>

        <section className="manifesto">
          <div className="container">
            <p className="eyebrow">DISEÑADO PARA TRANSFORMARSE</p>
            <h2>
              Tu prenda,<br/>
              <em>tu historia,</em><br/>
              tu RYCLOT.
            </h2>
            <span className="manifesto-mark">
              DISEÑO CIRCULAR · CALI, COLOMBIA
            </span>
          </div>
        </section>

        <section className="contact section-pad" id="contacto">
          <div className="container contact-grid">
            <div>
              <p className="eyebrow">05 — HABLEMOS</p>
              <h2>Tu próxima historia comienza aquí.</h2>
              <p>
                ¿Tienes una prenda que merece una nueva oportunidad? Cuéntanos cuál es y exploremos juntos sus posibilidades.
              </p>
              <a
                className="button"
                href={waUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={16}/>
                ESCRÍBENOS POR WHATSAPP
                <ArrowRight size={15}/>
              </a>
            </div>

            <div className="contact-art">
              <span>RYCLOT / TALLER</span>
              <p>
                Una historia,<br/>
                <em>una nueva forma</em><br/>
                de llevarla.
              </p>
              <small>CALI, COLOMBIA · DISEÑO CIRCULAR CONTEMPORÁNEO</small>
              <Leaf className="contact-leaf" size={52}/>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="footer-main">
            <div>
              <a className="wordmark footer-logo" href="#inicio">RYCLOT</a>
              <p>Tu prenda, tu historia, tu RYCLOT.</p>
            </div>

            <div>
              <h4>EXPLORA</h4>
              <a href="#marca">La marca</a>
              <a href="#coleccion">Colección</a>
              <a href="#personaliza">Personaliza</a>
            </div>

            <div>
              <h4>CONTÁCTANOS</h4>
              <a href="#contacto">WhatsApp</a>
              <button onClick={() => notify('El enlace de Instagram estará disponible próximamente.')}>
                Instagram <Instagram size={13}/>
              </button>
              <span>Cali, Colombia</span>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 RYCLOT — DISEÑO CIRCULAR CONTEMPORÁNEO</span>
            <span>HECHO CON PROPÓSITO <Leaf size={13}/></span>
          </div>
        </div>
      </footer>

      {detail &&
        <div className="modal-backdrop" onClick={() => setDetail(null)}>
          <div className="product-modal" onClick={e => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setDetail(null)}
              aria-label="Cerrar"
            >
              <X/>
            </button>

            <div className="modal-art">
              <BagArt size={detail} handle="FRUNCIDA"/>
            </div>

            <div className="modal-copy">
              <p className="eyebrow">RYCLOT / COLECCIÓN DE BOLSOS</p>
              <h2>
                {detail === 'PEQUENA' ? 'PEQUEÑA' : detail === 'DIARIA' ? 'DIARIA' : 'GRANDE'}
              </h2>
              <p className="modal-dim">
                {products[detail].dimensions} CM · ANCHO × ALTO × PROFUNDIDAD
              </p>
              <p>{products[detail].desc}</p>

              <ul>
                {products[detail].features.map(f =>
                  <li key={f}>{f}</li>
                )}
                <li>Asa principal clásica o fruncida en tela vaquera</li>
                <li>Tiras laterales opcionales, con costo adicional por confirmar</li>
              </ul>

              <button
                className="button"
                onClick={() => {
                  setSize(detail);
                  setDetail(null);
                  document.querySelector('#personaliza').scrollIntoView({ behavior: 'smooth' });
                }}
              >
                PERSONALIZAR ESTE BOLSO <ArrowRight size={15}/>
              </button>
            </div>
          </div>
        </div>
      }

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}

function ArrowUpRightIcon() {
  return <ArrowDownRight size={15} className="rotate-icon"/>;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App/>
  </React.StrictMode>
);
