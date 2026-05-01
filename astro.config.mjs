import { defineConfig } from 'astro/config'
import tailwind from '@astrojs/tailwind'

export default defineConfig({
  site: 'https://declared-md.github.io',
  base: '/site/',
  integrations: [tailwind({ applyBaseStyles: false })],
  output: 'static',
  vite: {
    build: {
      rollupOptions: {
        external: [/pagefind/],
      },
    },
  },
})
