// Lo que la página de gracias necesita saber del envío. Vive en la sesión del
// navegador de la persona y nunca viaja en una dirección.

const SENT_KEY = 'tsc_lead_ok';
const SUMMARY_KEY = 'tsc_lead_summary';
const WAYS_KEY = 'tsc_lead_vias';

/** Marca que el envío sí llegó. Sin esta marca, la página de gracias no carga las etiquetas (layout.tsx). */
export const markLeadSent = (summary = '', ways = 1) => {
  try {
    window.sessionStorage.setItem(SENT_KEY, '1');
    window.sessionStorage.setItem(SUMMARY_KEY, summary);
    window.sessionStorage.setItem(WAYS_KEY, String(ways));
  } catch {
    // Con el almacenamiento bloqueado, layout.tsx carga las etiquetas de todos modos.
  }
};

const read = (key: string) => {
  try {
    return window.sessionStorage.getItem(key) || '';
  } catch {
    return '';
  }
};

export const readLeadSummary = () => read(SUMMARY_KEY);

/** Vías por las que llegó la solicitud: 1, 2, o 0 si no se sabe. */
export const readLeadWays = () => Number(read(WAYS_KEY)) || 0;
