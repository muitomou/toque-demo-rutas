import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { describe, expect, it } from 'vitest';
import data from '@/data/despachos.json';

/** The only folder allowed to hold full driver phone numbers (locked by DP-01 in toque.harness.yaml). */
const CARPETA_TELEFONOS = 'lib/conductores/';
/** A full Chilean mobile number in any common spelling (with or without +56, spaces, dots or dashes). */
const TELEFONO_COMPLETO = /(?:\+?56[\s.-]?)?9[\s.-]?\d{4}[\s.-]?\d{4}/;
/** Generated, vendored or VCS folders: not part of the app's source. */
const IGNORAR = new Set(['node_modules', '.next', '.git', '.vercel', 'public']);
/** Lockfile hashes and the TypeScript build cache hold random digits, not phone numbers. */
const ARCHIVOS_IGNORADOS = new Set(['package-lock.json', 'tsconfig.tsbuildinfo', 'next-env.d.ts']);

function archivos(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    if (IGNORAR.has(n) || n.startsWith('.env')) return []; // never read .env files
    const p = join(dir, n);
    return statSync(p).isDirectory() ? archivos(p) : [p];
  });
}

describe('R15 · el seed de Rutas es ficticio', () => {
  it('los teléfonos (solo en lib/conductores) tienen el formato +56 9 XXXX XXXX y no hay RUT ni correos', () => {
    const fuente = readFileSync(`${CARPETA_TELEFONOS}contacto.ts`, 'utf8');
    const telefonos = [...fuente.matchAll(/'C-\d+': '([^']*)'/g)].map((m) => m[1]);
    expect(telefonos.length).toBeGreaterThan(0);
    for (const t of telefonos) expect(t).toMatch(/^\+56 9 \d{4} \d{4}$/);
    expect(JSON.stringify(data)).not.toMatch(/\d{1,2}\.\d{3}\.\d{3}-[\dkK]|@/);
  });
  it('los ids son únicos y hay datos suficientes para que la tabla parezca real', () => {
    expect(new Set(data.map((d) => d.id)).size).toBe(data.length);
    expect(data.length).toBeGreaterThanOrEqual(12);
  });
  it('ningún archivo fuera de lib/conductores contiene un teléfono completo (DP-01)', () => {
    const raiz = process.cwd();
    const fugas = archivos(raiz)
      .map((p) => relative(raiz, p).split(sep).join('/'))
      .filter((p) => !p.startsWith(CARPETA_TELEFONOS) && !ARCHIVOS_IGNORADOS.has(p))
      .filter((p) => TELEFONO_COMPLETO.test(readFileSync(p, 'utf8')));
    expect(fugas).toEqual([]);
  });
});
