import Link from 'next/link'
import LPSeparator from '@/components/ui/LPSeparator'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
]

export default function MinimalFooter() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        {/* LP Separator */}
        <LPSeparator variant="gradient" className="mb-8" />
        
        {/* Navigation */}
        <nav className="flex justify-center space-x-8 mb-8">
          {navigation.map((item) => (
            <Link 
              key={item.name} 
              href={item.href} 
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </nav>
        
        {/* Copyright */}
        <div className="text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} G12 Project. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}