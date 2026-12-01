import { ImageResponse } from 'next/og'
import { getPortfolioRole } from '@/app/constants'
import { isLang } from '@/lib/language'

export async function GET(
  _: Request,
  { params }: { params: Promise<{ lang: string }> }
) {
  const { lang } = await params
  if (!isLang(lang)) return new Response(null, { status: 404 })

  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        padding: 48,
        background: '#f1eee6',
        color: '#171717'
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          flex: 1,
          background: '#f5c518',
          border: '6px solid #171717',
          padding: '40px 52px',
          boxShadow: '12px 12px 0 #171717'
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 90,
            fontWeight: 800,
            letterSpacing: '-0.035em',
            lineHeight: 0.99
          }}
        >
          <span>GIANCARLOS</span>
          <span>GONZÁLEZ</span>
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 30,
            paddingTop: 20,
            borderTop: '4px solid #171717',
            fontSize: 42,
            fontWeight: 700
          }}
        >
          {getPortfolioRole(lang)}
        </div>
      </div>
    </div>
  )
}
