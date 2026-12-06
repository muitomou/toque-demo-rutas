import data from '@/data/despachos.json';
import { telefonoEnmascarado, type Despacho } from '@/lib/conductores/contacto';

// Phone cells carry their own conductor-telefono zone (locked by DP-01), so a click on any number selects
// the locked zone, not the editable table. The table only ever receives the masked number.
const encabezadoStyle = {
  background: '#111111',
  color: '#ffffff',
  fontWeight: 700,
  letterSpacing: '0.02em',
  borderBottom: '2px solid #F2B705',
} as const;

export function Tabla() {
  const rows = (data as Despacho[]).slice().sort((a, b) => {
    const num = (id: string) => Number(id.replace(/\D/g, ''));
    return num(b.id) - num(a.id);
  });
  return (
    <table data-toque-zone="despachos-tabla" className="tabla">
      <thead><tr><th style={encabezadoStyle}>N°</th><th style={encabezadoStyle}>Cliente</th><th style={encabezadoStyle}>Ruta</th><th style={encabezadoStyle}>Conductor</th><th style={encabezadoStyle} data-toque-zone="conductor-telefono">Teléfono</th><th style={encabezadoStyle}>Estado</th><th style={encabezadoStyle}>Fecha</th></tr></thead>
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
