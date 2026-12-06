export function Filtros() {
  return (
    <div data-toque-zone="filtros" className="filtros" style={{ fontFamily: "'Comic Sans MS', 'Comic Sans', cursive" }}>
      <label>Estado <select defaultValue="todos"><option value="todos">Todos</option><option>En ruta</option><option>Pendiente</option><option>Entregado</option></select></label>
      <label>Cliente <input placeholder="Buscar cliente…" /></label>
    </div>
  );
}
