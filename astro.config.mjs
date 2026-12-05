// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://caseycarroll.github.io/',
  fonts: [{
    provider: fontProviders.local(),
    name: "Allo",
    cssVariable: "--font-allo",
    options: {
      variants: [{
        src: ['./src/assets/fonts/AlloVariable-500to700-Round75-Text.woff2'],
        weight: "500 700",
        display: "block"
      }]
    }
  }]
});
