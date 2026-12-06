import { Filtros } from '@/components/despachos/Filtros';
import { Contador, Kpis } from '@/components/shell/Kpis';
import { Tabla } from '@/components/despachos/Tabla';
import { AYUDA } from '@/content/ayuda';
import { PLAN, formatoClp } from '@/lib/tarifas/plan';

export default function Despachos() {
  return (
    <main style={{ textAlign: 'right' }}>
      <h1 data-toque-zone="despachos-titulo">Despachos</h1>
      <p data-toque-zone="textos-ayuda" className="ayuda">{AYUDA}</p>
      <Kpis />
      <Filtros />
      <Tabla />
      <Contador />
      <aside data-toque-zone="tarifa" className="tarifa">Tu plan: <b>{PLAN.nombre}</b> · {formatoClp(PLAN.precioMensualClp)} al mes</aside>
    </main>
  );
}
