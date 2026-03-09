import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';

// https://vite.dev/config/
export default defineConfig({
  plugins: [tsconfigPaths()],
  build: {
    minify: false,
    lib: {
      entry: 'src/index.ts',
      name: 'ApiFigma',
      formats: ['es'],
      fileName: 'api-figma',
    },
  },
});
