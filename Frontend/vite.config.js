import { defineConfig } from "vite";
import react from "@vitejs/plugin-react"; 
import fs from 'fs';
<<<<<<< HEAD
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const isVitest = Boolean(process.env.VITEST);
const frontendNodeModules = path.join(path.dirname(fileURLToPath(import.meta.url)), 'node_modules');
const testDependencyAliases = [
  { find: /^react$/, replacement: path.join(frontendNodeModules, 'react/index.js') },
  { find: /^react\/jsx-runtime$/, replacement: path.join(frontendNodeModules, 'react/jsx-runtime.js') },
  { find: /^react\/jsx-dev-runtime$/, replacement: path.join(frontendNodeModules, 'react/jsx-dev-runtime.js') },
  { find: /^react-dom$/, replacement: path.join(frontendNodeModules, 'react-dom/index.js') },
  { find: /^react-dom\/client$/, replacement: path.join(frontendNodeModules, 'react-dom/client.js') },
  { find: /^react-router-dom$/, replacement: path.join(frontendNodeModules, 'react-router-dom/dist/index.mjs') },
  { find: /^@testing-library\/react$/, replacement: path.join(frontendNodeModules, '@testing-library/react/dist/@testing-library/react.esm.js') },
  { find: /^@testing-library\/user-event$/, replacement: path.join(frontendNodeModules, '@testing-library/user-event/dist/esm/index.js') },
  { find: /^@react-oauth\/google$/, replacement: path.join(frontendNodeModules, '@react-oauth/google/dist/index.esm.js') },
];

export default defineConfig({
  plugins: [react()], 
  resolve: {
    alias: isVitest ? testDependencyAliases : [],
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './setupTests.js',
    include: ['../test/frontend/**/*.{test,spec}.{js,jsx,ts,tsx}'],
=======
import path from 'path';
import { fileURLToPath } from 'url';

const FRONTEND = path.dirname(fileURLToPath(import.meta.url));
// Vitest define VITEST=true. Solo en ese caso la raíz sube a la carpeta del
// proyecto para poder ejecutar las pruebas de <raíz>/test/frontend.
const ES_VITEST = Boolean(process.env.VITEST);

// Las pruebas viven fuera de Frontend/, así que sus imports "desnudos"
// (react, vitest, @testing-library/*) se resuelven contra Frontend/node_modules.
const resolverDesdeFrontend = {
  name: 'resolver-desde-frontend',
  enforce: 'pre',
  async resolveId(source, importer, opts) {
    if (!ES_VITEST || !importer) return null;
    const esBare = !source.startsWith('.') && !source.startsWith('/') && !path.isAbsolute(source);
    const desdeTests = importer.replace(/\\/g, '/').includes('/test/frontend/');
    if (!esBare || !desdeTests) return null;
    return this.resolve(source, path.join(FRONTEND, 'index.html'), { ...opts, skipSelf: true });
  },
};

export default defineConfig({
  root: ES_VITEST ? path.resolve(FRONTEND, '..') : undefined,
  plugins: [react(), resolverDesdeFrontend], 
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: path.join(FRONTEND, 'setupTests.js'),
    include: ['Frontend/src/**/*.test.{js,jsx}', 'test/frontend/**/*.test.{js,jsx}'],
    exclude: ['**/node_modules/**'],
>>>>>>> e1f1e252c68ec298e4ab4c0ce541d7a55661cf6c
  },
  server: {
    fs: {
      allow: isVitest ? [path.resolve(process.cwd(), '..')] : undefined,
    },
    host: `localhost`,
    port: 5173,
    https: fs.existsSync('certs/private.key') && fs.existsSync('certs/certificate.crt')
      ? {
          key: fs.readFileSync('certs/private.key'),
          cert: fs.readFileSync('certs/certificate.crt'),
        }
      : undefined,
    proxy: {
      "/api": {
<<<<<<< HEAD
        target: "https://manuel-4zg4.onrender.com",
=======
        target: "https://ahorrapp-react.onrender.com",
>>>>>>> e1f1e252c68ec298e4ab4c0ce541d7a55661cf6c
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
