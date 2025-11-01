"use client"
import { Card } from "@/components/ui/card"

const steps = [
  {
    number: "01",
    title: "Eligibility Check",
    description: "Verify your eligibility criteria and required documents",
    icon: "fa-check-circle",
    time: "1 min",
  },
  {
    number: "02",
    title: "Fill Application",
    description: "Complete the form with your personal details",
    icon: "fa-pen-to-square",
    time: "5 min",
  },
  {
    number: "03",
    title: "Upload Documents",
    description: "Upload required documents with auto-compression",
    icon: "fa-cloud-arrow-up",
    time: "3 min",
  },
  {
    number: "04",
    title: "Make Payment",
    description: "Secure payment through multiple gateways",
    icon: "fa-credit-card",
    time: "2 min",
  },
  {
    number: "05",
    title: "Verification",
    description: "Documents verified by authorized officials",
    icon: "fa-shield-check",
    time: "2-3 days",
  },
  {
    number: "06",
    title: "Receive License",
    description: "Get your license or registration certificate",
    icon: "fa-trophy",
    time: "Instant",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-14 lg:mb-18">
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-accent/12 text-accent font-bold text-xs sm:text-sm mb-5 smooth-shadow">
            <i className="fas fa-list-check" />
            Simple Process
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-5">
            Six steps to success
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            Complete your application in under 15 minutes with our streamlined process
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col">
                {/* Flow Indicator - shows progression */}
                <div className="flex items-start gap-4 sm:gap-5 mb-5 sm:mb-6">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-gradient-to-br from-primary to-secondary text-white font-bold text-base sm:text-lg smooth-shadow">
                      {step.number}
                    </div>
                  </div>
                  <div className="text-right text-xs sm:text-sm font-bold text-accent bg-accent/12 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full">
                    {step.time}
                  </div>
                </div>

                {/* Card Content */}
                <Card className="flex-grow p-5 sm:p-6 lg:p-7 hover:smooth-shadow-lg transition-all duration-300 border-2 border-border hover:border-primary/20 hover:scale-102">
                  <div className="flex items-start gap-4 sm:gap-5 mb-4 sm:mb-5">
                    <div className="flex-shrink-0 w-12 sm:w-14 h-12 sm:h-14 rounded-lg bg-primary/12 flex items-center justify-center">
                      <i className={`fas ${step.icon} text-primary text-lg sm:text-xl`} />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-base sm:text-lg font-bold text-foreground">{step.title}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed font-medium">{step.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-14 sm:mt-16 lg:mt-18">
          <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-7 font-medium">Ready to get started?</p>
          <a
            href="/apply-license"
            className="inline-flex items-center justify-center gap-3 px-7 sm:px-9 py-4 sm:py-5 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl hover:opacity-90 transition-all smooth-shadow-lg hover:smooth-shadow-xl hover:scale-105"
          >
            <i className="fas fa-arrow-right-long" />
            Begin Application Now
          </a>
        </div>
      </div>
    </section>
  )
}
