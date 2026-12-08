import express from 'express'
import { rateLimit } from 'express-rate-limit'
import nodemailer from 'nodemailer'

const emailAddress = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/

export function inquiryApi(env) {
  const app = express()
  app.disable('x-powered-by')

  const host = env.SMTP_HOST?.trim()
  const port = Number(env.SMTP_PORT || 587)
  const secure = env.SMTP_SECURE === undefined ? port === 465 : env.SMTP_SECURE === 'true'
  const from = env.SMTP_FROM?.trim()
  const to = env.SMTP_TO?.trim()
  const ready = Boolean(host && Number.isInteger(port) && port > 0 && port <= 65535 &&
    env.SMTP_USER && env.SMTP_PASS && emailAddress.test(from ?? '') && emailAddress.test(to ?? '') &&
    (env.SMTP_SECURE === undefined || /^(true|false)$/.test(env.SMTP_SECURE)))

  const transport = ready ? nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: !secure,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
  }) : null

  app.use('/api/anfrage', (_req, res, next) => {
    res.set('Cache-Control', 'no-store')
    next()
  })

  app.get('/api/anfrage', (_req, res) => res.json({ available: ready }))

  app.post('/api/anfrage', rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: 'Zu viele Anfragen. Bitte versuchen Sie es später erneut.' },
  }), express.json({ limit: '16kb' }), async (req, res) => {
    if (!transport) return res.status(503).json({ error: 'Der Online-Versand ist derzeit nicht eingerichtet.' })

    const fields = req.body ?? {}
    const institution = readField(fields.einrichtung, 200)
    const name = readField(fields.name, 120)
    const email = readField(fields.email, 254)
    const message = readField(fields.nachricht ?? '', 2500)
    if (!institution || !name || /[\r\n]/.test(name) || !email || !emailAddress.test(email) || message === null) {
      return res.status(400).json({ error: 'Bitte prüfen Sie Einrichtung, Name, E-Mail und Nachricht.' })
    }

    try {
      const delivery = await transport.sendMail({
        from,
        to,
        replyTo: { name, address: email },
        subject: 'SSDcontrol · Neue Angebotsanfrage',
        text: [
          `Einrichtung: ${institution}`,
          `Name: ${name}`,
          `Dienstliche E-Mail: ${email}`,
          '',
          message || 'Keine zusätzliche Nachricht.',
        ].join('\n'),
      })
      if (delivery.accepted.length === 0) throw new Error('SMTP recipient not accepted')
      return res.json({ sent: true })
    } catch {
      return res.status(502).json({ error: 'Die Anfrage konnte nicht übermittelt werden. Bitte versuchen Sie es später erneut.' })
    }
  })

  app.use((error, _req, res, next) => {
    if (res.headersSent) return next(error)
    const status = error.status === 413 ? 413 : 400
    res.status(status).json({ error: status === 413 ? 'Die Anfrage ist zu lang.' : 'Die Anfrage konnte nicht gelesen werden.' })
  })
  return app
}

function readField(value, maxLength) {
  if (typeof value !== 'string' || value.length > maxLength) return null
  return value.trim()
}
