import { defineConfig } from 'vitest/config';
import { resolve } from 'node:path';

export default defineConfig({
  oxc: { jsx: { runtime: 'automatic' } }, // tsconfig uses jsx:preserve for Next; tests need real JSX
  resolve: { alias: { '@': resolve(__dirname) } },
  test: { include: ['tests/**/*.test.ts'] },
});
