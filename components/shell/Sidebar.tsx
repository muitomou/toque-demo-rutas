// Left navigation of the platform. Only Despachos exists in this demo; the other sections are shown but not navigable.
const SECTIONS = ['Despachos', 'Flota', 'Conductores', 'Clientes', 'Reportes'] as const;
const ACTIVE = 'Despachos';

export function Sidebar() {
  return (
    <nav className="side" aria-label="Secciones">
      <ul>
        {SECTIONS.map((name) => (
          <li key={name}>
            {name === ACTIVE ? (
              <a href="/despachos" aria-current="page" className="side-item side-item-active">{name}</a>
            ) : (
              <span className="side-item side-item-off" aria-disabled="true">{name}</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
