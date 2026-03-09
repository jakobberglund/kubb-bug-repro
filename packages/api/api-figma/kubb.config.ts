import { defineConfig } from '@kubb/core';
import { pluginClient } from '@kubb/plugin-client';
import { pluginOas } from '@kubb/plugin-oas';
import { pluginTs } from '@kubb/plugin-ts';

const figmaSpecPath = require.resolve(
  '@figma/rest-api-spec/openapi/openapi.yaml',
);

const baseURL = 'https://api.figma.com';

export default defineConfig({
  input: {
    path: figmaSpecPath,
  },
  root: '.',
  name: '@folksam/api-figma/generated',
  output: {
    path: './src/lib/generated',
    write: true,
    clean: true,
    extension: undefined,
    barrelType: 'named',
  },
  hooks: {},
  plugins: [
    pluginOas({ validate: true }),
    pluginTs({
      unknownType: 'unknown',
      enumSuffix: '',
    }),
    pluginClient({
      baseURL,
    }),
  ],
});
