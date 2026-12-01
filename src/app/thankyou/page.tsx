// src/app/thankyou/page.tsx

import type { Metadata } from 'next';
import { FaCheckCircle, FaWhatsapp, FaHome } from 'react-icons/fa';
import ThankYouWhatsApp from '@/app/components/ThankYouWhatsApp';

export const metadata: Metadata = {
  title: 'Solicitud recibida | TSC Seguridad Privada',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white flex items-center justify-center px-6">
      <div className="max-w-2xl w-full text-center space-y-8">

        {/* Icono de éxito */}
        <div className="flex justify-center">
          <div className="bg-green-500/10 ring-1 ring-green-500/30 rounded-full p-8">
            <FaCheckCircle className="text-green-500 text-6xl" />
          </div>
        </div>

        {/* Título */}
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          ¡Gracias por contactarnos!
        </h1>

        {/* Descripción */}
        <div className="space-y-4">
          <p className="text-xl text-gray-300">
            Recibimos su solicitud.
          </p>
          <p className="text-lg text-gray-400">
            Un asesor de <span className="text-red-500 font-semibold">TSC Seguridad Privada</span> le llama a más tardar el siguiente día hábil.
          </p>
        </div>

        {/* WhatsApp, con los datos que la persona escribió */}
        <ThankYouWhatsApp className="inline-flex items-center gap-3 bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-6 rounded-lg transition-colors">
          <FaWhatsapp className="text-2xl" />
          Mandarla por WhatsApp
        </ThankYouWhatsApp>

        {/* Botones de acción */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          {/* Enlace normal, para que el inicio cargue sus etiquetas. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-red-700 hover:bg-red-800 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            <FaHome />
            Volver al inicio
          </a>
        </div>
      </div>
    </main>
  );
}
