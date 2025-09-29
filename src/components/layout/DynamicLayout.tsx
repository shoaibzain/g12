'use client'

import { useLayout } from './LayoutProvider'
import Header from './Header'
import MinimalHeader from './MinimalHeader'
import CenteredHeader from './CenteredHeader'
import Footer from './Footer'
import MinimalFooter from './MinimalFooter'
import DetailedFooter from './DetailedFooter'

interface DynamicLayoutProps {
  children: React.ReactNode
}

export default function DynamicLayout({ children }: DynamicLayoutProps) {
  const { config } = useLayout()

  // Select header component based on config
  const HeaderComponent = () => {
    switch (config.header.variant) {
      case 'minimal':
        return <MinimalHeader />
      case 'centered':
        return <CenteredHeader />
      case 'default':
      default:
        return <Header />
    }
  }

  // Select footer component based on config
  const FooterComponent = () => {
    switch (config.footer.variant) {
      case 'minimal':
        return <MinimalFooter />
      case 'detailed':
        return <DetailedFooter />
      case 'default':
      default:
        return <Footer />
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderComponent />
      <main className="flex-grow">
        {children}
      </main>
      <FooterComponent />
    </div>
  )
}