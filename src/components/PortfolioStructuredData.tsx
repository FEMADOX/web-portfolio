// biome-ignore-all lint/security/noDangerouslySetInnerHtml: JSON-LD is serialized and less-than signs are escaped.
import { SITE_URL } from '@/app/constants'

export const portfolioStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Giancarlos Gonzalez',
      publisher: { '@id': `${SITE_URL}/#person` }
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Giancarlos Gonzalez',
      url: `${SITE_URL}/`,
      sameAs: [
        'https://linkedin.com/in/giancarlos-gonzalez-leyva',
        'https://github.com/FEMADOX'
      ]
    }
  ]
}

export default function PortfolioStructuredData() {
  const json = JSON.stringify(portfolioStructuredData).replace(/</g, '\\u003c')
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  )
}
