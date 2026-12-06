import data from '@/data/despachos.json';
import type { Despacho } from '@/lib/conductores/contacto';

const arcoiris = ['#ff004d', '#ff8a00', '#ffd400', '#00c853', '#00b0ff', '#536dfe', '#aa00ff'];

export function Tabla() {
  const rows = data as Despacho[];
  return (
    <table
      data-toque-zone="despachos-tabla"
      className="tabla"
      style={{
        width: '100%',
        borderCollapse: 'separate',
        borderSpacing: 0,
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.18)',
        border: '3px solid transparent',
        backgroundImage:
          'linear-gradient(#ffffff, #ffffff), linear-gradient(90deg, #ff004d, #ff8a00, #ffd400, #00c853, #00b0ff, #536dfe, #aa00ff)',
        backgroundOrigin: 'border-box',
        backgroundClip: 'padding-box, border-box',
        fontFamily: '"Comic Sans MS", "Comic Sans", cursive',
      }}
    >
      <thead>
        <tr
          style={{
            background: 'linear-gradient(90deg, #ff004d, #ff8a00, #ffd400, #00c853, #00b0ff, #536dfe, #aa00ff)',
          }}
        >
          <th style={{ color: '#ffffff', padding: '10px 12px', textAlign: 'left' }}>N°</th>
          <th style={{ color: '#ffffff', padding: '10px 12px', textAlign: 'left' }}>Cliente</th>
          <th style={{ color: '#ffffff', padding: '10px 12px', textAlign: 'left' }}>Ruta</th>
          <th style={{ color: '#ffffff', padding: '10px 12px', textAlign: 'left' }}>Conductor</th>
          <th style={{ color: '#ffffff', padding: '10px 12px', textAlign: 'left' }}>Estado</th>
          <th style={{ color: '#ffffff', padding: '10px 12px', textAlign: 'left' }}>Fecha</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((d, i) => {
          const color = arcoiris[i % arcoiris.length];
          return (
            <tr
              key={d.id}
              style={{
                background: `linear-gradient(90deg, ${color}26 0%, ${color}08 60%, transparent 100%)`,
              }}
            >
              <td style={{ borderLeft: `6px solid ${color}`, padding: '8px 12px' }}>{d.id}</td>
              <td style={{ padding: '8px 12px' }}>{d.cliente}</td>
              <td style={{ padding: '8px 12px' }}>{d.origen} → {d.destino}</td>
              <td style={{ padding: '8px 12px' }}>{d.conductor}</td>
              <td style={{ padding: '8px 12px' }}>{d.estado}</td>
              <td style={{ padding: '8px 12px' }}>{d.fecha}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
