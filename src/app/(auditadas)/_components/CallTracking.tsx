'use client';

import { useEffect } from 'react';
import { PHONE_DISPLAY } from '../_lib/content';

/**
 * Llamadas desde la página, por dos caminos:
 * - Google entrega un número de desvío a quien llega de un anuncio y cuenta la
 *   llamada si dura 60 segundos o más ("Landing - Llamada desde la página"). Si no
 *   entrega número, la página se queda con el de TSC.
 * - El toque al teléfono se mide aparte como conversión secundaria ("Landing - Toque
 *   al teléfono"). No cuenta para la puja, sirve para saber que alguien quiso llamar.
 */
const CALL = 'AW-16807487438/SfkkCKC1370dEM7Pt84-';
const TAP = 'AW-16807487438/GC61CJ6f5r0dEM7Pt84-';

export default function CallTracking() {
  useEffect(() => {
    const w = window as unknown as { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    // gtag exige el objeto "arguments" tal cual, no un arreglo.
    const gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    } as (...args: unknown[]) => void;

    gtag('config', CALL, {
      phone_conversion_number: PHONE_DISPLAY,
      phone_conversion_callback: (formatted: string, mobile: string) => {
        if (!formatted || !mobile) return;
        document.querySelectorAll<HTMLAnchorElement>('.aud a[href^="tel:"]').forEach((a) => {
          a.href = `tel:${mobile}`;
          a.querySelectorAll('span').forEach((span) => {
            if (span.textContent?.includes(PHONE_DISPLAY))
              span.textContent = span.textContent.replace(PHONE_DISPLAY, formatted);
          });
          if (!a.querySelector('span') && a.textContent?.trim() === PHONE_DISPLAY) a.textContent = formatted;
          if (a.getAttribute('aria-label')) a.setAttribute('aria-label', `Llamar al ${formatted}`);
        });
      },
    });

    const onTap = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest('a[href^="tel:"]')) gtag('event', 'conversion', { send_to: TAP });
    };
    document.addEventListener('click', onTap);
    return () => document.removeEventListener('click', onTap);
  }, []);
  return null;
}
