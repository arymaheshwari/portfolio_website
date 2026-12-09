export const origin = 'https://arymaheshwari.com'
export const description = 'Aryan Maheshwari is a software engineer and Computer Science & Data Science student at UW–Madison. Explore his AI, full-stack, data engineering, and Formula SAE projects.'

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Person', '@id': `${origin}/#aryan`, name: 'Aryan Maheshwari', givenName: 'Aryan', familyName: 'Maheshwari', url: `${origin}/portfolio/`, jobTitle: 'Software Engineer', description, sameAs: ['https://github.com/arymaheshwari', 'https://www.linkedin.com/in/arymaheshwari/'], affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Wisconsin–Madison' }, knowsAbout: ['Software engineering', 'Computer science', 'Data science', 'Artificial intelligence', 'React', 'Python', 'TypeScript', 'Embedded software'] },
    { '@type': 'WebSite', '@id': `${origin}/#website`, url: origin, name: 'Aryan Maheshwari', publisher: { '@id': `${origin}/#aryan` } },
    { '@type': 'ProfilePage', '@id': `${origin}/portfolio/#profile`, url: `${origin}/portfolio/`, name: 'Aryan Maheshwari', mainEntity: { '@id': `${origin}/#aryan` }, isPartOf: { '@id': `${origin}/#website` } },
  ],
}

export function metadata(path = '/') {
  const url = new URL(path, origin).href
  return `<meta name="description" content="${description}" />
    <meta name="author" content="Aryan Maheshwari" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="theme-color" content="#19161f" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Aryan Maheshwari" />
    <meta property="og:title" content="Aryan Maheshwari" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${origin}/social-card.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Aryan Maheshwari — Software Engineer, UW–Madison" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Aryan Maheshwari" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${origin}/social-card.png" />
    <script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`
}
