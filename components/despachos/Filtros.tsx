export function Filtros() {
  return (
    <div data-toque-zone="filtros" className="filtros" style={{ flexWrap: 'wrap', alignItems: 'center' }}>
      <label>
        Filtrar por estado
        <select defaultValue="todos">
          <option value="todos">Todos</option>
          <option>En ruta</option>
          <option>Pendiente</option>
          <option>Entregado</option>
        </select>
      </label>
      <label>
        Buscar cliente
        <input placeholder="Escribe el nombre del cliente…" />
      </label>
      <span style={{ fontSize: 13, color: '#5e5e5a' }}>Combina ambos para acotar la lista.</span>
    </div>
  );
}
