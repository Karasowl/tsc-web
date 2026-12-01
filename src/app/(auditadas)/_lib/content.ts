// Contenido de las landings de la campaña "empresas auditadas".
// Una variante por grupo de anuncios, para que la búsqueda, el anuncio y la
// página digan lo mismo. Todo dato sale de documentos de TSC: no se dice
// "certificado" ni "acreditado", y no se nombra a ningún cliente.

export const PHONE_DISPLAY = '729 106 8887';
export const PHONE_HREF = 'tel:+527291068887';

// Mismo número y mismo formato de enlace que la landing principal, para que la
// etiqueta de WhatsApp de Tag Manager lo siga reconociendo. Los datos de la persona
// nunca van en un enlace visible, solo en el que se abre al tocar.
export const whatsappHref = (text = '') =>
  `https://api.whatsapp.com/send/?phone=5217291068887${text ? `&text=${encodeURIComponent(text)}` : ''}`;

/** Única promesa de respuesta de la página, la del formulario y la de gracias. */
export const RESPONSE = 'Un asesor le llama a más tardar el siguiente día hábil.';

export type VariantKey = 'valle' | 'metepec' | 'corredor' | 'edomex' | 'formalidad' | 'intramuros';

export type Variant = {
  key: VariantKey;
  path: string;
  metaTitle: string;
  metaDescription: string;
  /** El titular se parte en tres para poner una sola palabra en rojo. */
  h1: { before: string; red: string; after?: string };
  lead: string;
  zones: { name: string; region: string }[];
  zoneLine: string;
  zoneNote: string;
  formHeading: string;
  /** Referencia corta para saber de qué página llegó un WhatsApp. */
  ref: string;
};

const VALLE = [
  'Toluca',
  'Metepec',
  'Lerma',
  'San Mateo Atenco',
  'Zinacantepec',
  'Ocoyoacac',
].map((name) => ({ name, region: 'Valle de Toluca' }));

const CORREDOR = [
  'Naucalpan',
  'Tlalnepantla',
  'Cuautitlán Izcalli',
  'Cuautitlán',
  'Tultitlán',
  'Tepotzotlán',
  'Huehuetoca',
]
  .map((name) => ({ name, region: 'Zona metropolitana' }))
  .concat([
    { name: 'Polanco', region: 'Ciudad de México' },
    { name: 'Santa Fe', region: 'Ciudad de México' },
  ]);

const OFICINA = 'Atendemos desde nuestra oficina en Toluca, cerca del aeropuerto.';
const ZONA_METRO = 'Servicio en el corredor industrial del norte y el poniente de la zona metropolitana.';

const LEAD_PAPELES =
  'Contrato, IMSS, REPSE y evidencia de cada guardia, para cuando su auditor los pida.';

export const VARIANTS: Record<VariantKey, Variant> = {
  valle: {
    key: 'valle',
    path: '/seguridad-privada-toluca',
    metaTitle: 'Seguridad Privada en Toluca para Empresas Auditadas | TSC',
    metaDescription:
      'Empresa de seguridad privada en Toluca, Metepec y Lerma. Cotice guardias intramuros 24/7 con REPSE, IMSS y contrato de cada elemento al día para su auditor.',
    h1: { before: 'Seguridad privada en Toluca para empresas', red: 'auditadas' },
    lead: `Empresa de seguridad privada y patrimonial en Toluca, Metepec y Lerma, con guardias y vigilancia intramuros 24/7. ${LEAD_PAPELES}`,
    zones: VALLE,
    zoneLine: 'Toluca, Metepec y Lerma',
    zoneNote: OFICINA,
    formHeading: 'Solicite su cotización para el Valle de Toluca',
    ref: 'TOL',
  },
  metepec: {
    key: 'metepec',
    path: '/seguridad-privada-metepec',
    metaTitle: 'Seguridad Privada en Metepec para Empresas Auditadas | TSC',
    metaDescription:
      'Empresa de seguridad privada en Metepec, Toluca y Lerma. Cotice guardias intramuros 24/7 con REPSE, IMSS y contrato de cada elemento al día para su auditor.',
    h1: { before: 'Seguridad privada en Metepec para empresas', red: 'auditadas' },
    lead: `Empresa de seguridad privada y vigilancia en Metepec y Toluca, con guardias intramuros 24/7. ${LEAD_PAPELES}`,
    zones: [VALLE[1], VALLE[0], ...VALLE.slice(2)],
    zoneLine: 'Metepec, Toluca y Lerma',
    zoneNote: OFICINA,
    formHeading: 'Solicite su cotización para Metepec',
    ref: 'MET',
  },
  corredor: {
    key: 'corredor',
    path: '/seguridad-privada-empresas',
    metaTitle: 'Seguridad Privada para Empresas Auditadas | TSC',
    metaDescription:
      'Empresa de seguridad privada con guardias intramuros en Naucalpan, Tlalnepantla, Cuautitlán Izcalli y Tultitlán. REPSE, IMSS y contrato de cada elemento al día.',
    h1: { before: 'Seguridad privada para empresas', red: 'auditadas' },
    lead: `Empresa de seguridad privada y patrimonial, con guardias y vigilancia 24/7 en Naucalpan, Tlalnepantla, Cuautitlán Izcalli, Tultitlán y la Ciudad de México. ${LEAD_PAPELES}`,
    zones: CORREDOR,
    zoneLine: 'Naucalpan, Tlalnepantla y Cuautitlán',
    zoneNote: ZONA_METRO,
    formHeading: 'Solicite su cotización para la zona metropolitana',
    ref: 'COR',
  },
  edomex: {
    key: 'edomex',
    path: '/seguridad-privada-edomex',
    metaTitle: 'Seguridad Privada en Edomex para Empresas Auditadas | TSC',
    metaDescription:
      'Empresa de seguridad privada en el Estado de México: Naucalpan, Tlalnepantla, Cuautitlán Izcalli, Tultitlán y Toluca. Guardias con REPSE, IMSS y contrato al día.',
    h1: { before: 'Seguridad privada en Edomex para empresas', red: 'auditadas' },
    lead: `Empresa de seguridad privada en el Estado de México con guardias 24/7 en Naucalpan, Tlalnepantla, Cuautitlán Izcalli, Tultitlán y Toluca. ${LEAD_PAPELES}`,
    zones: [...CORREDOR.filter((zone) => zone.region === 'Zona metropolitana'), VALLE[0], VALLE[1], VALLE[2]],
    zoneLine: 'el Estado de México',
    zoneNote: 'Permiso estatal vigente hasta abril de 2027 y oficina en Toluca.',
    formHeading: 'Solicite su cotización en el Estado de México',
    ref: 'EDO',
  },
  formalidad: {
    key: 'formalidad',
    path: '/seguridad-privada-autorizada',
    metaTitle: 'Empresa de Seguridad Privada Autorizada y Registrada | TSC',
    metaDescription:
      'Empresa de seguridad privada con autorización federal DGSP/453-25/5516, permiso del Estado de México y REPSE vigentes. Guardias intramuros para empresas auditadas.',
    h1: { before: 'Empresa de seguridad privada', red: 'autorizada', after: 'y registrada' },
    lead: 'Autorización federal DGSP/453-25/5516, permiso del Estado de México SS/108/25-06/II-SP-RA y REPSE ARR54000/2026. La federal se consulta en línea y de las otras le mandamos copia.',
    zones: [...VALLE, ...CORREDOR],
    zoneLine: 'el Valle de Toluca y la zona metropolitana',
    zoneNote: OFICINA,
    formHeading: 'Solicite su cotización',
    ref: 'AUT',
  },
  intramuros: {
    key: 'intramuros',
    path: '/guardias-intramuros',
    metaTitle: 'Guardias y Seguridad Privada Intramuros | TSC',
    metaDescription:
      'Seguridad privada intramuros: guardias 24/7 para plantas, bodegas y patios en el Valle de Toluca y la zona metropolitana. REPSE, IMSS y contrato al día.',
    h1: { before: 'Guardias intramuros para empresas', red: 'auditadas' },
    lead: `Servicio de seguridad privada intramuros, con guardias y vigilancia 24/7 para plantas, naves, bodegas y patios. ${LEAD_PAPELES}`,
    zones: [...VALLE, ...CORREDOR],
    zoneLine: 'el Valle de Toluca y la zona metropolitana',
    zoneNote: OFICINA,
    formHeading: 'Solicite su cotización de guardias intramuros',
    ref: 'INT',
  },
};

// Solo se enlaza la consulta federal, que muestra a TSC con sus datos correctos. El
// padrón estatal la trae con un domicilio anterior (revisado el 23-nov-2026) y el de
// REPSE no tiene enlace directo: de esos dos se manda copia.
export const PERMITS: { name: string; number: string; until: string; href?: string; link?: string }[] = [
  {
    name: 'Autorización federal',
    number: 'DGSP/453-25/5516',
    until: 'Vigente hasta marzo de 2027',
    href: 'https://dgsp.sspc.gob.mx/Regulacion_De_Empresas/Detalle_Empresa?exp=453/2025',
    link: 'Ver la ficha en el portal federal',
  },
  {
    name: 'Permiso del Estado de México',
    number: 'SS/108/25-06/II-SP-RA',
    until: 'Vigente hasta abril de 2027',
  },
  {
    name: 'REPSE',
    number: 'ARR54000/2026',
    until: 'Seguridad privada en los bienes',
  },
];

// Lo que trae un puesto, según las cotizaciones de TSC. Sin consignas.
export const INCLUDED = [
  { title: 'Relevos', text: 'Las faltas se cubren con relevo. Vacaciones y descansos, según su cotización.' },
  { title: 'Uniforme y equipo', text: 'Van incluidos en la tarifa, junto con la carga social y las prestaciones.' },
  { title: 'Supervisión', text: 'Un supervisor de campo visita el sitio en horarios distintos.' },
  { title: 'Bitácora y reportes', text: 'Novedades por escrito en cada turno, listas para quien las pida.' },
  { title: 'Capacitación', text: 'Constancias de la capacitación inicial y continua de cada guardia.' },
  { title: 'Monitoreo de apoyo', text: 'Centro de atención 24/7, no dedicado, para dar seguimiento a lo que reporta el sitio.' },
];

// Frases que recorre el tablero del encabezado. Máximo 18 caracteres.
export const BOARD_PHRASES = [
  'CONTRATO FIRMADO',
  'SUA DEL MES',
  'REPSE VIGENTE',
  'ALTA EN EL IMSS',
  'FICHA DEL GUARDIA',
  'PERMISO FEDERAL',
  'BITÁCORA AL DÍA',
];
export const BOARD_CELLS = 18;

export type DocGroup = 'empresa' | 'mes' | 'guardia' | 'servicio';

export const DOC_GROUPS: Record<DocGroup, { label: string; when: string }> = {
  empresa: { label: 'De la empresa', when: 'Al contratar y cada vez que se renueva' },
  mes: { label: 'De cada mes', when: 'Cada mes, junto con la factura' },
  guardia: { label: 'De cada guardia', when: 'Por cada guardia que entra a su sitio' },
  servicio: { label: 'Del servicio', when: 'En cada turno y después de cada incidente' },
};

export type Doc = {
  group: DocGroup;
  name: string;
  asks: string;
  gives: string;
};

export const DOCS: Doc[] = [
  {
    group: 'empresa',
    name: 'REPSE',
    asks: 'Compras, antes de ver precios. Después su contador, cada cuatrimestre.',
    gives:
      'Registro ARR54000/2026 ante la Secretaría del Trabajo, con la actividad de seguridad privada en los bienes.',
  },
  {
    group: 'empresa',
    name: 'Permiso federal',
    asks: 'Quien da de alta a un proveedor de seguridad.',
    gives:
      'Autorización DGSP/453-25/5516, válida en todo el territorio nacional. Se puede consultar en el portal de la autoridad.',
  },
  {
    group: 'empresa',
    name: 'Permiso estatal',
    asks: 'Quien revisa que el servicio pueda operar en su municipio.',
    gives: 'Permiso del Estado de México SS/108/25-06/II-SP-RA, vigente hasta abril de 2027.',
  },
  {
    group: 'empresa',
    name: 'Opinión de cumplimiento',
    asks: 'Compras y Contabilidad. A veces es condición para poder cotizar.',
    gives: 'Opinión de cumplimiento del SAT, junto con la constancia de situación fiscal.',
  },
  {
    group: 'empresa',
    name: 'Póliza',
    asks: 'El área que firma el contrato.',
    gives: 'Póliza de responsabilidad civil vigente.',
  },
  {
    group: 'mes',
    name: 'SUA',
    asks: 'La Secretaría del Trabajo en una visita, y su contador cada mes.',
    gives: 'El comprobante del mes, donde aparecen los guardias de su sitio.',
  },
  {
    group: 'mes',
    name: 'Pago del IMSS',
    asks: 'Sus auditores externos y su área contable.',
    gives: 'El comprobante de pago de las cuotas de cada mes.',
  },
  {
    group: 'mes',
    name: 'Nómina',
    asks: 'Quien revisa que su proveedor sí le paga a su gente.',
    gives: 'Los recibos de nómina timbrados de los guardias asignados a su servicio.',
  },
  {
    group: 'guardia',
    name: 'Contrato',
    asks: 'La autoridad, de un elemento al azar. Luego lo coteja contra la asistencia.',
    gives: 'El contrato individual de cada guardia asignado a su sitio.',
  },
  {
    group: 'guardia',
    name: 'Ficha',
    asks: 'El auditor de su cliente, cuando revisa quién entra a su planta.',
    gives: 'La ficha de cada guardia, con sus datos y documentos.',
  },
  {
    group: 'guardia',
    name: 'Alta en el IMSS',
    asks: 'La Secretaría del Trabajo y los auditores de su cliente.',
    gives: 'El alta en el seguro social de cada guardia de su sitio.',
  },
  {
    group: 'guardia',
    name: 'Capacitación',
    asks: 'Los programas de comercio exterior y las áreas de seguridad e higiene.',
    gives: 'La evidencia de la capacitación que recibió cada guardia.',
  },
  {
    group: 'servicio',
    name: 'Bitácoras',
    asks: 'El auditor, en el sitio y con la bitácora en la mano.',
    gives: 'Bitácoras y formatos de entrada y salida, llenados en cada turno.',
  },
  {
    group: 'servicio',
    name: 'Reportes',
    asks: 'Su dirección, cuando pregunta qué pasó y cuándo.',
    gives: 'Reportes de novedades e incidentes, por escrito.',
  },
  {
    group: 'servicio',
    name: 'Acciones correctivas',
    asks: 'El auditor, cuando deja una observación abierta.',
    gives: 'La causa, la corrección y el seguimiento por escrito, para cerrar la observación.',
  },
];

export const STEPS = [
  {
    when: 'Al contratar',
    what: 'Recibe el expediente de la empresa: REPSE, permisos, opinión de cumplimiento y póliza.',
  },
  {
    when: 'Cada guardia que entra',
    what: 'Recibe su contrato, su ficha y su alta en el seguro social.',
  },
  {
    when: 'Cada mes',
    what: 'Recibe el SUA, el pago del IMSS y la nómina, junto con la factura.',
  },
  {
    when: 'El día de la auditoría',
    what: 'Si lo pide, un supervisor de TSC acompaña la revisión en su sitio.',
  },
];

export const AUDIENCES = [
  {
    title: 'Plantas que le venden a marcas grandes',
    text: 'Su cliente audita cómo trabaja su gente y también la de sus proveedores. Cuando le pida ver los papeles de sus guardias, usted los tiene.',
    image: '/img/auditadas/guardias-cerca.webp',
    alt: 'Dos guardias de TSC junto a la cerca de una planta',
    color: false,
    position: '40% 0%',
  },
  {
    title: 'Transporte, patios y centros de distribución',
    text: 'Operamos sus accesos con lineamientos C-TPAT y OEA, con las bitácoras y los formatos que el auditor revisa.',
    image: '/img/auditadas/inspeccion-caja.webp',
    alt: 'Guardia de TSC recorriendo un patio de tractocamiones, de noche',
    color: true,
    position: '50% 52%',
  },
  {
    title: 'Compras, Contraloría y Contabilidad',
    text: 'REPSE con la actividad correcta, opinión de cumplimiento y los comprobantes de cada mes, listos para su expediente de proveedor.',
    image: '/img/auditadas/guardias-par.webp',
    alt: 'Dos guardias de TSC con chaleco reflejante',
    color: false,
    position: '50% 22%',
  },
];

export const faqFor = (v: Variant) => [
  {
    q: '¿TSC tiene REPSE para seguridad privada?',
    a: 'Sí. Tenemos el registro ARR54000/2026 ante la Secretaría del Trabajo, renovado en mayo de 2026, con la actividad de seguridad privada en los bienes.',
  },
  {
    q: '¿Con qué permisos opera TSC?',
    a: 'Con la autorización federal DGSP/453-25/5516, válida en todo el territorio nacional, y con el permiso del Estado de México SS/108/25-06/II-SP-RA, vigente hasta abril de 2027. En la sección de permisos está el enlace a la consulta federal.',
  },
  {
    q: '¿TSC tiene certificaciones como C-TPAT u OEA?',
    a: 'No, y no las vendemos. Esas certificaciones son de su empresa. Nosotros operamos sus accesos con los lineamientos de C-TPAT y OEA, y le entregamos lo que el auditor revisa de su proveedor de seguridad.',
  },
  {
    q: '¿Qué documentos entregan y cada cuándo?',
    a: 'Al contratar, el expediente de la empresa. Por cada guardia que entra a su sitio, su contrato, su ficha y su alta en el seguro social. Cada mes, el SUA, el pago del IMSS y la nómina, junto con la factura.',
  },
  {
    q: '¿En qué zonas dan servicio de guardias intramuros?',
    a: `En ${v.zones.map((z) => z.name).join(', ')}. ${v.zoneNote}`,
  },
  {
    q: '¿Qué pasa después de enviar la solicitud?',
    a: `${RESPONSE} Le pregunta por su sitio y agenda la visita. La cotización se arma con los puestos y los horarios que su operación necesita.`,
  },
];

// Lo que más piden los prospectos en sus propias palabras: guardias 24/7 para
// planta, nave, bodega, patio, obra u oficina. Tipo de sitio y horario, sin consignas.
export const SERVICES: { title: string; text: string; servicio: string }[] = [
  { title: 'Planta', text: 'Guardias de día, de noche y en fin de semana.', servicio: 'industria' },
  { title: 'Nave industrial', text: 'Vigilancia 24/7 o solo en el turno que le falta.', servicio: 'nave' },
  { title: 'Bodega y CEDIS', text: 'Guardias por turno, con bitácora.', servicio: 'bodega' },
  { title: 'Patio y tráileres', text: 'Vigilancia del patio las 24 horas.', servicio: 'patio' },
  { title: 'Obra', text: 'Vigilancia el tiempo que dure el proyecto.', servicio: 'obra' },
  { title: 'Oficinas', text: 'Guardias en horario de oficina o 24/7.', servicio: 'corporativo' },
];
