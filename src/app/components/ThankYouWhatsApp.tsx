"use client";

import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import TrackedLeadLink from '@/app/components/TrackedLeadLink';
import { readLeadSummary, readLeadWays } from '@/app/lib/leadSession';

const BASE = 'https://api.whatsapp.com/send/?phone=5217291068887&text=';
const GENERIC = 'Hola, acabo de enviar el formulario de su página y quiero seguir por aquí.';

/**
 * WhatsApp de la página de gracias. Si la persona viene de llenar el formulario,
 * el mensaje lleva sus datos, así la solicitud llega por otro camino. Los datos se
 * ponen al tocar y no en la dirección del enlace, que las etiquetas de medición leen.
 * Cuando el formulario llegó por una sola vía, se pide mandarla también por aquí.
 */
export default function ThankYouWhatsApp({ className, children }: { className: string; children: ReactNode }) {
  const [oneWay, setOneWay] = useState(false);

  useEffect(() => {
    setOneWay(readLeadWays() === 1 && Boolean(readLeadSummary()));
  }, []);

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const summary = readLeadSummary();
    if (!summary) return;
    event.preventDefault();
    window.open(
      BASE + encodeURIComponent(`Hola, acabo de enviar el formulario de su página. ${summary}`),
      '_blank',
      'noopener',
    );
  };

  return (
    <div className="bg-gray-800/50 ring-1 ring-white/10 rounded-xl p-6">
      <h2 className="text-lg font-semibold mb-3">{oneWay ? 'Un paso más para asegurarla' : '¿Le urge?'}</h2>
      <p className="text-gray-300 mb-4">
        {oneWay
          ? 'Para asegurar que nos llegue, mándela también por WhatsApp. El mensaje ya lleva sus datos.'
          : 'Mándenos su solicitud también por WhatsApp.'}
      </p>
      <TrackedLeadLink
        channel="whatsapp"
        placement="thankyou_whatsapp"
        href={BASE + encodeURIComponent(GENERIC)}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onClick={onClick}
      >
        {children}
      </TrackedLeadLink>
    </div>
  );
}
