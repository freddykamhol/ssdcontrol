import { defineConfig, loadEnv } from 'vite'
import { inquiryApi } from './server/inquiry.mjs'

export default defineConfig(({ mode }) => {
  function configure(server) {
    server.middlewares.use(inquiryApi(loadEnv(mode, process.cwd(), 'SMTP_')))
  }

  return {
    plugins: [{
      name: 'ssdcontrol-inquiry',
      configureServer: configure,
      configurePreviewServer: configure,
    }],
  }
})
