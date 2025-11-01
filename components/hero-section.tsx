"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Search, ArrowRight } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchFocused, setSearchFocused] = useState(false)

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      if (searchQuery.trim()) {
        console.log("[v0] Searching:", searchQuery)
      }
    },
    [searchQuery],
  )

  return (
    <section className="relative pt-12 sm:pt-16 pb-16 sm:pb-20 lg:pt-28 lg:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-5 sm:top-20 sm:left-10 w-40 sm:w-80 h-40 sm:h-80 bg-primary/8 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-5 sm:bottom-20 sm:right-10 w-40 sm:w-80 h-40 sm:h-80 bg-secondary/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-60 h-60 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Trust Badge */}
        <div className="flex justify-center mb-7 sm:mb-9 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-accent/12 text-accent font-semibold text-xs sm:text-sm border border-accent/30 smooth-shadow">
            <i className="fas fa-check-circle w-4 h-4" />
            <span>Trusted by 2.5M+ Citizens</span>
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="text-center text-3xl sm:text-4xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-5 lg:mb-7 leading-tight animate-slide-in-up">
          Government Services,{" "}
          <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
            Simplified
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-center text-sm sm:text-base lg:text-lg text-muted-foreground max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-14 leading-relaxed animate-slide-in-up [animation-delay:100ms]">
          Apply for licenses, register vehicles, and manage transport services in minutes. Secure, transparent, and
          built for every Indian.
        </p>

        {/* Main CTA Buttons - Enhanced Card-style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-2xl mx-auto mb-12 sm:mb-14 lg:mb-16 animate-slide-in-up [animation-delay:200ms]">
          <Link
            href="/apply-license"
            className="group flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 px-6 py-5 sm:py-6 bg-gradient-to-br from-primary to-secondary text-white font-bold rounded-xl hover:opacity-92 transition-all smooth-shadow-lg hover:smooth-shadow-xl hover:scale-105"
          >
            <i className="fas fa-id-card text-xl" />
            <span>Apply for License</span>
            <ArrowRight className="w-4 h-4 hidden sm:block group-hover:translate-x-1.5 transition-transform" />
          </Link>
          <Link
            href="/register-vehicle"
            className="group flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 px-6 py-5 sm:py-6 bg-white text-primary font-bold rounded-xl border-2 border-primary hover:bg-primary/5 transition-all smooth-shadow-lg hover:scale-105"
          >
            <i className="fas fa-car text-xl" />
            <span>Register Vehicle</span>
            <ArrowRight className="w-4 h-4 hidden sm:block group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>

        <form
          onSubmit={handleSearch}
          className="max-w-2xl mx-auto mb-12 sm:mb-14 animate-slide-in-up [animation-delay:300ms]"
        >
          <div
            className={`flex flex-col sm:flex-row gap-2.5 bg-white rounded-2xl smooth-shadow-lg border-2 transition-all p-3 sm:p-3.5 ${
              searchFocused ? "border-primary smooth-shadow-xl" : "border-border"
            }`}
          >
            <div className="flex items-center flex-1 px-4 sm:px-5">
              <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search services, track application..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className="flex-1 bg-transparent outline-none px-4 py-3 sm:py-3.5 text-foreground placeholder:text-muted-foreground text-sm sm:text-base font-medium"
                aria-label="Search services"
              />
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-secondary text-white font-bold px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl hover:opacity-90 transition-all smooth-shadow flex-shrink-0"
            >
              <span className="hidden sm:inline">Search</span>
              <i className="fas fa-search" />
            </button>
          </div>
        </form>

        {/* Trust Indicators - Card Format */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5 max-w-3xl mx-auto animate-slide-in-up [animation-delay:400ms]">
          <TrustCard icon="fa-lock" number="256-bit" label="SSL Encrypted" />
          <TrustCard icon="fa-shield" number="99.9%" label="Uptime" />
          <TrustCard icon="fa-zap" number="<2s" label="Load Time" />
        </div>
      </div>
    </section>
  )
}

function TrustCard({ icon, number, label }: { icon: string; number: string; label: string }) {
  return (
    <div className="flex flex-col items-center p-4 sm:p-5 rounded-xl bg-white border-2 border-border hover:border-primary/30 hover:smooth-shadow-md transition-all">
      <i className={`fas ${icon} text-primary text-xl sm:text-2xl mb-2.5`} />
      <p className="text-sm sm:text-base font-bold text-foreground">{number}</p>
      <p className="text-xs sm:text-sm text-muted-foreground text-center font-medium">{label}</p>
    </div>
  )
}
