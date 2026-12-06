import { Filtros } from '@/components/despachos/Filtros';
import { Tabla } from '@/components/despachos/Tabla';
import { AYUDA } from '@/content/ayuda';

export default function Despachos() {
  return (
    <main>
      <h1 data-toque-zone="despachos-titulo">Despachos del día</h1>
      <p data-toque-zone="textos-ayuda" className="ayuda">{AYUDA}</p>
      <Filtros />
      <Tabla />
    </main>
  );
}
