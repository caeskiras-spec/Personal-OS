import { build } from 'esbuild'
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import postcss from 'postcss'
import tailwind from 'tailwindcss'
import config from '../tailwind.config.js'

// Only this entry point substitutes fixtures. Next.js never imports demo code.
const { outputFiles, metafile } = await build({
  metafile: true,
  entryPoints: ['demo/preview.jsx'],
  loader: { '.js': 'jsx' },
  write: false, bundle: true, minify: true, jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  plugins: [{
    name: 'local-fixtures',
    setup(builder) {
      builder.onResolve({ filter: /^(next\/navigation|\.\.\/\.\.\/lib\/(store|supabase|db\/.+))$/ },
        () => ({ path: resolve('demo/fixtures.js') }))
    },
  }],
})

const source = await readFile('app/globals.css', 'utf8')
const { css } = await postcss([tailwind({
  ...config, content: [...config.content, './demo/preview.jsx'],
})]).process(source.replace(/^@import .*$/m, ''), { from: undefined })

// Keep attribution inside the single-file download even when used offline.
const packages = new Set(['node_modules/tailwindcss'])
for (const [path, { bytesInOutput }] of Object.entries(Object.values(metafile.outputs)[0].inputs)) {
  if (!bytesInOutput) continue
  const dir = path.match(/^.*node_modules\/(?:@[^/]+\/)?[^/]+/)?.[0]
  if (dir) packages.add(dir)
  const vendor = path.match(/^.*victory-vendor\/lib-vendor\/[^/]+/)?.[0]
  if (vendor) packages.add(vendor)
}
const notices = [await readFile('LICENSE', 'utf8')]
for (const dir of [...packages].sort()) {
  // The published package omits the top-level Victory license (v37.3.6).
  if (dir === 'node_modules/victory-vendor') {
    notices.push('victory-vendor\n' + await readFile('demo/Victory-LICENSE.txt', 'utf8'))
    continue
  }
  const filename = (await readdir(dir)).find(name => /^licen[cs]e(\.\w+)?$/i.test(name))
  if (!filename) throw new Error('Review missing license in ' + dir)
  notices.push(dir.split('node_modules/').pop() + '\n' + await readFile(resolve(dir, filename), 'utf8'))
}

const html = `<!doctype html>
<html lang="ru" data-theme="dark">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:">
<title>Personal OS · Демо</title>
<style>${css}</style>
<div id="root"></div>
<details class="max-w-6xl mx-auto p-4 text-xs text-text-5">
  <summary class="cursor-pointer">Лицензии · Open source licenses</summary>
  <pre class="whitespace-pre-wrap break-words py-4">${notices.join('\n\n').replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</pre>
</details>
<script>${outputFiles[0].text.replace(/<\/script/gi, '<\\/script')}</script>
</html>`
await mkdir('dist', { recursive: true })
await writeFile('dist/personal-os.html', html)
console.log('Open dist/personal-os.html in your browser.')
