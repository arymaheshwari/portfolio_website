import { skills } from '../desktop/resumeData'
import './portfolio.css'
import { IsthmusFeature } from './IsthmusFeature'
import { BigScreenFeature } from './BigScreenFeature'
import { RacingFeature } from './RacingFeature'
import { Experience } from './Experience'

export function Portfolio({ onReturn }: { onReturn: () => void }) {
  return <div className="portfolio-page">
    <a className="portfolio-skip" href="#projects">Skip to projects</a>
    <header className="portfolio-header">
      <a className="portfolio-wordmark" href="#home">AM<span>.</span></a>
      <nav aria-label="Portfolio navigation"><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#about">About</a></nav>
      <button type="button" onClick={onReturn}>↙ Back to room</button>
    </header>
    <div className="portfolio-body">
      <section className="portfolio-hero" id="home" aria-labelledby="portfolio-title">
        <div className="hero-portrait">
          <svg viewBox="25 28 300 320" preserveAspectRatio="xMaxYMid slice" role="img" aria-label="Spider-Man making a peace sign outdoors at night">
            <image href="/comic/spiderman-reference.webp" x="0" y="0" width="958" height="378" />
          </svg>
        </div>
        <div className="hero-intro"><p className="hero-issue"><span>Madison, WI</span><span>Portfolio / 01</span></p>
          <h1 id="portfolio-title" tabIndex={-1} aria-label="Aryan Maheshwari"><span>Hi, I’m </span><strong>Aryan.</strong></h1>
          <p className="hero-degree">CS + DS / UW–Madison</p>
          <div className="portfolio-hero-bottom"><p>Software engineering. AI. Data.</p><a href="#projects">View work <span>↘</span></a></div>
        </div>
      </section>
      <section className="portfolio-section" id="projects" aria-labelledby="projects-title">
        <IsthmusFeature />
        <BigScreenFeature />
        <RacingFeature />
      </section>
      <section className="portfolio-section" id="experience" aria-labelledby="experience-title">
        <div className="portfolio-section-heading"><p className="portfolio-eyebrow">02 / Work</p><h2 id="experience-title">Experience.</h2></div>
        <Experience />
      </section>
      <section className="portfolio-section portfolio-about" id="about" aria-labelledby="about-title">
        <div><p className="portfolio-eyebrow">03 / Background</p><h2 id="about-title">About.</h2><p>I’m Aryan Maheshwari, a software engineer studying Computer Science & Data Science at UW–Madison. Graduating May 2027.</p><p>I work on full-stack applications, AI systems, data pipelines, and embedded software.</p><a className="portfolio-resume" href="/resume.pdf" download="Aryan-Maheshwari-Resume.pdf">Download résumé ↗</a></div>
        <div className="portfolio-skills">{skills.map(group => <div key={group.label}><h3>{group.label}</h3><p>{group.items.join(' · ')}</p></div>)}</div>
      </section>
      <footer className="portfolio-contact" id="contact"><p className="portfolio-eyebrow">04 / Links</p><h2>Contact.</h2><a className="portfolio-email" href="mailto:ary.maheshwari24@gmail.com">ary.maheshwari24@gmail.com ↗</a><div className="portfolio-footer"><span>Aryan Maheshwari</span><div><a href="https://github.com/arymaheshwari" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://linkedin.com/in/arymaheshwari" target="_blank" rel="noreferrer">LinkedIn ↗</a><button onClick={onReturn}>Back to the room ↙</button></div></div></footer>
    </div>
  </div>
}
