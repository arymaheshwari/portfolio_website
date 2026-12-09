import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { desktopApps, experience, projects, skills } from './resumeData'
import type { AppId } from './resumeData'
import './desktop.css'

function FolderIcon({ color }: { color: string }) {
  return <svg viewBox="0 0 64 54" fill="none" aria-hidden="true">
    <path d="M5 12a5 5 0 0 1 5-5h15l6 6h23a5 5 0 0 1 5 5v27a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5Z" fill={color} />
    <path d="M5 23a5 5 0 0 1 5-5h44a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5Z" fill="white" fillOpacity=".15" />
    <path d="M11 22h41" stroke="white" strokeOpacity=".22" strokeWidth="2" strokeLinecap="round" />
  </svg>
}

function Tags({ items }: { items: readonly string[] }) {
  return <div className="resume-tags">{items.map(item => <span key={item}>{item}</span>)}</div>
}

function AppContent({ app }: { app: AppId }): ReactNode {
  if (app === 'projects') return <><p className="window-intro">Things I’ve built.</p>{projects.map(project => <article className="resume-entry" key={project.title}>
    <span className="entry-date">{project.dates}</span><h2>{project.title}</h2><p className="entry-subtitle">{project.description}</p>
    <ul>{project.points.map(point => <li key={point}>{point}</li>)}</ul><Tags items={project.technologies} />
  </article>)}</>
  if (app === 'experience') return <><p className="window-intro">Where I’ve been learning and building.</p>{experience.map(job => <article className="resume-entry" key={`${job.title}-${job.dates}`}>
    <span className="entry-date">{job.dates}</span><h2>{job.title}</h2><p className="entry-subtitle">{job.organization}</p><p className="entry-focus">{job.description}</p>
    <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
  </article>)}</>
  if (app === 'skills') return <><p className="window-intro">My toolkit.</p>{skills.map(category => <section className="resume-entry" key={category.label}><h2>{category.label}</h2><Tags items={category.items} /></section>)}</>
  if (app === 'education') return <article className="resume-entry"><span className="entry-date">Sep 2023–May 2027</span><h2>University of Wisconsin–Madison</h2><p className="entry-subtitle">B.S. Computer Science & Data Science</p><p>GPA: 3.8 / 4.0</p><p>Undergraduate research in machine learning and embedded firmware work with Wisconsin Racing.</p></article>
  if (app === 'about') return <article className="resume-entry"><p className="entry-date">Hello, I’m</p><h2 className="about-name">Aryan Maheshwari.</h2><p>Computer Science & Data Science student at the University of Wisconsin–Madison.</p><p>I build full-stack applications, AI systems, data pipelines, and embedded software—from research tools and live game platforms to Formula SAE steering-wheel firmware.</p><a className="resume-download" href="/resume.pdf" download="Aryan-Maheshwari-Resume.pdf">Download my resume</a></article>
  return <article className="resume-entry"><h2>Let’s connect.</h2><p>You can find me here:</p><div className="contact-links">
    <a href="mailto:ary.maheshwari24@gmail.com">ary.maheshwari24@gmail.com</a>
    <a href="https://github.com/arymaheshwari" target="_blank" rel="noreferrer">GitHub · arymaheshwari</a>
    <a href="https://linkedin.com/in/arymaheshwari" target="_blank" rel="noreferrer">LinkedIn · Aryan Maheshwari</a>
  </div></article>
}

export function Desktop({ width, active }: { width: number; active: boolean }) {
  const [open, setOpen] = useState<AppId | null>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const folders = useRef<Partial<Record<AppId, HTMLButtonElement>>>({})
  const lastOpened = useRef<AppId | null>(null)
  const app = desktopApps.find(item => item.id === open)
  useEffect(() => {
    if (open && active) { lastOpened.current = open; closeButton.current?.focus({ preventScroll: true }) }
    else if (!open && active && lastOpened.current) folders.current[lastOpened.current]?.focus({ preventScroll: true })
  }, [open, active])
  const close = () => setOpen(null)
  return <div className="portfolio-desktop" style={{ width, height: width * 1.98 / 3.49 }} aria-label="Aryan’s portfolio desktop"
    onPointerDown={event => event.stopPropagation()}
    onKeyDownCapture={event => { if (event.key === 'Escape' && open) { event.stopPropagation(); close() } }}>
    <header className="desktop-menu"><strong>Portfolio</strong><span>{app?.label ?? 'Aryan Maheshwari'}</span><span className="desktop-night">After hours</span></header>
    <nav className="desktop-folders" aria-label="Resume sections" inert={!!open || !active}>
      {desktopApps.map(item => <button className="desktop-folder" key={item.id} ref={node => { if (node) folders.current[item.id] = node }} onClick={() => setOpen(item.id)} aria-label={`Open ${item.label}`}>
        <FolderIcon color={item.color} /><span>{item.label}</span>
      </button>)}
    </nav>
    <footer className="desktop-dock"><span>ARYAN’S DESKTOP</span><a href="/resume.pdf" download="Aryan-Maheshwari-Resume.pdf" tabIndex={active && !open ? 0 : -1} aria-label="Download resume PDF"><svg viewBox="0 0 20 24" aria-hidden="true"><path d="M3 1h9l5 5v16H3Z" fill="#ddd5c7"/><path d="M12 1v6h5M6 12h8M6 16h7" fill="none" stroke="#81796e"/></svg>resume.pdf</a></footer>
    {app && <section key={app.id} className="desktop-window" role="dialog" aria-label={app.label}>
      <header className="window-toolbar"><span className="window-folder-dot" style={{ background: app.color }} /><h1>{app.label}</h1><button ref={closeButton} onClick={close} aria-label={`Close ${app.label}`}>×</button></header>
      <div className="window-content" tabIndex={0}><AppContent app={app.id} /></div>
    </section>}
  </div>
}
