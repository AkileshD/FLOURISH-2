"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { buttons } from '@/lib/design-system'

const navItems = [
  { label: 'home', href: '/' },
  { label: 'forum', href: '/forum' },
  { label: 'wellness hub', href: '/wellness-hub' },
  { label: 'chatbot', href: '/chatbot' },
  { label: 'resources', href: '/wellness-tests' },
  { label: 'appointments', href: '/appointments' }
]

export default function RetroNavigation() {
  const pathname = usePathname()

  return (
    <nav className="bg-white border-b border-stone-300 border-dashed px-4 py-3">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            href="/" 
            className="font-mono text-lg font-semibold text-stone-800 hover:text-stone-600 transition-colors"
            style={{ letterSpacing: '-0.02em' }}
          >
            wellness.space
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-mono text-sm transition-colors ${
                    isActive 
                      ? 'text-stone-800 underline decoration-dotted underline-offset-2' 
                      : 'text-stone-600 hover:text-stone-800 hover:underline decoration-dotted underline-offset-2'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden font-mono text-sm text-stone-600 hover:text-stone-800 transition-colors">
            menu
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden mt-3 pt-3 border-t border-stone-200 border-dotted">
          <div className="flex flex-wrap gap-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-mono text-sm transition-colors ${
                    isActive 
                      ? 'text-stone-800 underline decoration-dotted underline-offset-2' 
                      : 'text-stone-600 hover:text-stone-800'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
