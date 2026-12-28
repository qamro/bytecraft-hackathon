import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'

// Vercel provides the production domain at build time; social previews need an absolute URL.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const social = {
  name: 'social-image',
  transformIndexHtml: () => host ? [{ tag: 'meta', attrs: { property: 'og:image', content: `https://${host}/og.png` }, injectTo: 'head' as const }] : [],
}

export default defineConfig({ plugins: [react(), tailwind(), social] })
