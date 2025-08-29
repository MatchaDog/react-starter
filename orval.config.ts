import { defineConfig } from 'orval'

export default defineConfig({
  api: {
    input: {
      target: './src/restful/swagger.json',
    },
    output: {
      mode: 'tags-split',
      target: '.',
      schemas: './model',
      fileExtension: '.api.ts',
      client: 'react-query',
      httpClient: 'fetch',
      namingConvention: 'kebab-case',
      workspace: './src/restful/generated',
      biome: true,
      override: {
        mutator: {
          path: '../../utils/request.ts',
          name: 'requestClient',
        },
      },
    },
  },
  ['api-zod']: {
    input: {
      target: './src/restful/swagger.json',
    },
    output: {
      mode: 'tags-split',
      client: 'zod',
      target: '.',
      schemas: './model',
      biome: true,
      fileExtension: '.zod.ts',
      namingConvention: 'kebab-case',
      workspace: './src/restful/generated',
    },
  },
})
