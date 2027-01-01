import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

// The one setting for where the site lives. A deploy fills it in, so a custom domain needs no code change.
const base = `${(process.env.BASE_PATH ?? '').replace(/\/+$/, '')}/`

function githubPagesFiles() {
  let outDir
  return {
    name: 'github-pages-files',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const index = join(outDir, 'index.html')
      // Pages serves 404.html for unknown paths, which lets direct links open.
      copyFileSync(index, join(outDir, '404.html'))
      const ads = JSON.parse(readFileSync('src/data/ads.json', 'utf8'))
      // Ads that live in the database get a page too, so their direct links are not answered "not found".
      const slugs = new Set([...ads.map((a) => a.slug), ...Object.keys(JSON.parse(readFileSync('sources/ads.json', 'utf8')))])
      for (const page of ['contact', 'submit', 'rights', ...[...slugs].map((slug) => `ads/${slug}`)]) {
        mkdirSync(join(outDir, page), { recursive: true })
        copyFileSync(index, join(outDir, page, 'index.html'))
      }
      writeFileSync(join(outDir, '.nojekyll'), '')
    },
  }
}

export default defineConfig({ base, plugins: [react(), githubPagesFiles()] })
