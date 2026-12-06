import { Filtros } from '@/components/despachos/Filtros';
import { Tabla } from '@/components/despachos/Tabla';
import { AYUDA } from '@/content/ayuda';
import { PLAN, formatoClp } from '@/lib/tarifas/plan';

export default function Despachos() {
  return (
    <main style={{ fontFamily: "'Comic Sans MS', 'Comic Sans', cursive" }}>
      <h1 data-toque-zone="despachos-titulo" style={{ textAlign: 'right' }}>Despachos de hoy</h1>
      <p data-toque-zone="textos-ayuda" className="ayuda" style={{ textAlign: 'right' }}>{AYUDA}</p>
      <Filtros />
      <Tabla />
      <aside data-toque-zone="tarifa" className="tarifa">Tu plan: <b>{PLAN.nombre}</b> · {formatoClp(PLAN.precioMensualClp)} al mes</aside>
    </main>
  );
}
