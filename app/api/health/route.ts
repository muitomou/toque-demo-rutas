// Liveness probe for the smoke tests (R6): the demo app is up.
export const dynamic = 'force-dynamic';
export function GET() {
  return Response.json({ ok: true });
}
