import { afterEach, describe, expect, it } from 'vitest';
import { GET as health } from '@/app/api/health/route';
import { GET as version } from '@/app/api/version/route';

describe('R6 · /api/health y /api/version', () => {
  const original = process.env.VERCEL_GIT_COMMIT_SHA;
  afterEach(() => {
    if (original === undefined) delete process.env.VERCEL_GIT_COMMIT_SHA;
    else process.env.VERCEL_GIT_COMMIT_SHA = original;
  });

  it('health responde { ok: true }', async () => {
    expect(await health().json()).toEqual({ ok: true });
  });
  it('version devuelve el SHA que pone Vercel', async () => {
    process.env.VERCEL_GIT_COMMIT_SHA = 'abc1234def';
    expect(await version().json()).toEqual({ sha: 'abc1234def' });
  });
  it('version devuelve "local" fuera de Vercel', async () => {
    delete process.env.VERCEL_GIT_COMMIT_SHA;
    expect(await version().json()).toEqual({ sha: 'local' });
  });
});
