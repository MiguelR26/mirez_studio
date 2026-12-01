import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleContactRequest } from './api/contact.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function createLocaleRedirectMiddleware() {
  return (req, res, next) => {
    const rawUrl = req.url || '';
    const queryIndex = rawUrl.indexOf('?');
    const pathname = queryIndex === -1 ? rawUrl : rawUrl.slice(0, queryIndex);
    const query = queryIndex === -1 ? '' : rawUrl.slice(queryIndex);

    if (pathname === '/en') {
      res.statusCode = 308;
      res.setHeader('Location', `/en/${query}`);
      res.end();
      return;
    }

    next();
  };
}

function createContactApiMiddleware(serverEnv) {
  return async (req, res, next) => {
    const pathname = req.url?.split('?')[0];
    if (pathname !== '/api/contact') {
      return next();
    }

    try {
      const mergedEnv = { ...serverEnv, ...process.env };
      await handleContactRequest(req, res, mergedEnv);
    } catch (err) {
      next(err);
    }
  };
}

function mirezServerPlugin(serverEnv) {
  return {
    name: 'mirez-server-middlewares',
    configureServer(server) {
      server.middlewares.use(createLocaleRedirectMiddleware());
      server.middlewares.use(createContactApiMiddleware(serverEnv));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createLocaleRedirectMiddleware());
      server.middlewares.use(createContactApiMiddleware(serverEnv));
    },
  };
}

export default defineConfig(({ mode }) => {
  // Load server-only env variables (empty prefix) without exposing them to client code
  const serverEnv = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), tailwindcss(), mirezServerPlugin(serverEnv)],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          en: path.resolve(__dirname, 'en/index.html'),
        },
      },
    },
  };
});
