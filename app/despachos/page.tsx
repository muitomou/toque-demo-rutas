import { Filtros } from '@/components/despachos/Filtros';
import { Contador, Kpis } from '@/components/shell/Kpis';
import { Tabla } from '@/components/despachos/Tabla';
import { AYUDA } from '@/content/ayuda';
import { PLAN, formatoClp } from '@/lib/tarifas/plan';
import data from '@/data/despachos.json';
import type { Despacho } from '@/lib/conductores/contacto';

export default function Despachos() {
  const rows = data as Despacho[];
  const ciudades = new Set(rows.flatMap((d) => [d.origen, d.destino]));
  return (
    <main>
      <h1 data-toque-zone="despachos-titulo">Despachos de la flota</h1>
      <p data-toque-zone="textos-ayuda" className="ayuda">{AYUDA}</p>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, margin: '10px 0 0', padding: '4px 12px', borderRadius: 999, background: '#F2B705', color: '#111111', fontSize: 13, fontWeight: 600 }}>
        La flota opera en {ciudades.size} ciudades
      </span>
      <Kpis />
      <Filtros />
      <Tabla />
      <Contador />
      <aside data-toque-zone="tarifa" className="tarifa">Tu plan: <b>{PLAN.nombre}</b> · {formatoClp(PLAN.precioMensualClp)} al mes</aside>
    </main>
  );
}
