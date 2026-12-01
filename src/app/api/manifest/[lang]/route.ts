import { NextResponse } from 'next/server'
import { getPortfolioRole } from '@/app/constants'
import type { Lang } from '@/app/types'
import { getDocumentLang, getLanguagePath, isLang } from '@/lib/language'

const labels: Record<Lang, { shortName: string; description: string }> = {
  en: {
    shortName: 'GG Portfolio',
    description: 'Portfolio by Giancarlos Gonzalez.'
  },
  es: {
    shortName: 'Portafolio GG',
    description: 'Portafolio de Giancarlos Gonzalez.'
  },
  pt: {
    shortName: 'Portfólio GG',
    description: 'Portfólio de Giancarlos Gonzalez.'
  }
}

export async function GET(
  _: Request,
  { params }: { params: Promise<{ lang: string }> }
) {
  const { lang } = await params
  if (!isLang(lang)) {
    return new Response(null, { status: 404 })
  }
  const { shortName, description } = labels[lang]
  const role = getPortfolioRole(lang)
  return NextResponse.json(
    {
      name: `Giancarlos Gonzalez | ${role}`,
      short_name: shortName,
      description: `${role}. ${description}`,
      lang: getDocumentLang(lang),
      start_url: getLanguagePath(lang),
      display: 'standalone',
      background_color: '#ffffff',
      theme_color: '#000000',
      icons: [
        {
          src: '/favicon-white.svg',
          sizes: 'any',
          type: 'image/svg+xml',
          purpose: 'any maskable'
        }
      ]
    },
    { headers: { 'Content-Type': 'application/manifest+json' } }
  )
}
