'use client';

import { useEffect, useId, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import TrackedLeadLink from '@/app/components/TrackedLeadLink';
import { appendAdsAttributionToFormData } from '@/app/lib/adsAttribution';
import { markLeadSent } from '@/app/lib/leadSession';
import { newFolio, sendLead } from '@/app/lib/sendLead';
import { PHONE_DISPLAY, PHONE_HREF, RESPONSE, whatsappHref } from '../_lib/content';

type Status = 'idle' | 'loading' | 'error';
type Choice = { label: string; value: string };

// Las mismas preguntas que el formulario de la landing principal, contestadas con
// un toque. Las opciones de sitio son las que los prospectos nombran: planta, nave,
// bodega, patio, obra y oficinas.
const SITES: Choice[] = [
  { label: 'Planta', value: 'industria' },
  { label: 'Nave', value: 'nave' },
  { label: 'Bodega o CEDIS', value: 'bodega' },
  { label: 'Patio', value: 'patio' },
  { label: 'Obra', value: 'obra' },
  { label: 'Oficinas', value: 'corporativo' },
  { label: 'Otro', value: 'otro' },
];
const POSTS: Choice[] = [
  { label: '1', value: '1 puesto' },
  { label: '2 a 3', value: '2 a 3 puestos' },
  { label: '4 o más', value: '4 o más puestos' },
  { label: 'No lo sé aún', value: 'No lo sé aún' },
];
const STARTS: Choice[] = [
  { label: 'Lo antes posible', value: 'Lo antes posible' },
  { label: 'Este mes', value: 'Este mes' },
  { label: 'En 1 a 3 meses', value: 'En 1 a 3 meses' },
  { label: 'Solo comparo', value: 'Solo estoy comparando' },
];

const labelOf = (list: Choice[], value: string) => list.find((item) => item.value === value)?.label ?? value;

/** Separa el número de su extensión. Acepta lada, 01, 044, 045 y +52, y si hay dos números toma el primero. */
const parsePhone = (value: string) => {
  const first = value.split(/[/,;]|\s[oy]\s/i)[0];
  const [main, ...rest] = first.split(/ext(?:ensi[oó]n)?\.?|x|#/i);
  return {
    number: main.replace(/\D/g, '').replace(/^(?:52)?(?:1|01|044|045)?(?=\d{10}$)/, ''),
    extension: rest.join('').replace(/\D/g, ''),
  };
};

const isPhone = (number: string) => /^\d{10}$/.test(number) && !/^(\d)\1{9}$/.test(number) && number !== '1234567890';

/**
 * Manda la solicitud por dos caminos (sendLead) y a la misma página de gracias que
 * la landing principal, para que la conversión de Google Ads no cambie. Si ninguno
 * contesta en 12 segundos, ofrece el mismo mensaje por WhatsApp y el teléfono.
 * Sin JavaScript el formulario se envía directo a Formspree.
 */
export default function QuoteForm({
  landing,
  heading,
  initialSite,
  pickedAt = 0,
}: {
  landing: string;
  heading: string;
  initialSite?: string;
  /** Cambia cada vez que se abre el panel, para tomar el sitio elegido sin borrar lo demás. */
  pickedAt?: number;
}) {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [site, setSite] = useState(initialSite ?? '');
  const [posts, setPosts] = useState('');
  const [start, setStart] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [fallback, setFallback] = useState('');
  const folio = useRef('');
  const byPointer = useRef(false);

  const ready = Boolean(site && posts && start);

  useEffect(() => {
    if (pickedAt && initialSite) setSite(initialSite);
  }, [pickedAt, initialSite]);

  // Al volver con el botón atrás desde gracias, el navegador revive la página como
  // estaba, con el botón en "Enviando". Se libera para que pueda usarse otra vez.
  useEffect(() => {
    // Con JavaScript los avisos son los nuestros. Sin él, valida el navegador.
    if (form.current) form.current.noValidate = true;
    const onShow = (event: PageTransitionEvent) => {
      if (event.persisted) setStatus('idle');
    };
    window.addEventListener('pageshow', onShow);
    return () => window.removeEventListener('pageshow', onShow);
  }, []);

  // Avanza solo al tocar con el dedo o el mouse. Con las flechas del teclado la
  // persona todavía está recorriendo las opciones.
  const pick = (set: (value: string) => void, value: string, others: string[]) => {
    set(value);
    if (byPointer.current && others.every(Boolean)) window.setTimeout(() => goTo(2), 260);
    byPointer.current = false;
  };

  const goTo = (next: 1 | 2) => {
    setStep(next);
    window.setTimeout(() => {
      const first = form.current?.querySelector<HTMLElement>(
        next === 2 ? 'input[name="nombre"]' : 'input[type="radio"]',
      );
      first?.focus({ preventScroll: true });
    }, 60);
  };

  const validate = (data: FormData) => {
    const found: Record<string, string> = {};
    if (!String(data.get('nombre') || '').trim()) found.nombre = 'Escriba su nombre';
    if (!String(data.get('empresa') || '').trim()) found.empresa = 'Escriba el nombre de la empresa';
    if (!isPhone(parsePhone(String(data.get('telefono') || '')).number))
      found.telefono = 'Escriba los 10 dígitos del teléfono';
    const mail = String(data.get('email') || '').trim();
    if (mail && !/^\S+@\S+\.\S{2,}$/.test(mail)) found.email = 'Revise el correo';
    return found;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'loading') return;
    if (!ready) {
      setStep(1);
      return;
    }

    const data = new FormData(event.currentTarget);
    const found = validate(data);
    setErrors(found);
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    setStatus('loading');
    const { number, extension } = parsePhone(String(data.get('telefono')));
    const phone = extension ? `${number} ext ${extension}` : number;
    folio.current = folio.current || newFolio();
    data.set('telefono', number);
    if (extension) data.set('extension', extension);
    data.set('folio', folio.current);
    data.set('_subject', `Cotización web: ${data.get('empresa')} (${landing}) folio ${folio.current}`);
    appendAdsAttributionToFormData(data);

    const summary =
      `Soy ${data.get('nombre')} de ${data.get('empresa')}. ` +
      `Sitio: ${labelOf(SITES, site)}. Puestos: ${posts}. Inicio: ${start}. Teléfono: ${phone}. Folio ${folio.current}.`;

    try {
      const ways = await sendLead(data);
      const w = window as Window & { dataLayer?: Array<Record<string, unknown>> };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ event: 'tsc_lead_form_success', lead_channel: 'form', lead_landing: landing });
      markLeadSent(summary, ways);
      window.location.href = '/thankyou.html';
    } catch {
      setFallback(`Hola, quiero una cotización de guardias. ${summary}`);
      setStatus('error');
    }
  };

  // El enlace visible no lleva datos de la persona: las etiquetas de medición leen
  // las direcciones. El mensaje completo se abre al tocar.
  const openFallback = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.open(whatsappHref(fallback), '_blank', 'noopener');
  };

  const group = (
    legend: string,
    name: string,
    options: Choice[],
    value: string,
    set: (value: string) => void,
    others: string[],
  ) => (
    <fieldset className="aud-chips">
      <legend>{legend}</legend>
      <div>
        {options.map((option) => (
          <label
            key={option.value}
            className={value === option.value ? 'on' : undefined}
            onPointerDown={() => {
              byPointer.current = true;
            }}
            onKeyDown={() => {
              byPointer.current = false;
            }}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => pick(set, option.value, others)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );

  const field = (name: string, label: string, props: Record<string, unknown>) => (
    <label className="aud-field">
      <span>{label}</span>
      <input
        name={name}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${id}-${name}` : undefined}
        onChange={() => errors[name] && setErrors((prev) => ({ ...prev, [name]: '' }))}
        {...props}
      />
      {errors[name] && (
        <em id={`${id}-${name}`} role="alert">
          {errors[name]}
        </em>
      )}
    </label>
  );

  return (
    <form
      ref={form}
      className="aud-form"
      action="https://formspree.io/f/xnnvdqdo"
      method="POST"
      onSubmit={handleSubmit}
      data-step={step}
    >
      <div className="aud-form-head">
        <h3>{heading}</h3>
        <p className="aud-mono" aria-live="polite">
          Paso {step} de 2
        </p>
      </div>
      <div className="aud-form-bar" aria-hidden="true">
        <i style={{ transform: `scaleX(${step === 2 ? 1 : (Number(!!site) + Number(!!posts) + Number(!!start)) / 6})` }} />
      </div>

      <input type="hidden" name="landing" value={landing} />
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="aud-sr" aria-hidden="true" />

      <div className="aud-form-step" data-n="1" data-off={step !== 1 ? '' : undefined}>
        {group('¿Qué hay que cuidar?', 'servicio', SITES, site, setSite, [posts, start])}
        {group('¿Cuántos puestos?', 'puestos', POSTS, posts, setPosts, [site, start])}
        {group('¿Para cuándo?', 'arranque', STARTS, start, setStart, [site, posts])}
        <button
          type="button"
          className="aud-btn aud-btn-red aud-form-send aud-form-next"
          disabled={!ready}
          onClick={() => goTo(2)}
        >
          {ready ? 'Continuar' : 'Toque una opción de cada una'}
        </button>
      </div>

      <div className="aud-form-step" data-n="2" data-off={step !== 2 ? '' : undefined}>
        <div className="aud-form-grid">
          {field('nombre', 'Nombre', { type: 'text', autoComplete: 'name', required: true })}
          {field('empresa', 'Empresa', { type: 'text', autoComplete: 'organization' })}
          {field('telefono', 'Teléfono, con lada', {
            type: 'tel',
            inputMode: 'tel',
            autoComplete: 'tel-national',
            required: true,
          })}
          {field('email', 'Correo, si la quiere por escrito', { type: 'email', inputMode: 'email', autoComplete: 'email' })}
        </div>
        <details className="aud-form-more">
          <summary>Agregar un detalle</summary>
          <label className="aud-field">
            <span>Municipio, turnos o lo que deba saber</span>
            <textarea name="comentarios" rows={2} />
          </label>
        </details>

        <div className="aud-form-actions">
          <button type="button" className="aud-form-back" onClick={() => goTo(1)}>
            Atrás
          </button>
          <button type="submit" className="aud-btn aud-btn-red aud-form-send" disabled={status === 'loading'}>
            {status === 'loading' ? 'Enviando' : 'Enviar solicitud'}
          </button>
        </div>
      </div>

      {status === 'error' && (
        <div className="aud-form-error" role="alert">
          <p>No se pudo enviar. Sus datos no se perdieron, elija cómo mandarlos:</p>
          <p>
            <TrackedLeadLink
              channel="whatsapp"
              placement="aud_error"
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={openFallback}
            >
              Mandarlos por WhatsApp
            </TrackedLeadLink>{' '}
            o llamar al{' '}
            <TrackedLeadLink channel="phone" placement="aud_error" href={PHONE_HREF}>
              {PHONE_DISPLAY}
            </TrackedLeadLink>
          </p>
        </div>
      )}

      <p className="aud-form-note">
        {RESPONSE} Sus datos se usan para responder esta solicitud y para medir nuestros anuncios,
        según el <a href="/aviso-privacidad">aviso de privacidad</a>.
      </p>
    </form>
  );
}
