import Image from 'next/image';
import type { CSSProperties } from 'react';
import TrackedLeadLink from '@/app/components/TrackedLeadLink';
import {
  AUDIENCES,
  BOARD_CELLS,
  BOARD_PHRASES,
  INCLUDED,
  PERMITS,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICES,
  STEPS,
  faqFor,
  whatsappHref,
  type Variant,
} from '../_lib/content';
import CallTracking from './CallTracking';
import ExpedienteWall from './ExpedienteWall';
import Motion from './Motion';
import QuoteForm from './QuoteForm';
import QuoteSheet from './QuoteSheet';

const DAYS = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'];
const ORIGIN = { row: 6, col: 3 }; // Domingo 03:00, la hora que sigue el video.

const Phone = ({
  placement,
  className,
  short = false,
}: {
  placement: string;
  className: string;
  short?: boolean;
}) => (
  <TrackedLeadLink
    channel="phone"
    placement={placement}
    href={PHONE_HREF}
    className={className}
    aria-label={`Llamar al ${PHONE_DISPLAY}`}
  >
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02L6.6 10.8Z"
        fill="currentColor"
      />
    </svg>
    <span>{short ? 'Llamar' : `Llamar ${PHONE_DISPLAY}`}</span>
  </TrackedLeadLink>
);

const WhatsApp = ({
  placement,
  className,
  text,
}: {
  placement: string;
  className: string;
  text: string;
}) => (
  <TrackedLeadLink
    channel="whatsapp"
    placement={placement}
    href={whatsappHref(text)}
    target="_blank"
    rel="noopener noreferrer"
    className={className}
  >
    <svg viewBox="0 0 448 512" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"
      />
    </svg>
    <span>WhatsApp</span>
  </TrackedLeadLink>
);

export default function Landing({ variant }: { variant: Variant }) {
  const firstPhrase = BOARD_PHRASES[0].padEnd(BOARD_CELLS, ' ').split('');
  const faq = faqFor(variant);
  const waText = `Hola, quiero cotizar guardias para mi empresa. (Ref. ${variant.ref})`;

  const permits = (
    <section className="aud-paper" id="permisos">
      <h2 className="aud-h2">
        Verifique nuestros <span className="aud-red-ink">permisos</span>
      </h2>
      <p>
        La autorización federal se consulta en línea. Del permiso estatal y del REPSE le mandamos
        copia con su cotización.
      </p>
      <ul className="aud-permits" data-in>
        {PERMITS.map((item, i) => (
          <li key={item.name} style={{ '--i': i } as CSSProperties}>
            <h3>{item.name}</h3>
            <p className="aud-permits-num">{item.number}</p>
            <p>{item.until}</p>
            {item.href && (
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {item.link}
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <>
      <Motion />
      <CallTracking />

      <header className="aud-top">
        <Image
          src="/img/auditadas/tsc-marca.png"
          alt="TSC Private Security Consulting"
          width={224}
          height={240}
          priority
          unoptimized
          className="aud-logo"
        />
        <div className="aud-top-right">
          <Phone placement={`aud_${variant.key}_top`} className="aud-top-phone" />
          <a href="#cotizacion" data-quote className="aud-btn aud-btn-red aud-top-cta">
            Cotizar
          </a>
        </div>
      </header>

      <main>
        {/* ── Encabezado ── */}
        <section className="aud-hero">
          <div className="aud-hero-photo">
            <Image
              src="/img/auditadas/guardias-porton.webp"
              alt="Tres guardias de TSC frente al portón de una instalación"
              fill
              priority
              sizes="(max-width: 860px) 100vw, 62vw"
            />
          </div>

          <div className="aud-hero-copy">
            <h1 className="aud-h1">
              {variant.h1.before} <span className="aud-red">{variant.h1.red}</span>
              {variant.h1.after ? ` ${variant.h1.after}` : ''}
            </h1>

            <div className="aud-board-wrap">
              <p className="aud-mono">Su auditor va a pedir</p>
              <div className="aud-board" data-board aria-hidden="true">
                {firstPhrase.map((char, i) => (
                  <span key={i} data-cell className={`aud-cell${char === ' ' ? ' blank' : ''}`}>
                    {char === ' ' ? '' : char}
                  </span>
                ))}
              </div>
              <p className="aud-sr">
                Contrato firmado, SUA del mes, REPSE vigente, alta en el IMSS, ficha del guardia,
                permiso federal y bitácora al día.
              </p>
            </div>

            <p className="aud-lead">{variant.lead}</p>

            <div className="aud-cta">
              <a href="#cotizacion" data-quote className="aud-btn aud-btn-red">
                Solicitar cotización
              </a>
              <Phone placement={`aud_${variant.key}_hero`} className="aud-btn aud-btn-line" />
              <WhatsApp placement={`aud_${variant.key}_hero`} className="aud-btn aud-btn-line aud-btn-wa" text={waText} />
            </div>
          </div>
        </section>

        {/* ── Cinta de permisos ── */}
        <section className="aud-creds" aria-label="Permisos y registros de TSC">
          <dl>
            <div>
              <dt>REPSE</dt>
              <dd>ARR54000/2026</dd>
            </div>
            <div>
              <dt>Autorización federal</dt>
              <dd>DGSP/453-25/5516</dd>
            </div>
            <div>
              <dt>Permiso estatal</dt>
              <dd>SS/108/25-06/II-SP-RA</dd>
            </div>
            <div>
              <dt>Comercio exterior</dt>
              <dd>Lineamientos C-TPAT y OEA</dd>
            </div>
          </dl>
        </section>

        {variant.key === 'formalidad' && permits}

        {/* ── Qué incluye un puesto, solo en la página de intramuros ── */}
        {variant.key === 'intramuros' && (
          <section className="aud-sec aud-incl">
            <div className="aud-sec-head">
              <h2 className="aud-h2">
                Qué incluye su puesto de guardias <span className="aud-red">intramuros</span>
              </h2>
            </div>
            <dl className="aud-incl-grid" data-in>
              {INCLUDED.map((item, i) => (
                <div key={item.title} style={{ '--i': i } as CSSProperties}>
                  <dt>{item.title}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* ── Qué cuidamos ── */}
        <section className="aud-sec aud-serv" id="servicios">
          <div className="aud-sec-head">
            <h2 className="aud-h2">
              Guardias 24/7 donde los <span className="aud-red">necesita</span>
            </h2>
            <p className="aud-sub">
              Servicio de vigilancia y guardias de seguridad privada. Toque su tipo de sitio y pida la
              cotización. Son dos pasos.
            </p>
          </div>
          <ul className="aud-serv-grid" data-in>
            {SERVICES.map((item, i) => (
              <li key={item.title} style={{ '--i': i } as CSSProperties}>
                <a href="#cotizacion" data-quote data-servicio={item.servicio}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span>Cotizar</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ── El muro del expediente ── */}
        <section className="aud-sec" id="expediente">
          <div className="aud-sec-head">
            <h2 className="aud-h2">
              Haga de auditor. Pida un papel <span className="aud-red">al azar</span>
            </h2>
            <p className="aud-sub">
              Así se revisa a un proveedor de seguridad. Nadie avisa cuál papel va a pedir. Toque
              cualquier ficha y vea quién lo pide y qué le entrega TSC.
            </p>
          </div>
          <ExpedienteWall />
        </section>

        {/* ── La cinta de registro ── */}
        <section className="aud-sec aud-proof">
          <div className="aud-proof-copy">
            <h2 className="aud-h2">
              Un lunes llegó la Secretaría del <span className="aud-red">Trabajo</span>
            </h2>
            <p className="aud-sub">
              Fue a la planta de un cliente industrial de TSC y pidió la documentación de sus
              proveedores. La de seguridad le llegó en quince minutos.
            </p>
          </div>

          <div className="aud-tape" data-in>
            <p className="aud-tape-head">Septiembre de 2026 · Planta industrial, cliente de TSC</p>
            <ol>
              <li>
                <time>12:01</time>
                <span>La autoridad está en la planta y pide la documentación de agosto</span>
              </li>
              <li>
                <time>12:16</time>
                <span>TSC envía el SUA</span>
              </li>
              <li className="aud-tape-result">
                <time>18:02</time>
                <span>Resultado para TSC: sin hallazgos</span>
              </li>
            </ol>
          </div>

          <ul className="aud-stats" data-in>
            <li>
              <p className="aud-stat-num">
                15<small>min</small>
              </p>
              <div className="aud-ticks" aria-hidden="true">
                {Array.from({ length: 60 }, (_, i) => (
                  <i key={i} className={i < 15 ? 'on' : ''} style={{ '--i': i } as CSSProperties} />
                ))}
              </div>
              <p className="aud-stat-label">
                tardó en llegar el papel que pidió la autoridad
              </p>
            </li>
            <li>
              <p className="aud-stat-num">
                97<small>%</small>
              </p>
              <div className="aud-ticks" aria-hidden="true">
                {Array.from({ length: 100 }, (_, i) => (
                  <i key={i} className={i < 97 ? 'on' : ''} style={{ '--i': i } as CSSProperties} />
                ))}
              </div>
              <p className="aud-stat-label">
                en la evaluación de proveedores de un cliente industrial, primer semestre de 2026
              </p>
            </li>
            <li>
              <p className="aud-stat-num">0</p>
              <div className="aud-ticks aud-ticks-wide" aria-hidden="true">
                {Array.from({ length: 10 }, (_, i) => (
                  <i key={i} style={{ '--i': i * 6 } as CSSProperties} />
                ))}
              </div>
              <p className="aud-stat-label">
                hallazgos para TSC en esa visita de la Secretaría del Trabajo
              </p>
            </li>
          </ul>
        </section>

        {/* ── Banda de foto ── */}
        <section className="aud-band">
          <Image
            src="/img/auditadas/guardia-radio-planta.webp"
            alt="Guardia de TSC con radio junto a la cerca de una planta"
            fill
            sizes="100vw"
          />
          <p className="aud-band-text">
            Cuando falta un papel del guardia, la observación es para{' '}
            <span className="aud-red">su empresa</span>
          </p>
        </section>

        {/* ── Cuándo llega cada papel ── */}
        <section className="aud-sec">
          <div className="aud-sec-head">
            <h2 className="aud-h2">
              Los papeles llegan <span className="aud-red">sin pedirlos</span>
            </h2>
          </div>
          <ol className="aud-steps" data-in>
            {STEPS.map((step) => (
              <li key={step.when}>
                <h3>{step.when}</h3>
                <p>{step.what}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Para quién ── */}
        <section className="aud-sec">
          <div className="aud-sec-head">
            <h2 className="aud-h2">
              Para quien tiene que <span className="aud-red">responder</span> por su proveedor
            </h2>
            <p className="aud-sub">
              Usted eligió al proveedor de seguridad y usted responde por él ante su dirección, su
              cliente o la autoridad.
            </p>
          </div>
          <div className="aud-aud">
            {AUDIENCES.map((item) => (
              <article key={item.title}>
                <div className="aud-aud-img">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 860px) 100vw, 40vw"
                    className={item.color ? 'aud-color' : undefined}
                    style={{ objectPosition: item.position }}
                  />
                </div>
                <div className="aud-aud-text">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── El muro de las 168 horas ── */}
        <section className="aud-sec aud-week">
          <div className="aud-sec-head">
            <h2 className="aud-h2">
              Desde 2027 también se auditan <span className="aud-red">las horas</span>
            </h2>
            <p className="aud-sub">
              Cada entrada y cada salida de su guardia quedará registrada. La jornada legal baja a
              46 horas por semana en 2027 y llega a 40 en 2030. Pregunte a su proveedor cómo va a
              cubrir y a registrar las horas de su puesto.
            </p>
          </div>

          <div className="aud-hours-wrap">
            <div className="aud-hours" data-in aria-hidden="true">
              <span />
              {Array.from({ length: 24 }, (_, col) => (
                <span key={col} className="aud-hours-col">
                  {col % 3 === 0 ? String(col).padStart(2, '0') : ''}
                </span>
              ))}
              {DAYS.map((day, row) => [
                <span key={day} className="aud-hours-day">
                  {day}
                </span>,
                ...Array.from({ length: 24 }, (_, col) => {
                  const isOrigin = row === ORIGIN.row && col === ORIGIN.col;
                  const delay = Math.round(Math.hypot(col - ORIGIN.col, (row - ORIGIN.row) * 1.6) * 34);
                  return (
                    <i
                      key={`${day}-${col}`}
                      className={isOrigin ? 'origin' : undefined}
                      style={{ '--d': delay } as CSSProperties}
                    />
                  );
                }),
              ])}
            </div>
            <p className="aud-hours-note">
              Las 168 horas de una semana en un puesto de 24 horas. En la cotización le decimos
              cuántos guardias hacen falta para cubrirlas.
            </p>
          </div>
        </section>

        {/* ── Permisos que se pueden consultar ── */}
        {variant.key !== 'formalidad' && permits}

        {/* ── Zona y formulario ── */}
        <section className="aud-sec aud-close" id="cotizacion">
          <div className="aud-close-copy">
            <h2 className="aud-h2">
              Guardias intramuros en <span className="aud-red">{variant.zoneLine}</span>
            </h2>
            <ul className="aud-zones" data-in>
              {variant.zones.map((zone, i) => (
                <li key={zone.name} style={{ '--i': i } as CSSProperties}>
                  <span>{zone.name}</span>
                  <small>{zone.region}</small>
                </li>
              ))}
            </ul>
            <p className="aud-sub">{variant.zoneNote}</p>
          </div>
          <QuoteForm landing={variant.path} heading={variant.formHeading} />
        </section>

        {/* ── Preguntas ── */}
        <section className="aud-sec aud-faq" id="preguntas">
          <div className="aud-sec-head">
            <h2 className="aud-h2">Lo que nos preguntan antes de contratar</h2>
          </div>
          <div className="aud-faq-list">
            {faq.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── Mundo rojo ── */}
        <section className="aud-redworld">
          <h2>¿Cuándo es su próxima auditoría?</h2>
          <div className="aud-cta">
            <a href="#cotizacion" data-quote className="aud-btn aud-btn-paper">
              Solicitar cotización
            </a>
            <Phone placement={`aud_${variant.key}_cierre`} className="aud-btn aud-btn-line" />
          </div>
        </section>
      </main>

      <footer className="aud-foot">
        <Image src="/img/auditadas/tsc-marca.png" alt="TSC Private Security Consulting" width={224} height={240} unoptimized />
        <p>
          TSC Private Security Consulting, S.A. de C.V. Blvd. Miguel Alemán 307, local 10, San Mateo
          Otzacatipan, 50220 Toluca, Estado de México. REPSE ARR54000/2026. Autorización federal
          DGSP/453-25/5516.
        </p>
        <p className="aud-foot-links">
          <TrackedLeadLink channel="phone" placement={`aud_${variant.key}_pie`} href={PHONE_HREF}>
            {PHONE_DISPLAY}
          </TrackedLeadLink>
          <a href="/aviso-privacidad">Aviso de privacidad</a>
        </p>
      </footer>

      <nav className="aud-sticky" aria-label="Contacto rápido">
        <Phone placement={`aud_${variant.key}_barra`} className="aud-btn aud-btn-line" short />
        <WhatsApp placement={`aud_${variant.key}_barra`} className="aud-btn aud-btn-line" text={waText} />
        <a href="#cotizacion" data-quote className="aud-btn aud-btn-red">
          Cotizar
        </a>
      </nav>

      <QuoteSheet landing={variant.path} heading={variant.formHeading} />
    </>
  );
}
