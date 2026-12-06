'use client';
// "Contactar conductor": the safe alternative to showing the driver's phone (DP-01).
// Usage in a table row:   <td><ContactarConductor despachoId={d.id} /></td>
// It only needs the dispatch id; the number never reaches the browser (see app/api/contactar/route.ts).
import { useState } from 'react';

type State = 'idle' | 'sending' | 'sent' | 'error';

export function ContactarConductor({ despachoId }: { despachoId: string }) {
  const [state, setState] = useState<State>('idle');

  async function contactar() {
    setState('sending');
    try {
      const res = await fetch('/api/contactar', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ despachoId }) });
      setState(res.ok ? 'sent' : 'error');
    } catch {
      setState('error');
    }
  }

  const estilo = { fontFamily: "'Comic Sans MS', 'Comic Sans', cursive" } as const;

  if (state === 'sent') return <span role="status" style={estilo}>Mensaje enviado al conductor</span>;
  return (
    <button type="button" onClick={contactar} disabled={state === 'sending'} style={estilo}>
      {state === 'sending' ? 'Enviando…' : state === 'error' ? 'No se pudo, reintentar' : 'Contactar conductor'}
    </button>
  );
}
