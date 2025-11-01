"use client"

import Link from "next/link"
import { useState, useCallback } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = useCallback(() => setIsOpen((prev) => !prev), [])
  const closeMenu = useCallback(() => setIsOpen(false), [])

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/80 border-b border-border smooth-shadow-md">
      {/* Top Bar - Government Info */}
      <div className="hidden sm:block bg-gradient-to-r from-primary to-secondary text-primary-foreground py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs sm:text-sm font-medium">
          <span className="flex items-center gap-2">
            <i className="fas fa-phone w-4 h-4" />
            Toll Free: 1800-PARIVAHAN (1800-727-4824)
          </span>
          <div className="flex items-center gap-4">
            <a
              href="mailto:support@parivahan.gov.in"
              className="flex items-center gap-1.5 hover:opacity-90 transition-opacity"
            >
              <i className="fas fa-envelope w-4 h-4" />
              support@parivahan.gov.in
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 font-bold text-lg lg:text-xl text-foreground hover:text-primary transition-colors group"
          >
            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-primary via-primary to-secondary group-hover:scale-110 transition-transform smooth-shadow-md">
              <i className="fas fa-shield text-white text-lg" />
            </div>
            <span className="hidden sm:inline bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-bold">
              Parivahan Sewa
            </span>
            <span className="sm:hidden bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-bold text-sm">
              सेवा
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <NavLink href="/#services" label="Services" />
            <NavLink href="/#how-it-works" label="How It Works" />
            <NavLink href="/#security" label="Security" />
            <NavLink href="/#faq" label="FAQ" />
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={toggleMenu}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center justify-center px-3.5 py-2.5 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-semibold text-primary hover:text-primary/80 hover:bg-primary/5 rounded-lg transition-colors"
            >
              <i className="fas fa-user mr-2" />
              Login
            </Link>
            <Link
              href="/apply-license"
              className="inline-flex items-center justify-center px-4 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm lg:text-base font-bold bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:opacity-90 transition-opacity smooth-shadow-lg hover:smooth-shadow-xl"
            >
              <i className="fas fa-play-circle mr-1.5 sm:mr-2 text-xs" />
              <span className="hidden sm:inline">Apply Now</span>
              <span className="sm:hidden">Apply</span>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="lg:hidden pb-4 space-y-1 animate-slide-in-down">
            <MobileNavLink href="/#services" label="Services" onClick={closeMenu} />
            <MobileNavLink href="/#how-it-works" label="How It Works" onClick={closeMenu} />
            <MobileNavLink href="/#security" label="Security" onClick={closeMenu} />
            <MobileNavLink href="/#faq" label="FAQ" onClick={closeMenu} />
            <div className="pt-4 border-t border-border mt-4">
              <Link
                href="/login"
                className="block px-3 py-2 text-sm font-medium text-primary hover:bg-slate-100 rounded-lg transition-colors"
                onClick={closeMenu}
              >
                <i className="fas fa-user mr-2" />
                Login
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
    >
      {label}
    </Link>
  )
}

function MobileNavLink({ href, label, onClick }: { href: string; label: string; onClick: () => void }) {
  return (
    <Link
      href={href}
      className="block px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
      onClick={onClick}
    >
      {label}
    </Link>
  )
}
