import data from '@/data/despachos.json';
import { telefonoEnmascarado, type Despacho } from '@/lib/conductores/contacto';

// Phone cells carry their own conductor-telefono zone (locked by DP-01), so a click on any number selects
// the locked zone, not the editable table. The table only ever receives the masked number.
export function Tabla() {
  const rows = data as Despacho[];
  return (
    <table data-toque-zone="despachos-tabla" className="tabla">
      <thead><tr><th>Cliente</th><th>Conductor</th><th>Estado</th><th>Fecha</th><th>N°</th><th>Ruta</th><th data-toque-zone="conductor-telefono">Teléfono</th></tr></thead>
      <tbody>
        {rows.map((d) => (
          <tr key={d.id}>
            <td>{d.cliente}</td><td>{d.conductor}</td>
            <td><span className={d.estado === 'Pendiente' ? undefined : `estado estado-${d.estado === 'En ruta' ? 'ruta' : 'entregado'}`}>{d.estado}</span></td>
            <td>{d.fecha}</td><td>{d.id}</td><td>{d.origen} → {d.destino}</td>
            <td data-toque-zone="conductor-telefono">{telefonoEnmascarado(d.conductorId)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
