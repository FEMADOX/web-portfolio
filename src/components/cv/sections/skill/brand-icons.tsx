import Image from 'next/image'
import type { AppIconProps } from '@/components/icons'
import { cn } from '@/lib/utils'

const createBrandIcon = (
  lightFile: string,
  darkFile?: string,
  width = 30,
  height = 30
) => {
  const BrandIcon = ({ className }: AppIconProps) => (
    <span
      aria-hidden="true"
      className={cn('grid size-7.5 place-items-center', className)}
    >
      <span className="relative block" style={{ width, height }}>
        <Image
          src={`/skill-icons/${lightFile}`}
          alt=""
          fill
          unoptimized
          className={cn('object-contain', darkFile && 'dark:hidden')}
        />
        {darkFile && (
          <Image
            src={`/skill-icons/${darkFile}`}
            alt=""
            fill
            unoptimized
            className="hidden object-contain dark:block"
          />
        )}
      </span>
    </span>
  )

  return BrandIcon
}

export const CodexIcon = createBrandIcon('codex-color.svg')
export const GeminiIcon = createBrandIcon('si-gemini.svg')
export const OllamaIcon = createBrandIcon('si-ollama.svg', 'si-ollama-dark.svg')
export const ExpressIcon = createBrandIcon(
  'si-express.svg',
  'si-express-dark.svg'
)
export const GrokBuildIcon = createBrandIcon(
  'grok-build-light.svg',
  'grok-build-dark.svg'
)
export const OpenCodeIcon = createBrandIcon(
  'opencode-light.svg',
  'opencode-dark.svg',
  16,
  20
)
export const McpIcon = createBrandIcon('si-mcp.svg', 'si-mcp-dark.svg')
export const VitestIcon = createBrandIcon('si-vitest.svg')
export const JestIcon = createBrandIcon('si-jest.svg')
export const PytestIcon = createBrandIcon('si-pytest.svg')
export const PlaywrightIcon = createBrandIcon('si-playwright.svg')
export const SeleniumIcon = createBrandIcon('si-selenium.svg')
