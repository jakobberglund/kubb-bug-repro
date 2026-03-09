import { defineConfig, globalIgnores } from 'eslint/config';
import folksamConfig from '@folksam/config-eslint';

export default defineConfig([
  folksamConfig,
  globalIgnores(['dist', 'src/lib/generated']),
]);
