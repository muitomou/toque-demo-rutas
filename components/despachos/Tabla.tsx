import data from '@/data/despachos.json';
import type { Despacho } from '@/lib/conductores/contacto';

export function Tabla() {
  const rows = data as Despacho[];
  return (
    <table data-toque-zone="despachos-tabla" className="tabla" style={{ fontFamily: "'Comic Sans MS', 'Comic Sans', cursive" }}>
      <thead><tr><th>N°</th><th>Cliente</th><th>Ruta</th><th>Conductor</th><th>Estado</th><th>Fecha</th></tr></thead>
      <tbody>
        {rows.map((d) => (
          <tr key={d.id}>
            <td>{d.id}</td><td>{d.cliente}</td><td>{d.origen} → {d.destino}</td><td>{d.conductor}</td>
            <td>{d.estado}</td><td>{d.fecha}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
