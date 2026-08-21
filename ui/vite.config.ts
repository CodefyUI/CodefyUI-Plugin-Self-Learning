import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';
import { resolve } from 'path';

export default defineConfig(({ command }) => ({
  plugins: [react(), cssInjectedByJsPlugin()],
  // Production mode only during build; the tests need the dev React build so
  // React.act (required by @testing-library/react) is available.
  define: command === 'build'
    ? { 'process.env.NODE_ENV': JSON.stringify('production') }
    : {},
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.tsx'),
      formats: ['es'],
      fileName: () => 'index.js',
    },
    outDir: resolve(__dirname, '../frontend'),
    emptyOutDir: true,
    rollupOptions: { output: { inlineDynamicImports: true } },
    cssCodeSplit: false,
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['src/test/setup.ts'],
    passWithNoTests: true,
    coverage: {
      provider: 'v8',
      reporter: ['text-summary', 'text'],
      all: true,
      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.test.{ts,tsx}',
        'src/**/*.d.ts',
        'src/test/**',
        'src/sdk/**',
        // Browser-only: jsdom cannot lay out or rasterize, and cannot print.
        // Covered by docs/manual-test-plan.md instead.
        'src/host/capture.ts',
        'src/host/download.ts',
        // Type declarations and nothing else - the seam every phase is written
        // against. It compiles to an empty module, so it can only ever report
        // as a hole that no test is able to fill.
        'src/host/ports.ts',
        // Presentation and React glue. Every decision these make is taken
        // somewhere that IS tested: prepareCanvas hands the canvas over,
        // buildPhase builds the graph, produceLesson decides what stops a run
        // and what goes in the archive. What is left here is markup, form
        // state and wiring, which a test could only assert by restating it.
        //
        // Worth knowing what that costs: the one rule with judgement in it is
        // two lines of useLessonRun - a step that has already failed stays
        // failed, so a later progress event cannot paint over the reason a run
        // stopped - and reaching it needs a render harness.
        'src/ui/App.tsx',
        'src/ui/panels/*.tsx',
        'src/ui/useLessonRun.ts',
      ],
      thresholds: {
        statements: 90,
        lines: 90,
        functions: 85,
        branches: 80,
      },
    },
  },
}));
