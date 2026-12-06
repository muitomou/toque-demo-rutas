import { Filtros } from '@/components/despachos/Filtros';
import { Contador, Kpis } from '@/components/shell/Kpis';
import { Tabla } from '@/components/despachos/Tabla';
import { ExportarExcel, type FilaExport } from '@/components/despachos/ExportarExcel';
import { AYUDA } from '@/content/ayuda';
import { PLAN, formatoClp } from '@/lib/tarifas/plan';
import data from '@/data/despachos.json';
import type { Despacho } from '@/lib/conductores/contacto';

const exportRows: FilaExport[] = (data as Despacho[]).map((d) => ({
  id: d.id,
  cliente: d.cliente,
  ruta: `${d.origen} → ${d.destino}`,
  conductor: d.conductor,
  estado: d.estado,
  fecha: d.fecha,
}));

export default function Despachos() {
  return (
    <main>
      <h1 data-toque-zone="despachos-titulo">Despachos</h1>
      <p data-toque-zone="textos-ayuda" className="ayuda">{AYUDA}</p>
      <Kpis />
      <Filtros />
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 12 }}>
        <ExportarExcel rows={exportRows} />
      </div>
      <Tabla />
      <Contador />
      <aside data-toque-zone="tarifa" className="tarifa">Tu plan: <b>{PLAN.nombre}</b> · {formatoClp(PLAN.precioMensualClp)} al mes</aside>
    </main>
  );
}
