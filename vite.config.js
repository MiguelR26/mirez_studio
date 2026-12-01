import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleContactRequest } from './api/contact.js';

function createContactApiMiddleware(serverEnv) {
  return async (req, res, next) => {
    const pathname = req.url?.split('?')[0];
    if (pathname !== '/api/contact') {
      return next();
    }

    const mergedEnv = { ...process.env, ...serverEnv };
    await handleContactRequest(req, res, mergedEnv);
  };
}

function contactApiPlugin(serverEnv) {
  return {
    name: 'mirez-contact-api',
    configureServer(server) {
      server.middlewares.use(createContactApiMiddleware(serverEnv));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createContactApiMiddleware(serverEnv));
    },
  };
}

export default defineConfig(({ mode }) => {
  // Load server-only env variables (empty prefix) without exposing them to client code
  const serverEnv = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react(), tailwindcss(), contactApiPlugin(serverEnv)],
  };
});
