import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { metadata, origin, routes } from './src/data/metadata.ts'

function head(path: string) {
  const page = metadata(path)
  const escape = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
  const title = escape(page.title)
  const description = escape(page.description)
  return `<title>${title}</title>
    <link rel="canonical" href="${page.url}" />
    <meta name="description" content="${description}" />
    <meta property="og:url" content="${page.url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />`
}

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'portfolio-metadata',
    transformIndexHtml(html, ctx) {
      return ctx.server ? html.replace('<!-- route-head -->', head('/')) : html
    },
    // Social crawlers read the first HTML response without executing React.
    writeBundle({ dir }) {
      if (!dir) return
      const template = readFileSync(join(dir, 'index.html'), 'utf8')
      if (!template.includes('<!-- route-head -->')) throw new Error('Missing route metadata slot')
      for (const path of routes) {
        const folder = join(dir, path)
        mkdirSync(folder, { recursive: true })
        writeFileSync(join(folder, 'index.html'), template.replace('<!-- route-head -->', head(path)))
      }
      const urls = routes.map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n')
      writeFileSync(join(dir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>\n`)
      writeFileSync(join(dir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
    },
  }],
})
