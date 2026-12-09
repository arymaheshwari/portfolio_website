import './isthmus.css'

function Trophy() {
  return <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" aria-hidden="true"><path d="M19 8h26v17c0 11-6 17-13 17s-13-6-13-17V8Z" fill="#f3c44d" /><path d="M19 13H9v9c0 8 5 12 13 12M45 13h10v9c0 8-5 12-13 12M32 42v12M20 56h24v5H20z" /><path d="m32 15 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z" fill="currentColor" strokeWidth="1" /></svg>
}

export function IsthmusFeature() {
  return <>
    <div className="isthmus-heading">
      <div><p className="portfolio-eyebrow">01 / Featured project</p><h2 id="projects-title">WOAAAHHHH!!</h2></div>
      <div className="award-stickers" aria-label="Hackathon winner: second place, C3 AI Accelerator">
        <div className="trophy-sticker"><Trophy /><span>2nd place</span></div>
        <div className="winner-sticker"><span>Hackathon</span><strong>Winner!</strong><span>C3 AI Accelerator</span></div>
      </div>
    </div>
    <article className="isthmus-feature" aria-labelledby="isthmus-name">
      <header className="isthmus-titlebar"><div><span className="portfolio-eyebrow">Madison EMS Digital Twin</span><h3 id="isthmus-name">Isthmus.</h3></div><span className="isthmus-location">Madison, WI<br />Oct 2026</span></header>
      <div className="isthmus-story">
        <figure className="ems-panel"><img src="/isthmus/emergency-comic.webp" alt="Comic illustration of an ambulance following a route through Madison toward a hospital" width="1536" height="1024" loading="lazy" /><figcaption>Madison is under attack.</figcaption><span className="ems-scenario">Floods. Gridlock. Game day.</span></figure>
        <div className="isthmus-brief"><span className="response-label">The response</span><h4>The city, mapped.<br />The route, ready.</h4><p>Isthmus maps Madison’s roads, hospitals, and ambulance stations. Simulated or live traffic helps find the fastest way through.</p>
          <ol className="dispatch-steps"><li><span>01</span><div><strong>Find an ambulance.</strong><p>Dispatch the nearest one to the scene.</p></div></li><li><span>02</span><div><strong>Get to the hospital.</strong><p>Route around traffic and road closures.</p></div></li></ol>
          <div className="isthmus-tech">React · TypeScript · OpenStreetMap · C3 Code</div>
        </div>
      </div>
      <div className="isthmus-evidence">
        <figure className="isthmus-shot routing-shot"><div className="shot-image"><img src="/isthmus/traffic-routing.webp" alt="Isthmus showing a blue ambulance-to-scene route and a red scene-to-hospital route across Madison during a flood and post-game traffic scenario" width="2048" height="894" loading="lazy" /><span className="panel-number">01 / Dispatch</span></div><figcaption><strong>A clear route through the chaos.</strong><span>Blue to the scene. Red to the hospital.</span></figcaption></figure>
        <figure className="isthmus-shot hospital-shot"><div className="shot-image"><svg viewBox="500 70 890 800" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Isthmus 3D map highlighting Madison hospitals, ambulance stations, and key locations"><image href="/isthmus/hospital-network.webp" width="2048" height="894" /></svg><span className="panel-number">02 / The network</span></div><figcaption><strong>The whole city, connected.</strong><span>Hospitals, stations, and every road between.</span></figcaption></figure>
      </div>
    </article>
  </>
}
