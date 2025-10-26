import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import dts from 'vite-plugin-dts';

export default defineConfig(({ command }) => {
  const isServe = command === 'serve';

  return {
    plugins: [
      react(),
      !isServe &&
        dts({
          insertTypesEntry: true,
          include: ['src'],
          exclude: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
        }),
    ].filter(Boolean),
    resolve: {
      alias: {
        '@rjsf-builder': resolve(__dirname, './src'),
      },
    },
    root: isServe ? 'dev' : undefined,
    build: isServe
      ? undefined
      : {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'RJSFBuilder',
      formats: ['es', 'umd'],
      fileName: (format) => `rjsf-builder.${format === 'es' ? 'js' : 'umd.cjs'}`,
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        '@rjsf/core',
        '@rjsf/utils',
        '@rjsf/validator-ajv8',
      ],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'jsxRuntime',
          '@rjsf/core': 'RJSFCore',
          '@rjsf/utils': 'RJSFUtils',
          '@rjsf/validator-ajv8': 'RJSFValidatorAjv8',
        },
      },
    },
    sourcemap: true,
    cssCodeSplit: false,
  },
  };
});
