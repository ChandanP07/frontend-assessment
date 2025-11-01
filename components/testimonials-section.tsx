"use client"

import { Card } from "@/components/ui/card"

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "License Applicant",
    location: "Delhi",
    content:
      "The process was incredibly smooth! Got my license in just 3 weeks instead of 2 months. No hidden charges, transparent throughout.",
    rating: 5,
    icon: "fa-id-card",
  },
  {
    name: "Priya Sharma",
    role: "Vehicle Owner",
    location: "Mumbai",
    content:
      "No more waiting in queues. Applied online, paid through UPI, and received my registration certificate at home within 10 days.",
    rating: 5,
    icon: "fa-car",
  },
  {
    name: "Amit Patel",
    role: "Business Owner",
    location: "Bangalore",
    content:
      "Registered 5 commercial vehicles effortlessly. The digital system saved me 40+ hours of paperwork and waiting.",
    rating: 5,
    icon: "fa-briefcase",
  },
  {
    name: "Neha Singh",
    role: "First-time User",
    location: "Hyderabad",
    content:
      "Very user-friendly even for someone not tech-savvy. The step-by-step guidance and 24/7 support was excellent.",
    rating: 5,
    icon: "fa-star",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-slate-50/80">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-14 lg:mb-18">
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-accent/12 text-accent font-bold text-xs sm:text-sm mb-5 smooth-shadow">
            <i className="fas fa-quote-left" />
            Real Stories
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-5">
            Trusted by Citizens
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            Join 2.5M+ satisfied users who have successfully completed their services
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 lg:gap-8 mb-14 sm:mb-16 lg:mb-20">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 sm:p-7 lg:p-8 hover:smooth-shadow-lg transition-all duration-300 border-2 border-border hover:border-primary/20 flex flex-col hover:scale-102"
            >
              {/* Rating */}
              <div className="flex items-center gap-1.5 mb-5 sm:mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <i key={i} className="fas fa-star text-amber-400 text-base sm:text-lg" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm sm:text-base text-foreground leading-relaxed mb-7 sm:mb-8 flex-grow italic font-medium">
                "{testimonial.content}"
              </p>

              {/* Divider */}
              <div className="border-t-2 border-border pt-5 sm:pt-6"></div>

              {/* Author Info */}
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="flex-shrink-0 w-12 sm:w-14 h-12 sm:h-14 rounded-full bg-primary/12 flex items-center justify-center">
                  <i className={`fas ${testimonial.icon} text-primary text-lg sm:text-xl`} />
                </div>
                <div className="flex-grow min-w-0">
                  <p className="font-bold text-foreground text-sm sm:text-base">{testimonial.name}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium">{testimonial.role}</p>
                  <p className="text-xs text-muted-foreground/70">{testimonial.location}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="pt-8 sm:pt-10 lg:pt-12 border-t-2 border-border">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 max-w-3xl mx-auto">
            <TrustBadge icon="fa-shield-check" text="ISO Certified" />
            <TrustBadge icon="fa-lock" text="256-bit SSL" />
            <TrustBadge icon="fa-heart" text="2.5M Users" />
            <TrustBadge icon="fa-star" text="4.9★ Rating" />
          </div>
        </div>
      </div>
    </section>
  )
}

function TrustBadge({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <i className={`fas ${icon} text-primary text-2xl sm:text-3xl mb-2.5 sm:mb-3.5`} />
      <p className="text-xs sm:text-sm font-bold text-foreground">{text}</p>
    </div>
  )
}
