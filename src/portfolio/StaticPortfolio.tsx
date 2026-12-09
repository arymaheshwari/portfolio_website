import { Portfolio } from './Portfolio'
import '../index.css'

export function StaticPortfolio() {
  return <main className="standalone-portfolio" aria-label="Aryan Maheshwari — software engineering portfolio">
    <Portfolio onReturn={() => window.location.assign('/')} />
  </main>
}
