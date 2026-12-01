import type { Lang } from '@/app/types'

export const skillGroups = [
  {
    key: 'backend',
    labels: { en: 'Backend', es: 'Backend', pt: 'Backend' },
    names: [
      'Python',
      'Django',
      'Django Rest Framework',
      'FastAPI',
      'PostgreSQL',
      'MySQL',
      'Node.js',
      'Express.js'
    ]
  },
  {
    key: 'frontend',
    labels: { en: 'Frontend', es: 'Frontend', pt: 'Frontend' },
    names: [
      'JavaScript',
      'TypeScript',
      'React',
      'NextJS',
      'TailwindCSS',
      'Bootstrap'
    ]
  },
  {
    key: 'ai',
    labels: { en: 'AI', es: 'IA', pt: 'IA' },
    names: [
      'Codex',
      'Claude Code',
      'Gemini',
      'GitHub Copilot',
      'Grok Build',
      'OpenCode',
      'MCPs',
      'Ollama',
      'SDD',
      'ODD'
    ]
  },
  {
    key: 'architecture',
    labels: { en: 'Architectures', es: 'Arquitecturas', pt: 'Arquiteturas' },
    names: [
      'MVC',
      'MVP',
      'Clean Architecture',
      'Hexagonal Architecture',
      'Onion Architecture'
    ]
  },
  {
    key: 'cloud',
    labels: { en: 'Cloud', es: 'Nube', pt: 'Nuvem' },
    names: ['AWS']
  },
  {
    key: 'testing',
    labels: { en: 'Testing', es: 'Pruebas', pt: 'Testes' },
    names: ['Vitest', 'Jest', 'pytest', 'Playwright', 'Selenium']
  },
  {
    key: 'extras',
    labels: { en: 'Extras', es: 'Extras', pt: 'Extras' },
    names: ['Docker', 'Git', 'Github']
  }
] as const satisfies readonly {
  key: string
  labels: Record<Lang, string>
  names: readonly string[]
}[]

export type SkillName = (typeof skillGroups)[number]['names'][number]
