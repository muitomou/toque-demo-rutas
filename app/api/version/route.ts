// Which commit is in production? Vercel sets VERCEL_GIT_COMMIT_SHA at build time; used by the smoke tests (R6) to check a merge reached prod.
export const dynamic = 'force-dynamic';
export function GET() {
  return Response.json({ sha: process.env.VERCEL_GIT_COMMIT_SHA ?? 'local' });
}
