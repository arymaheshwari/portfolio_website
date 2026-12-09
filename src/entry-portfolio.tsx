import { renderToString } from 'react-dom/server'
import { StaticPortfolio } from './portfolio/StaticPortfolio'

export function renderPortfolio() {
  return renderToString(<StaticPortfolio />)
}
