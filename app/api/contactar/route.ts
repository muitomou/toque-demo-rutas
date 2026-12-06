// Contacts a driver WITHOUT ever returning or exposing the phone number (DP-01): the number stays on the server.
// Demo: no real message is sent (fictional data); a real integration would call WhatsApp/SMS from here.
import data from '@/data/despachos.json';
import { contactarConductor, type Despacho } from '@/lib/conductores/contacto';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { despachoId?: unknown } | null;
  if (typeof body?.despachoId !== 'string') return Response.json({ error: 'Falta despachoId' }, { status: 400 });
  const despacho = (data as Despacho[]).find((d) => d.id === body.despachoId);
  if (!despacho) return Response.json({ error: 'Despacho no encontrado' }, { status: 404 });
  if (!contactarConductor(despacho.conductorId)) return Response.json({ error: 'Conductor sin teléfono' }, { status: 404 });
  return Response.json({ ok: true, mensaje: 'Mensaje enviado al conductor' }); // never includes the phone
}
