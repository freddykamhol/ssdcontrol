import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const output = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', output), 'utf8')
const root = '<div id="root"></div>'
if (!template.includes(root)) throw new Error('Das HTML-Template enthält keinen leeren React-Einstieg.')

const vite = await createServer({
  mode: 'production',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
})

try {
  const { renderPage } = await vite.ssrLoadModule('/src/prerender.tsx')
  const pages = [
    { pathname: '/', directory: '', title: 'SSDcontrol – Software für den Schulsanitätsdienst' },
    { pathname: '/impressum', directory: 'impressum/', title: 'Impressum · SSDcontrol' },
    { pathname: '/datenschutz', directory: 'datenschutz/', title: 'Datenschutzerklärung · SSDcontrol' },
  ]

  for (const { pathname, directory, title } of pages) {
    const target = new URL(directory, output)
    const html = template
      .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
      .replace(root, () => `<div id="root">${renderPage(pathname)}</div>`)
    await mkdir(target, { recursive: true })
    await writeFile(new URL('index.html', target), html)
    console.log(`dist/${directory}index.html`)
  }
} finally {
  await vite.close()
}
