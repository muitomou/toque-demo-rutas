'use client';
// Botón amarillo de exportación a Excel. Genera un CSV (compatible con Excel, con BOM
// para que los acentos se vean bien) y lo descarga en el navegador.
// Recibe las filas como props desde el servidor: no importa datos personales ni teléfonos.

export type FilaExport = {
  id: string;
  cliente: string;
  ruta: string;
  conductor: string;
  estado: string;
  fecha: string;
};

function celda(valor: string): string {
  return `"${valor.replace(/"/g, '""')}"`;
}

export function ExportarExcel({ rows }: { rows: FilaExport[] }) {
  function exportar() {
    const encabezado = ['N°', 'Cliente', 'Ruta', 'Conductor', 'Estado', 'Fecha'];
    const lineas = [
      encabezado.map(celda).join(';'),
      ...rows.map((r) => [r.id, r.cliente, r.ruta, r.conductor, r.estado, r.fecha].map(celda).join(';')),
    ];
    // BOM + separador ';': Excel en Chile abre el archivo con los acentos correctos
    const blob = new Blob(['\ufeff' + lineas.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'despachos.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      type="button"
      onClick={exportar}
      style={{
        background: '#F2B705',
        color: '#111111',
        fontWeight: 700,
        border: '1px solid #111111',
        borderRadius: 8,
        padding: '8px 16px',
        fontSize: 14,
        cursor: 'pointer',
      }}
    >
      Exportar en Excel
    </button>
  );
}
