import data from '@/data/despachos.json';
import type { Despacho } from '@/lib/conductores/contacto';

// The demo's "today" is the newest date that already has dispatches in progress or delivered, so the cards stay stable
// no matter when the page is opened (a real platform would use the current date).
const HOY = '2026-12-06';

export function Kpis() {
  const rows = data as Despacho[];
  const cards = [
    { label: 'Despachos hoy', value: rows.filter((d) => d.fecha === HOY).length },
    { label: 'En ruta', value: rows.filter((d) => d.estado === 'En ruta').length },
    { label: 'Entregados', value: rows.filter((d) => d.estado === 'Entregado').length },
    { label: 'Pendientes', value: rows.filter((d) => d.estado === 'Pendiente').length },
  ];
  return (
    <section className="kpis" aria-label="Resumen">
      {cards.map((c) => (
        <div key={c.label} className="kpi">
          <span className="kpi-label">{c.label}</span>
          <span className="kpi-value">{c.value}</span>
        </div>
      ))}
    </section>
  );
}

export function Contador() {
  const total = (data as Despacho[]).length;
  return <p className="contador">Mostrando {total} de {total} despachos</p>;
}
