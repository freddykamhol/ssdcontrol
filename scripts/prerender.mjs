import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const output = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', output), 'utf8')
const root = '<div id="root"></div>'
if (!template.includes(root)) throw new Error('Das HTML-Template enthält keinen leeren React-Einstieg.')

const origin = 'https://ssdalarm.de'
const pages = [
  {
    pathname: '/', directory: '', title: 'Schulsanitätsdienst organisieren | SSDcontrol',
    description: 'Organisieren Sie den Schulsanitätsdienst an Ihrer Schule. Alarmieren Sie Schulsanitäter per Handy, dokumentieren Sie Einsätze und prüfen Sie das Erste-Hilfe-Material.',
  },
  {
    pathname: '/impressum', directory: 'impressum/', title: 'Impressum | SSDcontrol',
    description: 'Anbieterkennzeichnung und Kontaktdaten von Karam Azmy Media, dem Betreiber der SSDcontrol-Website.',
  },
  {
    pathname: '/datenschutz', directory: 'datenschutz/', title: 'Datenschutzerklärung | SSDcontrol',
    description: 'Datenschutzhinweise zur SSDcontrol-Website, zum Anfrageformular, zum E-Mail-Versand und zu Cookie-Einstellungen.',
  },
]

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      name: 'SSDcontrol',
      url: `${origin}/`,
      inLanguage: 'de-DE',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${origin}/#software`,
      name: 'SSDcontrol',
      url: `${origin}/`,
      description: pages[0].description,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Webbrowser',
      inLanguage: 'de-DE',
      featureList: [
        'Alarmierung von Schulsanitätsteams über DIVERA',
        'Einsatzprotokolle und Einsatzdokumentation',
        'Verwaltung von Sanitätern, Teams und Lehrgängen',
        'Verwaltung von Erste-Hilfe-Material und Lagerorten',
      ],
    },
  ],
}

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

const vite = await createServer({
  mode: 'production',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, watch: null },
})

try {
  const { renderPage } = await vite.ssrLoadModule('/src/prerender.tsx')

  for (const { pathname, directory, title, description } of pages) {
    const target = new URL(directory, output)
    const url = new URL(pathname, origin).href
    const metadata = [
      `<link rel="canonical" href="${escapeHtml(url)}" />`,
      '<meta property="og:type" content="website" />',
      '<meta property="og:locale" content="de_DE" />',
      '<meta property="og:site_name" content="SSDcontrol" />',
      `<meta property="og:url" content="${escapeHtml(url)}" />`,
      `<meta property="og:title" content="${escapeHtml(title)}" />`,
      `<meta property="og:description" content="${escapeHtml(description)}" />`,
    ]
    if (pathname === '/') {
      metadata.push(`<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>`)
    }
    const html = template
      .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/?>/, () => `<meta name="description" content="${escapeHtml(description)}" />`)
      .replace('</head>', () => `    ${metadata.join('\n    ')}\n  </head>`)
      .replace(root, () => `<div id="root">${renderPage(pathname)}</div>`)
    await mkdir(target, { recursive: true })
    await writeFile(new URL('index.html', target), html)
    console.log(`dist/${directory}index.html`)
  }

  const locations = pages.map(({ pathname }) => `  <url><loc>${escapeHtml(new URL(pathname, origin).href)}</loc></url>`)
  await writeFile(new URL('sitemap.xml', output), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...locations,
    '</urlset>',
    '',
  ].join('\n'))
  await writeFile(new URL('robots.txt', output), `User-agent: *\nDisallow: /api/\nSitemap: ${origin}/sitemap.xml\n`)
} finally {
  await vite.close()
}
