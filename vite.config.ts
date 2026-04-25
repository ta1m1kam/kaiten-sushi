import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';
import UnoCSS from 'unocss/vite';

export default defineConfig({
  base: '/kaiten-sushi/',
  plugins: [UnoCSS(), solid()],
  server: { port: 5173, host: '127.0.0.1' },
});
