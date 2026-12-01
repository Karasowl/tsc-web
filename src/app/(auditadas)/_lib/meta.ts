import type { Metadata } from 'next';
import type { Variant } from './content';

const SITE = 'https://guardias.tscseguridadprivada.com.mx';

// Estas páginas son destino de anuncios. Van sin indexar para no competir en
// el buscador con la página principal. El robot de Google Ads las lee igual.
export const metaFor = (variant: Variant): Metadata => ({
  title: variant.metaTitle,
  description: variant.metaDescription,
  alternates: { canonical: `${SITE}${variant.path}` },
  robots: { index: false, follow: true },
  openGraph: {
    title: variant.metaTitle,
    description: variant.metaDescription,
    url: `${SITE}${variant.path}`,
    siteName: 'TSC Seguridad Privada',
    locale: 'es_MX',
    type: 'website',
  },
});
