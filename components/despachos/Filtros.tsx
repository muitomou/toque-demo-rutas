const comicSans = { fontFamily: '"Comic Sans MS", "Comic Sans", cursive' } as const;

export function Filtros() {
  return (
    <div data-toque-zone="filtros" className="filtros" style={comicSans}>
      <label>Estado <select defaultValue="todos" style={comicSans}><option value="todos">Todos</option><option>En ruta</option><option>Pendiente</option><option>Entregado</option></select></label>
      <label>Cliente <input placeholder="Buscar cliente…" style={comicSans} /></label>
    </div>
  );
}
