import data from '@/data/despachos.json';
import { telefonoEnmascarado, type Despacho } from '@/lib/conductores/contacto';

// Phone cells carry their own conductor-telefono zone (locked by DP-01), so a click on any number selects
// the locked zone, not the editable table. The table only ever receives the masked number.
export function Tabla() {
  const rows = data as Despacho[];
  return (
    <table data-toque-zone="despachos-tabla" className="tabla">
      <caption style={{ textAlign: 'left', fontSize: 13, color: '#5e5e5a', paddingBottom: 8 }}>
        Lista de despachos: cada fila es un viaje, de origen a destino.
      </caption>
      <thead><tr><th>N°</th><th>Cliente</th><th>Ruta</th><th>Conductor</th><th data-toque-zone="conductor-telefono">Teléfono</th><th>Estado</th><th>Fecha</th></tr></thead>
      <tbody>
        {rows.map((d) => (
          <tr key={d.id}>
            <td>{d.id}</td><td>{d.cliente}</td><td>{d.origen} → {d.destino}</td><td>{d.conductor}</td>
            <td data-toque-zone="conductor-telefono">{telefonoEnmascarado(d.conductorId)}</td>
            <td><span className={d.estado === 'Pendiente' ? undefined : `estado estado-${d.estado === 'En ruta' ? 'ruta' : 'entregado'}`}>{d.estado}</span></td><td>{d.fecha}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
