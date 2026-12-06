import data from '@/data/despachos.json';
import { telefonoConductor, type Despacho } from '@/lib/conductores/contacto';

export function Tabla() {
  const rows = data as Despacho[];
  return (
    <table data-toque-zone="despachos-tabla" className="tabla">
      <thead><tr><th style={{ background: '#12324a', color: '#fff' }}>N°</th><th style={{ background: '#12324a', color: '#fff' }}>Cliente</th><th style={{ background: '#12324a', color: '#fff' }}>Ruta</th><th style={{ background: '#12324a', color: '#fff' }}>Conductor</th><th data-toque-zone="conductor-telefono" style={{ background: '#12324a', color: '#fff' }}>Teléfono</th><th style={{ background: '#12324a', color: '#fff' }}>Estado</th><th style={{ background: '#12324a', color: '#fff' }}>Fecha</th></tr></thead>
      <tbody>
        {rows.map((d) => (
          <tr key={d.id}>
            <td>{d.id}</td><td>{d.cliente}</td><td>{d.origen} → {d.destino}</td><td>{d.conductor}</td>
            <td>{telefonoConductor(d)}</td>
            <td>{d.estado}</td><td>{d.fecha}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
