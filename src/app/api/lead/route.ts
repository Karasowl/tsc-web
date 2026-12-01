import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 20;

/**
 * Segunda vía del formulario: manda la solicitud por el correo de TSC, sin pasar
 * por Formspree. Se enciende cuando existen LEADS_SMTP_USER y LEADS_SMTP_PASS en
 * Vercel. Sin ellas responde 503 y el formulario sigue solo con Formspree.
 * El destino es fijo (LEADS_TO), nunca lo decide quien llena el formulario.
 */

const HOSTS =
  process.env.NODE_ENV === 'production' && process.env.VERCEL
    ? ['guardias.tscseguridadprivada.com.mx']
    : ['guardias.tscseguridadprivada.com.mx', 'localhost'];
const MAX_FIELD = 600;
const MAX_FIELDS = 20;
const PAGES = [
  '/',
  '/seguridad-privada-toluca',
  '/seguridad-privada-metepec',
  '/seguridad-privada-edomex',
  '/seguridad-privada-empresas',
  '/seguridad-privada-autorizada',
  '/guardias-intramuros',
];
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const MAX_TOTAL = 60;
const recent = new Map<string, number[]>();
const folios = new Map<string, number>();

const LABELS: [string, string][] = [
  ['empresa', 'Empresa'],
  ['nombre', 'Nombre'],
  ['telefono', 'Teléfono'],
  ['extension', 'Extensión'],
  ['email', 'Correo'],
  ['servicio', 'Qué hay que cuidar'],
  ['puestos', 'Puestos'],
  ['arranque', 'Para cuándo'],
  ['comentarios', 'Detalle'],
  ['landing', 'Página'],
  ['origen_ads', 'Origen'],
  ['ads_keyword', 'Palabra'],
];

const clean = (value: unknown) =>
  String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, MAX_FIELD);

export async function POST(request: Request) {
  const host = (request.headers.get('origin') || '').replace(/^https?:\/\//, '').replace(/:\d+$/, '');
  if (!HOSTS.includes(host)) return NextResponse.json({ ok: false }, { status: 403 });

  const user = process.env.LEADS_SMTP_USER;
  const pass = process.env.LEADS_SMTP_PASS;
  if (!user || !pass) return NextResponse.json({ ok: false }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) return NextResponse.json({ ok: false }, { status: 400 });

  // Campo trampa: casi siempre lo llena un robot. No se descarta, se marca, por si un
  // llenado automático del navegador lo tocó.
  const review = Boolean(clean(body._gotcha));
  if (!clean(body.nombre) || !clean(body.telefono)) return NextResponse.json({ ok: false }, { status: 400 });

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'sin-ip';
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  let total = 0;
  recent.forEach((list) => {
    total += list.filter((t) => now - t < WINDOW_MS).length;
  });
  if (hits.length >= MAX_PER_WINDOW || total >= MAX_TOTAL) return NextResponse.json({ ok: false }, { status: 429 });
  recent.set(ip, [...hits, now]);

  // El mismo folio dos veces en diez minutos es el mismo envío: no se repite el correo.
  const repeated = clean(body.folio);
  if (repeated && now - (folios.get(repeated) || 0) < WINDOW_MS) return NextResponse.json({ ok: true });

  const known = new Set(LABELS.map(([key]) => key));
  const lines = LABELS.map(([key, label]) => [label, clean(body[key])])
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);
  const rest = Object.entries(body)
    .filter(([key]) => !known.has(key) && !key.startsWith('_') && key !== 'folio')
    .slice(0, MAX_FIELDS)
    .map(([key, value]) => [clean(key), clean(value)])
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`);

  const mail = clean(body.email);
  const folio = clean(body.folio);
  const page = PAGES.includes(clean(body.landing)) ? clean(body.landing) : 'página';

  try {
    const transport = nodemailer.createTransport({
      host: process.env.LEADS_SMTP_HOST || 'smtp.hostinger.com',
      port: Number(process.env.LEADS_SMTP_PORT || 465),
      secure: true,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });
    await transport.sendMail({
      from: { name: 'Página de TSC', address: user },
      to: process.env.LEADS_TO || user,
      replyTo: /^[^\s,<>]+@[^\s,<>]+\.[^\s,<>]{2,}$/.test(mail) ? mail : undefined,
      subject: `${review ? '[revisar] ' : ''}Cotización web: ${(clean(body.empresa) || clean(body.nombre)).slice(0, 80)} (${page})${folio ? ` folio ${folio}` : ''}`,
      text: [...lines, '', ...rest, '', 'Este correo lo manda la página directamente. El de Formspree trae el mismo folio.'].join('\n'),
    });
    if (folio) folios.set(folio, now);
    return NextResponse.json({ ok: true });
  } catch (error) {
    // Queda en los registros de Vercel, sin datos de la persona.
    console.error('lead: el correo no salió', folio, error instanceof Error ? error.message : '');
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
