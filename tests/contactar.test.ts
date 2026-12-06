import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import data from '@/data/despachos.json';
import { POST } from '@/app/api/contactar/route';
import { ContactarConductor } from '@/components/despachos/ContactarConductor';

const post = (body: unknown) => POST(new Request('http://x/api/contactar', { method: 'POST', body: JSON.stringify(body) }));
// Full numbers are private to lib/conductores/contacto.ts: read them from its source to assert they never leak.
const telefonos = [...readFileSync('lib/conductores/contacto.ts', 'utf8').matchAll(/'C-\d+': '([^']*)'/g)].map((m) => m[1]);

describe('R3 · alternativa "Contactar conductor" (DP-01)', () => {
  it('hay teléfonos que proteger', () => expect(telefonos.length).toBeGreaterThan(0));
  it('el botón dice "Contactar conductor" y no lleva ningún teléfono', () => {
    const html = renderToStaticMarkup(createElement(ContactarConductor, { despachoId: data[0].id }));
    expect(html).toContain('Contactar conductor');
    for (const t of telefonos) expect(html).not.toContain(t);
  });
  it('la ruta confirma el envío sin devolver el número', async () => {
    const res = await post({ despachoId: data[0].id });
    const text = await res.text();
    expect(res.status).toBe(200);
    expect(JSON.parse(text)).toEqual({ ok: true, mensaje: 'Mensaje enviado al conductor' });
    for (const t of telefonos) expect(text).not.toContain(t);
  });
  it('despacho inexistente → 404; cuerpo inválido o sin id → 400', async () => {
    expect((await post({ despachoId: 'D-0000' })).status).toBe(404);
    expect((await post({})).status).toBe(400);
    expect((await POST(new Request('http://x', { method: 'POST', body: 'no-json' }))).status).toBe(400);
  });
});
