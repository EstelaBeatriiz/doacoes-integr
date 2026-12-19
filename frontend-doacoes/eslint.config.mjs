import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const FRAMEWORK_IMPORTS = ['react', 'react-dom', 'next', 'next/*'];

/** Regra de dependência: camadas internas não conhecem as externas. */
function forbidImports(files, groups, message, ignores = []) {
  return {
    files,
    // testes são pontos de composição legítimos: podem montar implementações concretas
    ignores: ['**/*.test.{ts,tsx}', ...ignores],
    rules: {
      'no-restricted-imports': ['error', { patterns: [{ group: groups, message }] }],
    },
  };
}

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'out/**', 'node_modules/**', 'next-env.d.ts']),

  forbidImports(
    ['src/domain/**/*.{ts,tsx}'],
    ['@/application/*', '@/infrastructure/*', '@/presentation/*', '@/app/*', ...FRAMEWORK_IMPORTS],
    'domain é o núcleo: não pode depender de application, infrastructure, presentation ou frameworks.',
  ),
  forbidImports(
    ['src/application/**/*.{ts,tsx}'],
    ['@/infrastructure/*', '@/presentation/*', '@/app/*', ...FRAMEWORK_IMPORTS],
    'application só conhece domain e abstrações (ports): nada de infraestrutura, UI ou frameworks.',
  ),
  forbidImports(
    ['src/presentation/**/*.{ts,tsx}'],
    ['@/infrastructure/*'],
    'presentation depende de abstrações (application/domain). Só o provider de DI conhece a infraestrutura.',
    ['src/presentation/providers/**'],
  ),
]);
