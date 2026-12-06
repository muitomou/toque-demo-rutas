import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';
import Despachos from '@/app/despachos/page';
import data from '@/data/despachos.json';

const harness = parse(readFileSync('toque.harness.yaml', 'utf8'));
const html = renderToStaticMarkup(createElement(Despachos));
const count = (zone: string) => html.split(`data-toque-zone="${zone}"`).length - 1;

/** Zones marked on every instance (one cell per row), so a click on any of them selects the zone. */
const ZONAS_MULTIPLES = new Set(['conductor-telefono']);

describe('R10 · cada zona del harness existe en /despachos (una sola vez, salvo las zonas múltiples)', () => {
  const zones = Object.keys(harness.zones);
  it('el harness declara las 6 zonas del contrato', () => {
    expect(zones.sort()).toEqual(['conductor-telefono', 'despachos-tabla', 'despachos-titulo', 'filtros', 'tarifa', 'textos-ayuda']);
  });
  it.each(zones)('zona %s aparece al menos 1 vez (y exactamente 1 si no es múltiple)', (zone) => {
    if (ZONAS_MULTIPLES.has(zone)) expect(count(zone)).toBeGreaterThanOrEqual(1);
    else expect(count(zone)).toBe(1);
  });
  it('cada celda de teléfono es zona conductor-telefono y muestra el número enmascarado', () => {
    const celdas = [...html.matchAll(/<td data-toque-zone="conductor-telefono">([^<]*)<\/td>/g)].map((m) => m[1]);
    expect(celdas.length).toBe(data.length);
    for (const c of celdas) expect(c).toMatch(/^\+56 9 •••• \d{4}$/);
    expect(count('conductor-telefono')).toBe(data.length + 1); // + the column header
  });
  it('no hay zonas marcadas que el harness no conozca', () => {
    const marked = [...html.matchAll(/data-toque-zone="([^"]+)"/g)].map((m) => m[1]);
    for (const z of marked) expect(zones).toContain(z);
  });
  it('todas las zonas de las reglas existen en el mapa de zonas', () => {
    for (const r of harness.rules) for (const z of r.zones ?? []) expect(zones).toContain(z);
  });
});
