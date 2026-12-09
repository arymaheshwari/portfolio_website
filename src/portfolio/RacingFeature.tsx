import './racing.css'

function Flags() {
  return <svg viewBox="0 0 70 60" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true"><path d="m10 54 15-44 29 10-9 24-29-10M18 26l29 10M21 18l29 10M33 13l-9 24M43 17l-9 24" /><path d="m25 10 8 3-3 8-8-3zM39 24l8 3-3 8-8-3zM15 33l9 4-3 8-9-3z" fill="currentColor"/><path d="m61 54-13-14" /></svg>
}

export function RacingFeature() {
  return <section className="racing-section" id="wisconsin-racing" aria-labelledby="racing-heading">
    <header className="racing-heading"><div><p className="portfolio-eyebrow">03 / Wisconsin Racing</p><h3 id="racing-heading">FULL POINTS AT<br /><span>FSAE ELECTRIC!!</span></h3></div><div className="racing-header-stickers"><div className="racing-number-one" aria-label="Number one"><strong>#1</strong></div><div className="racing-sticker"><Flags /><span>Formula SAE<br /><strong>Wisconsin Racing</strong></span></div></div></header>
    <article className="racing-feature" aria-labelledby="racing-name">
      <header className="racing-titlebar"><div><p className="portfolio-eyebrow">Embedded firmware · Formula SAE</p><h4 id="racing-name">Wisconsin Racing.</h4></div><span>UW–Madison<br />Jan 2025–present</span></header>
      <div className="racing-lead">
        <figure className="racing-car"><img src="/racing/car.webp" alt="Wisconsin Racing’s black and red number 38 Formula SAE car in the team workshop" width="1280" height="1178" loading="lazy" /><figcaption>WR225</figcaption></figure>
        <div className="racing-brief"><span className="portfolio-eyebrow">My work / Behind the wheel</span><h5>Led the design for<br />the steering wheel</h5><p>I build STM32 steering-wheel firmware in C/C++ for driver telemetry and CAN bus communication.</p><p>The focus: clear information and reliable interaction, right where the driver needs it.</p><div className="racing-tech"><span>C / C++</span><span>STM32</span><span>CAN bus</span><span>Telemetry</span></div><div className="racing-result"><span>Team result / FSAE Michigan 2026</span><strong>1st place in Design.</strong><p>Contributed to top scores in steering-column design and driver interaction.</p></div></div>
      </div>
      <div className="racing-photo-grid">
        <figure className="racing-photo wheel-photo"><div className="racing-photo-frame"><img src="/racing/steering-wheel.webp" alt="Wisconsin Racing’s carbon-fibre steering wheel with an integrated display, buttons, and rotary controls" width="1041" height="1280" loading="lazy" /><span className="racing-panel-label">01 / The interface</span></div><figcaption><h5>Firmware, in the driver’s hands.</h5><p>Steering-wheel controls, telemetry, and CAN bus communication.</p></figcaption></figure>
        <figure className="racing-photo ford-photo"><div className="racing-photo-frame"><img src="/racing/ford-wind-tunnel.webp" alt="Wisconsin Racing’s number 38 car during testing at Ford’s DTF wind tunnel facility in Detroit" width="853" height="1280" loading="lazy" /><span className="racing-panel-label">02 / At Ford</span></div><figcaption><h5>Ford’s wind tunnel.</h5><p><strong>Ford Driveability Test Facility</strong>, Detroit, Michigan.</p><p className="ford-testing-copy">Tested the pitot tube and built CAN bus firmware for aerodynamic measurements.</p></figcaption></figure>
      </div>
      <figure className="racing-pitot"><div className="racing-pitot-frame"><img src="/racing/pitot-testing.webp" alt="Pitot-tube testing in a smaller blue wind tunnel, with pressure tubing, electronics, and laptops collecting measurements" width="3520" height="1980" loading="lazy" /><span className="racing-panel-label">03 / In the lab</span></div><figcaption><h5>Pitot Tube Testing</h5></figcaption></figure>
      <footer className="racing-footer"><span className="racing-checkers" aria-hidden="true" /><p>Code. Controls. Testing.</p><span>Wisconsin Racing / Formula SAE</span></footer>
    </article>
  </section>
}
