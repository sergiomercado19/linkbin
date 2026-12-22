import { defineConfig, type Preset } from '@vite-pwa/assets-generator/config';

const background = '#0f172a';

// Padded icons sit on the same navy as the mark, so the padding blends in instead of showing a white frame.
const preset: Preset = {
  transparent: {
    sizes: [64, 192, 512],
    favicons: [[48, 'favicon.ico']],
  },
  maskable: {
    sizes: [512],
    padding: 0.15,
    resizeOptions: { background },
  },
  apple: {
    sizes: [180],
    padding: 0.12,
    resizeOptions: { background },
  },
};

export default defineConfig({
  preset,
  images: ['public/favicon.svg'],
});
