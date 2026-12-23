import type { Lang } from '@/app/types'
import { getLanguageAlternates, getLanguagePath } from './language'
import type { Metadata } from 'next'
import { getPortfolioRole, LANGUAGE_CONFIG } from '@/app/constants'

const seo = {
  en: {
    description:
      'Software development portfolio of Giancarlos Gonzalez. Explore web projects built with Python, Django, FastAPI, React, TypeScript, and Next.js.',
    imageAlt: 'Giancarlos Gonzalez portfolio'
  },
  es: {
    description:
      'Portafolio de Giancarlos Gonzalez. Explora proyectos web con Python, Django, FastAPI, React, TypeScript y Next.js.',
    imageAlt: 'Portafolio de Giancarlos Gonzalez'
  },
  pt: {
    description:
      'Portfólio de Giancarlos Gonzalez. Conheça projetos web com Python, Django, FastAPI, React, TypeScript e Next.js.',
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
  const description = seo[lang].description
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
