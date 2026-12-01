import type { Lang } from '@/app/types'
import { getLanguageAlternates, getLanguagePath } from './language'
import type { Metadata } from 'next'
import { getPortfolioRole, LANGUAGE_CONFIG } from '@/app/constants'

const seo = {
  en: {
    description:
      'Web applications with Python (Django and FastAPI), TypeScript, React, and Next.js.',
    imageAlt: 'Giancarlos Gonzalez portfolio'
  },
  es: {
    description:
      'Aplicaciones web con Python (Django y FastAPI), TypeScript, React y Next.js.',
    imageAlt: 'Portafolio de Giancarlos Gonzalez'
  },
  pt: {
    description:
      'Aplicações web com Python (Django e FastAPI), TypeScript, React e Next.js.',
    imageAlt: 'Portfólio de Giancarlos Gonzalez'
  }
} satisfies Record<
  Lang,
  { description: string; imageAlt: string }
>

export const getPortfolioPreviewImage = (lang: Lang) => ({
  url: `/api/portfolio-preview/${lang}`,
  width: 1200,
  height: 630,
  alt: seo[lang].imageAlt
})

const getPortfolioMetadata = (lang: Lang): Metadata => {
  const role = getPortfolioRole(lang)
  const title = `Giancarlos Gonzalez | ${role}`
  const description = `${role}. ${seo[lang].description}`
  const image = getPortfolioPreviewImage(lang)
  return {
    title,
    description,
    manifest: `/api/manifest/${lang}`,
    alternates: {
      canonical: getLanguagePath(lang),
      languages: { ...getLanguageAlternates(), 'x-default': '/' }
    },
    openGraph: {
      title,
      description,
      url: getLanguagePath(lang),
      siteName: 'Giancarlos Gonzalez',
      images: [image],
      locale: LANGUAGE_CONFIG[lang].openGraphLocale,
      alternateLocale: Object.values(LANGUAGE_CONFIG)
        .map(entry => entry.openGraphLocale)
        .filter(value => value !== LANGUAGE_CONFIG[lang].openGraphLocale),
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image]
    }
  }
}

export default getPortfolioMetadata
