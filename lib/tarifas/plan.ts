// Tarifa del plan. Bloqueado para el rol editor (regla PAG-01).
export const PLAN = { nombre: 'Plan Flota', precioMensualClp: 89990 };
export const formatoClp = (n: number) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(n);
