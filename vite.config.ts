import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

/**
 * The preview proxy forwards the sandbox hostname in the Host header, so the
 * dev server has to accept it. Only extended inside the sandbox preview.
 */
const allowedHosts = ['localhost', '127.0.0.1'];
if (process.env.BASE44_PREVIEW_MODE === '1') {
  allowedHosts.push('.e2b.app', '.imported.base44-preview.app');
  if (process.env.BASE44_SANDBOX_HOST_DOMAIN) {
    allowedHosts.push(`.${process.env.BASE44_SANDBOX_HOST_DOMAIN}`);
  }
  if (process.env.BASE44_PUBLIC_HOST_SUFFIX) {
    allowedHosts.push(`3000-${process.env.BASE44_PUBLIC_HOST_SUFFIX}`);
  }
}

const isPreview = process.env.BASE44_PREVIEW_MODE === '1';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: true,
    port: 3000,
    strictPort: true,
    allowedHosts,
    // Bind mounts inside the sandbox don't always emit inotify events.
    watch: isPreview ? { usePolling: true, interval: 300 } : undefined,
  },
});
