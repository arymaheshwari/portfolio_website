import { experience } from '../desktop/resumeData'
import './experience.css'

const employers = [
  { organization: 'HG Insights', label: 'HG Insights', duration: '1 year!', title: 'Software Engineering Intern', terms: ['Summer 25', 'Fall 25 Co-Op', 'Summer 26'], description: 'Data engineering, full-stack AI applications & multi-agent systems', category: 'Industry' },
  { organization: 'University of Wisconsin–Madison', label: 'SPANLAB, UW-Madison', duration: '8 months', title: 'Undergraduate Research Assistant', terms: ['Sep 2025–May 2026'], description: 'Machine learning & model serving', category: 'Research' },
  { organization: 'Aeries Technology', label: 'Aeries Technology', duration: '4 months', title: 'Software Engineering Intern', terms: ['May–Aug 2024'], description: 'Event-driven automation & prompt-injection defense', category: 'Industry' },
].map(company => ({
  ...company,
  roles: experience.filter(role => role.organization === company.organization),
}))

export function Experience() {
  return <div className="experience-companies">
    {employers.map(({ organization, label, duration, title, terms, description, category, roles }, index) => <article className={`company-card company-card-${index}`} key={organization} aria-labelledby={`company-${index}`}>
      <header className="company-card-header"><div><span className="company-index">0{index + 1} / {category}</span><h3 id={`company-${index}`}>{label}</h3></div><span className="company-role-count">{duration}</span></header>
      <div className="company-role company-role-single"><div className="company-role-overview"><h4>{title}</h4><p>{description}</p></div><div className="company-terms" aria-label="Employment terms">{terms.map(term => <span key={term}>{term}</span>)}</div></div>
      <details className="company-details"><summary>What I worked on <span>+</span></summary><div className="company-details-content"><ul>{roles.flatMap(role => role.points).map(point => <li key={point}>{point}</li>)}</ul></div></details>
    </article>)}
  </div>
}
