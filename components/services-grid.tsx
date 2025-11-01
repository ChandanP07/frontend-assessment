"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"

const MAIN_SERVICES = [
  {
    id: 1,
    title: "Driving License",
    description: "Apply for learner's or permanent license",
    icon: "fa-id-card",
    href: "/apply-license",
    badge: "Most Popular",
  },
  {
    id: 2,
    title: "Vehicle Registration",
    description: "Register your vehicle online",
    icon: "fa-car",
    href: "/register-vehicle",
    badge: "Fast Track",
  },
  {
    id: 3,
    title: "Check Challan",
    description: "View and pay traffic violations",
    icon: "fa-receipt",
    href: "/challan-status",
    badge: "New",
  },
]

const SECONDARY_SERVICES = [
  {
    id: 4,
    title: "Track Application",
    description: "Real-time status monitoring",
    icon: "fa-map-location-dot",
    href: "/dashboard",
  },
  {
    id: 5,
    title: "Renew License",
    description: "Renew expiring licenses",
    icon: "fa-rotate-right",
    href: "/renewal",
  },
  {
    id: 6,
    title: "Payment",
    description: "Pay fees securely",
    icon: "fa-credit-card",
    href: "/payments",
  },
]

export function ServicesGrid() {
  return (
    <section id="services" className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-14 lg:mb-18">
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-primary/10 text-primary font-bold text-xs sm:text-sm mb-5 smooth-shadow">
            <i className="fas fa-star w-4 h-4" />
            Core Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-5 leading-tight">
            Everything in one place
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            Access all government transport services through a single, unified portal
          </p>
        </div>

        {/* Main Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 mb-14 sm:mb-16 lg:mb-20">
          {MAIN_SERVICES.map((service) => (
            <Link key={service.id} href={service.href} className="group h-full">
              <Card className="h-full p-6 sm:p-7 lg:p-8 hover:smooth-shadow-xl transition-all duration-300 border-2 border-border hover:border-primary/20 cursor-pointer flex flex-col hover:scale-102 group-hover:-translate-y-1">
                {/* Badge */}
                {service.badge && (
                  <div className="mb-5 sm:mb-6 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-accent/12 text-accent text-xs sm:text-sm font-bold">
                      <i className="fas fa-fire text-xs" />
                      {service.badge}
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 sm:w-16 h-14 sm:h-16 rounded-2xl mb-6 sm:mb-7 bg-gradient-to-br from-primary/12 to-secondary/12 group-hover:from-primary/20 group-hover:to-secondary/20 group-hover:scale-110 transition-all duration-300">
                  <i className={`fas ${service.icon} text-primary text-2xl sm:text-3xl`} />
                </div>

                {/* Content */}
                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2.5 sm:mb-3">{service.title}</h3>
                <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-7 flex-grow font-medium">
                  {service.description}
                </p>

                {/* CTA */}
                <div className="flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-3.5 transition-all">
                  <span>Get Started</span>
                  <i className="fas fa-arrow-right text-xs group-hover:translate-x-1.5 transition-transform" />
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Divider */}
        <div className="my-14 sm:my-16 lg:my-20">
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-sm sm:text-base text-muted-foreground font-bold mb-8 sm:mb-10 uppercase tracking-wide">
              More Services
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
              {SECONDARY_SERVICES.map((service) => (
                <Link key={service.id} href={service.href} className="group">
                  <Card className="p-5 sm:p-6 hover:smooth-shadow-lg transition-all duration-300 border-2 border-border hover:border-primary/20 cursor-pointer hover:scale-102">
                    <div className="flex items-center gap-4 sm:gap-5">
                      <div className="flex-shrink-0 w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                        <i className={`fas ${service.icon} text-primary text-lg sm:text-xl`} />
                      </div>
                      <div className="flex-grow min-w-0">
                        <h4 className="font-bold text-foreground text-sm sm:text-base truncate">{service.title}</h4>
                        <p className="text-xs sm:text-sm text-muted-foreground truncate font-medium">
                          {service.description}
                        </p>
                      </div>
                      <i className="fas fa-chevron-right text-primary text-sm flex-shrink-0 group-hover:translate-x-1.5 transition-transform" />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
