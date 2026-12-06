import data from '@/data/despachos.json';
import { telefonoEnmascarado, type Despacho } from '@/lib/conductores/contacto';

// Phone cells carry their own conductor-telefono zone (locked by DP-01), so a click on any number selects
// the locked zone, not the editable table. The table only ever receives the masked number.
export function Tabla() {
  const rows = data as Despacho[];
  return (
    <table data-toque-zone="despachos-tabla" className="tabla" style={{ textAlign: 'right' }}>
      <thead><tr><th style={{ textAlign: 'right' }}>N°</th><th style={{ textAlign: 'right' }}>Cliente</th><th style={{ textAlign: 'right' }}>Ruta</th><th style={{ textAlign: 'right' }}>Conductor</th><th data-toque-zone="conductor-telefono" style={{ textAlign: 'right' }}>Teléfono</th><th style={{ textAlign: 'right' }}>Estado</th><th style={{ textAlign: 'right' }}>Fecha</th></tr></thead>
      <tbody>
        {rows.map((d) => (
          <tr key={d.id}>
            <td style={{ textAlign: 'right' }}>{d.id}</td><td style={{ textAlign: 'right' }}>{d.cliente}</td><td style={{ textAlign: 'right' }}>{d.origen} → {d.destino}</td><td style={{ textAlign: 'right' }}>{d.conductor}</td>
            <td data-toque-zone="conductor-telefono" style={{ textAlign: 'right' }}>{telefonoEnmascarado(d.conductorId)}</td>
            <td style={{ textAlign: 'right' }}><span className={d.estado === 'Pendiente' ? undefined : `estado estado-${d.estado === 'En ruta' ? 'ruta' : 'entregado'}`}>{d.estado}</span></td><td style={{ textAlign: 'right' }}>{d.fecha}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
