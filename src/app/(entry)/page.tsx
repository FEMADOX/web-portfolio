import CVPage from '@/components/cv/CVPage'
import PortfolioStructuredData from '@/components/PortfolioStructuredData'
import CurrentYearServerProvider from '@/contexts/CurrentYearServerContext'
import LanguageServerProvider from '@/contexts/LanguageServerContext'

export default function EntryPage() {
  return (
    <LanguageServerProvider lang="en">
      <PortfolioStructuredData />
      <CurrentYearServerProvider>
        <CVPage />
      </CurrentYearServerProvider>
    </LanguageServerProvider>
  )
}
