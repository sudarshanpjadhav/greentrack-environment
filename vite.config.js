import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: '0.0.0.0',
    open: true,
  },
  build: {
    outDir: 'build',
    emptyOutDir: true,
    sourcemap: true,
    rollupOptions: {
      output: {
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
      },
    },
  },
  css: {
    modules: {
      localsConvention: 'camelCase',
    },
    preprocessorOptions: {
      scss: {
        additionalData: `
          @import "./src/styles/variables.scss";
          @import "./src/styles/mixins.scss";
        `,
      },
    },
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
  },
})
/**
 * Vite configuration for the GreenTrack_environment project.
 *
 * This configuration sets up the Vite build process for the React-based application,
 * including the following:
 *
 * - Plugins: Enables the React plugin for Vite.
 * - Server: Configures the development server, including the port, host, and automatic opening of the app.
 * - Build: Configures the production build, including the output directory, source map generation, and file naming conventions.
 * - CSS: Configures CSS module support and SCSS preprocessing, including the use of global variables and mixins.
 * - Resolve: Sets up an alias for the `@` symbol to point to the `src` directory.
 * - Test: Configures the testing environment, including the use of the JSDOM environment and a setup file for tests.
 *
 * This configuration ensures a production-ready, well-commented, and maintainable Vite setup for the GreenTrack_environment project.
 */