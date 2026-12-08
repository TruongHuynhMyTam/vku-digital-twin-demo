// SPDX-License-Identifier: Apache-2.0
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { synapseDxTwinPlugin } from './server/synapsedxPlugin';

export default defineConfig({
  plugins: [react(), tailwindcss(), synapseDxTwinPlugin()],
  server: {
    port: 5179,
    strictPort: true,
  },
});
