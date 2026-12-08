import { renderToString } from 'react-dom/server'
import { Site } from './site'

export function renderPage(pathname: string) {
  return renderToString(<Site pathname={pathname} />)
}
