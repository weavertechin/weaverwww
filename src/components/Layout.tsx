import React from 'react'
import { Link } from 'react-router-dom'
import LanguageToggle from './LanguageToggle'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col text-slate-900 bg-white">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="font-bold text-lg">GitHub Copilot</Link>
          <nav className="space-x-4 hidden md:block">
            <Link to="/services" className="text-sm">Services</Link>
            <Link to="/case-studies" className="text-sm">Case Studies</Link>
            <Link to="/blog" className="text-sm">Blog</Link>
            <Link to="/about" className="text-sm">About</Link>
            <Link to="/contact" className="text-sm">Contact</Link>
          </nav>
          <div className="ml-4">
            <LanguageToggle />
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-sm text-center">© 2026 IT Consultancy</div>
      </footer>
    </div>
  )
}
