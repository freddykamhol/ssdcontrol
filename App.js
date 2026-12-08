import express from 'express'
import { fileURLToPath } from 'node:url'
import { inquiryApi } from './server/inquiry.mjs'

try {
  process.loadEnvFile(fileURLToPath(new URL('./.env', import.meta.url)))
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}

const app = express()
const dist = new URL('./dist/', import.meta.url)
app.disable('x-powered-by')
app.use(inquiryApi(process.env, console))
for (const page of ['impressum', 'datenschutz']) {
  app.get(`/${page}`, (_req, res) => res.sendFile(fileURLToPath(new URL(`${page}/index.html`, dist))))
}
app.use(express.static(fileURLToPath(dist)))

const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 8080)
app.listen(port, host, () => console.log(`SSDcontrol läuft unter http://${host}:${port}`))
