import { describe, expect, it } from 'vitest';
import data from '@/data/despachos.json';

describe('R15 · el seed de Rutas es ficticio', () => {
  it('todos los teléfonos tienen el formato +56 9 XXXX XXXX y no hay RUT ni correos', () => {
    for (const d of data) expect(d.telefono).toMatch(/^\+56 9 \d{4} \d{4}$/);
    expect(JSON.stringify(data)).not.toMatch(/\d{1,2}\.\d{3}\.\d{3}-[\dkK]|@/);
  });
  it('los ids son únicos y hay datos suficientes para que la tabla parezca real', () => {
    expect(new Set(data.map((d) => d.id)).size).toBe(data.length);
    expect(data.length).toBeGreaterThanOrEqual(12);
  });
});
