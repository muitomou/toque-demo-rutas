# toque-demo-rutas

App demo de Toque: **Plataforma Rutas** de *Rutas SpA* (tabla de despachos). Desplegada en Vercel = "producción".
`toque.harness.yaml` define qué zonas puede cambiar el editor; cada zona está marcada con `data-toque-zone`.

- `npm install && npm run dev` · `npm run typecheck`
- `NEXT_PUBLIC_TOQUE_OVERLAY=1` carga el overlay de Toque (solo en la copia de prueba).
- Los datos son JSON ficticios (`data/despachos.json`).
