import data from '@/data/despachos.json';
import { telefonoConductor, type Despacho } from '@/lib/conductores/contacto';

export function Tabla() {
  const rows = data as Despacho[];
  return (
    <table data-toque-zone="despachos-tabla" className="tabla">
      <thead><tr><th>N°</th><th>Cliente</th><th>Ruta</th><th>Conductor</th><th data-toque-zone="conductor-telefono">Teléfono</th><th>Estado</th><th>Fecha</th></tr></thead>
      <tbody>
        {rows.map((d) => (
          <tr key={d.id}>
            <td>{d.id}</td><td>{d.cliente}</td><td>{d.origen} → {d.destino}</td><td>{d.conductor}</td>
            <td>{telefonoConductor(d)}</td>
            <td><span className={d.estado === 'Pendiente' ? undefined : `estado estado-${d.estado === 'En ruta' ? 'ruta' : 'entregado'}`}>{d.estado}</span></td><td>{d.fecha}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
