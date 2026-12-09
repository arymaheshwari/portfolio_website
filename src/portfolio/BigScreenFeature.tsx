import './big-screen.css'

function Gamepad() {
  return <svg viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 9h24c7 0 11 6 13 14l3 13c2 9-8 12-13 5l-7-8H24l-7 8C12 48 2 45 4 36l3-13C9 15 13 9 20 9Z" fill="#fff3ce" /><path d="M19 17v13M12.5 23.5h13"/><circle cx="43" cy="19" r="2.5" fill="currentColor"/><circle cx="50" cy="26" r="2.5" fill="currentColor"/></svg>
}

export function BigScreenFeature() {
  return <section className="big-screen-section" id="big-screen" aria-labelledby="big-screen-heading">
    <header className="big-screen-heading"><div><p className="portfolio-eyebrow">02 / Built for campus</p><h3 id="big-screen-heading">Your friendly neighbourhood<br /><span>CS department.</span></h3></div><div className="campus-sticker"><Gamepad /><span>Live at<br /><strong>UW–Madison</strong></span></div></header>
    <article className="big-screen-feature" aria-labelledby="big-screen-title">
      <header className="big-screen-titlebar"><div><h4 id="big-screen-title">The Big Screen.</h4></div><span>Morgridge Hall<br />Sep 2026–present</span></header>
      <figure className="big-screen-lobby"><div className="screen-crop lobby-crop"><img src="/big-screen/lobby.webp" alt="Aryan standing beside the Morgridge Hall lobby display running student games with QR codes for phone controllers" width="5120" height="3840" loading="lazy" /></div><figcaption><span className="screen-caption-tag">Live at UW-Madison’s CDIS Department (Morgridge Hall)!</span><p>Student projects, ready to play.</p></figcaption></figure>
      <div className="screen-how-it-works">
        <div><span className="screen-step">01</span><h5>A link. And it’s live.</h5><p>A professor adds an approved project link. The dashboard takes care of putting it on the screen.</p></div>
        <div><span className="screen-step">02</span><h5>Your phone takes control.</h5><p>Scan a QR code. Controls are automatically mapped and can be designed for each game. Audio goes to your phone, too.</p></div>
        <div><span className="screen-step">03</span><h5>Keep the bragging rights.</h5><p>Your scores are saved. Play again, beat your best, and show off.</p></div>
      </div>
      <div className="screen-tools">
        <figure className="screen-tool controller-tool"><div className="screen-tool-image controller-image"><img src="/big-screen/controller.webp" alt="The Big Screen phone controller editor with its button customization panel on the right" width="2844" height="1508" loading="lazy" /></div><figcaption><span className="portfolio-eyebrow">The controls</span><h5>Made for your thumbs.</h5><p>Auto-mapped inputs. Custom button layouts. Phone-routed audio.</p></figcaption></figure>
        <figure className="screen-tool analytics-tool"><div className="screen-tool-image analytics-image"><img src="/big-screen/analytics.webp" alt="The Big Screen statistics dashboard showing play counts, popular games, and when people play" width="1068" height="884" loading="lazy" /></div><figcaption><span className="portfolio-eyebrow">Behind the scenes</span><h5>Every game leaves a trace.</h5><p>Saved scores for players. Usage stats for the department.</p></figcaption></figure>
      </div>
      <footer className="screen-invitation"><Gamepad /><div><p>Head to the CS building<br /><strong>for some fun!</strong></p><span>Morgridge Hall · Bring your phone.</span></div><span className="screen-end-mark" aria-hidden="true">↗</span></footer>
    </article>
  </section>
}
