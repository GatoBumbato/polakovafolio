import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** Keeps a folder from importing the layers above it. */
const layer = (files, above) => ({
  files: [files],
  ignores: ['**/*.test.ts'],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: [{ group: above.map((dir) => `@/${dir}/**`), message: 'This imports from a layer above.' }],
      },
    ],
  },
});

export default defineConfig([
  globalIgnores(['dist', 'public']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.strict,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: { ecmaVersion: 2022, globals: globals.browser },
  },
  {
    files: ['scripts/**/*.mjs', '*.js'],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  // The layers of the app: each may import from the ones below it, never from above. See docs/ARCHITECTURE.md.
  layer('src/content/**', ['components', 'pages', 'app', 'hooks', 'lib', 'prerender']),
  layer('src/{lib,hooks,app}/**', ['components', 'pages', 'prerender']),
  layer('src/components/ui/**', ['components/{case,home,work,game,layout}', 'pages', 'prerender']),
  layer('src/components/**', ['pages', 'prerender']),
]);
