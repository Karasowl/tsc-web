import { Saira_Condensed, Hanken_Grotesk, IBM_Plex_Mono } from 'next/font/google';
import './auditadas.css';

// Tipografías del sistema de diseño de TSC, las mismas del video "Las 168 horas".
const display = Saira_Condensed({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--aud-display',
  display: 'swap',
});

const body = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--aud-body',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--aud-mono',
  display: 'swap',
});

export default function AuditadasLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`aud ${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      {/* Sin JavaScript todo se ve en su estado final. Con JavaScript, las fichas
          arrancan apagadas y voltean al entrar a la pantalla. */}
      <script dangerouslySetInnerHTML={{ __html: "document.currentScript.parentElement.dataset.js='1'" }} />
      {children}
    </div>
  );
}
