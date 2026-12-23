import { describe, expect, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { SITE_URL, SUPPORTED_LANGUAGES } from '@/app/constants'
import robots from '@/app/robots'
import sitemap from '@/app/sitemap'
import { portfolioStructuredData } from '@/components/PortfolioStructuredData'
import getPortfolioMetadata from '@/lib/getPortfolioMetadata'

describe('portfolio SEO', () => {
  test('uses localized metadata and canonical paths', () => {
    for (const lang of SUPPORTED_LANGUAGES) {
      const metadata = getPortfolioMetadata(lang)
      expect(metadata.title).toContain('Giancarlos Gonzalez')
      expect(metadata.description).toContain('Giancarlos Gonzalez')
      expect(metadata.alternates?.canonical).toBe(`/${lang}`)
    }
  })

  test('advertises the canonical sitemap to crawlers', () => {
    expect(robots().sitemap).toBe(`${SITE_URL}/sitemap.xml`)
    const urls = sitemap().map(entry => entry.url)
    for (const lang of SUPPORTED_LANGUAGES) {
      expect(urls).toContain(`${SITE_URL}/${lang}`)
    }
    expect(urls.every(url => url.startsWith(`${SITE_URL}/`))).toBe(true)
  })

  test('identifies the site and its author', () => {
    expect(
      portfolioStructuredData['@graph'].map(item => item['@type'])
    ).toEqual(['WebSite', 'Person'])
  })

  test('serves the Google verification file unchanged', () => {
    const file = readFileSync(
      new URL('../public/google83edbf6b8916f613.html', import.meta.url),
      'utf8'
    )
    expect(file.trim()).toBe(
      'google-site-verification: google83edbf6b8916f613.html'
    )
  })
})
