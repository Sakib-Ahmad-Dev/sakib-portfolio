import { defineConfig } from 'vite';
import { scenes } from './src/scenes/index.js';

// The artwork is written into the HTML at build time, so the page is complete
// before any script runs.
const inlineScenes = {
  name: 'inline-scenes',
  transformIndexHtml: {
    order: 'pre',
    handler: (html) => html.replace(/<!-- art:(\w+) -->/g, (_, id) => scenes[id]),
  },
};

export default defineConfig({ base: './', plugins: [inlineScenes] });
