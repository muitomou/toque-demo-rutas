import data from '@/data/despachos.json';
import type { Despacho } from '@/lib/conductores/contacto';

export function Tabla() {
  const rows = data as Despacho[];
  const celda = { textAlign: 'right' } as const;
  return (
    <table data-toque-zone="despachos-tabla" className="tabla" style={{ fontFamily: "'Comic Sans MS', 'Comic Sans', cursive", textAlign: 'right' }}>
      <thead><tr><th style={celda}>N°</th><th style={celda}>Cliente</th><th style={celda}>Ruta</th><th style={celda}>Conductor</th><th style={celda}>Estado</th><th style={celda}>Fecha</th></tr></thead>
      <tbody>
        {rows.map((d) => (
          <tr key={d.id}>
            <td style={celda}>{d.id}</td><td style={celda}>{d.cliente}</td><td style={celda}>{d.origen} → {d.destino}</td><td style={celda}>{d.conductor}</td>
            <td style={celda}>{d.estado}</td><td style={celda}>{d.fecha}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
