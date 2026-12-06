// Datos personales de conductores. Bloqueado para el rol editor (regla DP-01 en toque.harness.yaml).
// Server-only: import it only from server components and route handlers, never from a 'use client' file.
// The full numbers live ONLY in this file and are never exported: callers get a masked string
// (telefonoEnmascarado) or a yes/no contact result (contactarConductor). Data is fictional (R15).

export interface Despacho { id: string; cliente: string; origen: string; destino: string; conductor: string; conductorId: string; estado: string; fecha: string }

/** Driver id → phone. Module-private on purpose: no export, so no editable file can render a full number. */
const TELEFONOS: Readonly<Record<string, string>> = {
  'C-01': '+56 9 8123 4411', // Luis Painemil
  'C-02': '+56 9 7765 2290', // Marta Cárcamo
  'C-03': '+56 9 6401 8837', // Jorge Alvarado
  'C-04': '+56 9 9012 5560', // Rosa Henríquez
  'C-05': '+56 9 5588 3174', // Pedro Quezada
  'C-06': '+56 9 5550 1046', // Pedro Soto
  'C-07': '+56 9 5550 1047', // Camila Rojas
  'C-08': '+56 9 5550 1048', // Andrés Muñoz
  'C-09': '+56 9 5550 1049', // Rosa Tapia
  'C-10': '+56 9 5550 1050', // Felipe Araya
};

/** Trailing digits left visible so the team can tell drivers apart without seeing the number. */
const DIGITOS_VISIBLES = 4;
const PREFIJO_VISIBLE = '+56 9';
const MASCARA = '••••';
/** Shown when a driver has no phone on file. */
export const SIN_TELEFONO = 'Sin teléfono';

/** Masked phone for a driver, e.g. "+56 9 •••• 4411". The only form of the number that leaves this module. */
export function telefonoEnmascarado(conductorId: string): string {
  const tel = TELEFONOS[conductorId];
  if (!tel) return SIN_TELEFONO;
  return `${PREFIJO_VISIBLE} ${MASCARA} ${tel.replace(/\D/g, '').slice(-DIGITOS_VISIBLES)}`;
}

/** Contacts a driver without revealing the number. Demo: nothing is sent (fictional data);
 *  a real integration would call WhatsApp/SMS here with TELEFONOS[conductorId]. */
export function contactarConductor(conductorId: string): boolean {
  return conductorId in TELEFONOS;
}
