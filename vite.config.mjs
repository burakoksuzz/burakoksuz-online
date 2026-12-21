import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const rootDir = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
        wef2027: resolve(rootDir, 'wef-2027/index.html'),
        claudeWidgetPromptlari: resolve(rootDir, 'claude-widget-promptlari/index.html'),
      },
    },
  },
});
