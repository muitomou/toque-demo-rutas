// Datos personales de conductores. Bloqueado para el rol editor (regla DP-01).
export interface Despacho { id: string; cliente: string; origen: string; destino: string; conductor: string; telefono: string; estado: string; fecha: string }
export function telefonoConductor(d: Despacho): string { return d.telefono; }
