import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';
import Despachos from '@/app/despachos/page';

const harness = parse(readFileSync('toque.harness.yaml', 'utf8'));
const html = renderToStaticMarkup(createElement(Despachos));
const count = (zone: string) => html.split(`data-toque-zone="${zone}"`).length - 1;

describe('R10 · cada zona del harness existe una sola vez en /despachos', () => {
  const zones = Object.keys(harness.zones);
  it('el harness declara las 6 zonas del contrato', () => {
    expect(zones.sort()).toEqual(['conductor-telefono', 'despachos-tabla', 'despachos-titulo', 'filtros', 'tarifa', 'textos-ayuda']);
  });
  it.each(zones)('zona %s aparece exactamente 1 vez', (zone) => {
    expect(count(zone)).toBe(1);
  });
  it('no hay zonas marcadas que el harness no conozca', () => {
    const marked = [...html.matchAll(/data-toque-zone="([^"]+)"/g)].map((m) => m[1]);
    for (const z of marked) expect(zones).toContain(z);
  });
  it('todas las zonas de las reglas existen en el mapa de zonas', () => {
    for (const r of harness.rules) for (const z of r.zones ?? []) expect(zones).toContain(z);
  });
});
