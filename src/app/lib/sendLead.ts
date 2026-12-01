// Manda la solicitud por dos caminos al mismo tiempo: Formspree y el correo de
// TSC (/api/lead). Basta con que llegue por uno. El folio va en los dos, para
// reconocer el duplicado y para ver si alguno dejó de entregar.

const FORMSPREE = 'https://formspree.io/f/xnnvdqdo';
// A Formspree va lo que escribió la persona, la palabra, la campaña y el resumen del
// anuncio. Los identificadores largos de Google y la ruta de llegada viajan solo por
// /api/lead: en 2026 casi todo lo que Formspree no entregó venía de anuncio.
const ONLY_API = /^(ads_(?!keyword$|campaign_id$)|landing_)/;
const TIMEOUT_MS = 12000;
const GRACE_MS = 4000;

export const newFolio = () => Math.random().toString(36).slice(2, 8).toUpperCase();

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

/**
 * Devuelve por cuántas vías contestaron bien (1 o 2). Si ninguna contesta en 12
 * segundos, falla. Un "ok" de una vía no tapa la falla de la otra: cuando solo llega
 * una, la página de gracias pide mandarla también por WhatsApp.
 */
export const sendLead = async (data: FormData): Promise<number> => {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), TIMEOUT_MS);
  const plain: Record<string, string> = {};
  const short = new FormData();
  data.forEach((value, key) => {
    if (typeof value !== 'string') return;
    plain[key] = value;
    if (!ONLY_API.test(key)) short.append(key, value);
  });

  let ways = 0;
  const ok = async (request: Promise<Response>) => {
    const response = await request;
    if (!response.ok) throw new Error(String(response.status));
    ways += 1;
  };

  const tries = [
    ok(
      fetch(FORMSPREE, {
        method: 'POST',
        body: short,
        headers: { Accept: 'application/json' },
        keepalive: true,
        signal: controller.signal,
      }),
    ),
    ok(
      fetch('/api/lead', {
        method: 'POST',
        body: JSON.stringify(plain),
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        signal: controller.signal,
      }),
    ),
  ];

  try {
    await Promise.any(tries);
    await Promise.race([Promise.allSettled(tries), wait(GRACE_MS)]);
    return ways;
  } finally {
    window.clearTimeout(timer);
  }
};
