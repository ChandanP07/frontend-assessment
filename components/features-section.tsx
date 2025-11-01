"use client";
import { Card } from "@/components/ui/card"

const FEATURES = [
  {
    icon: "fa-zap",
    title: "Lightning Fast",
    description: "Complete applications in minutes. Streamlined process optimized for speed and efficiency.",
  },
  {
    icon: "fa-lock",
    title: "Bank-Level Security",
    description: "Military-grade encryption with 256-bit SSL. Official government portal with verified authority.",
  },
  {
    icon: "fa-hourglass-end",
    title: "24/7 Real-Time Tracking",
    description: "Monitor your application status live. Instant SMS and email notifications at every step.",
  },
  {
    icon: "fa-shield-halved",
    title: "Privacy Protected",
    description: "Your data is protected. GDPR compliant with transparent, secure data handling practices.",
  },
  {
    icon: "fa-mobile",
    title: "Mobile Optimized",
    description: "Perfect experience on all devices. Desktop, tablet, or phone—seamlessly responsive design.",
  },
  {
    icon: "fa-certificate",
    title: "Government Verified",
    description: "Official government integration. Trusted by millions of Indian citizens daily.",
  },
]

export function FeaturesSection() {
  return (
    <section
      id="security"
      className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50/80 to-white dark:from-slate-900/50 dark:to-slate-800/50"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-14 lg:mb-18">
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-accent/12 text-accent font-bold text-xs sm:text-sm mb-5 smooth-shadow">
            <i className="fas fa-star" />
            Why Choose Us
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-5 leading-tight">
            Built for Excellence
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            Enterprise-grade security and user experience for government services
          </p>
        </div>

        {/* Features Grid - Professional Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
          {FEATURES.map((feature, index) => (
            <Card
              key={index}
              className="p-6 sm:p-7 lg:p-8 hover:smooth-shadow-lg transition-all duration-300 border-2 border-border hover:border-primary/20 flex flex-col hover:scale-102"
            >
              {/* Icon */}
              <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-xl bg-primary/12 flex items-center justify-center mb-5 sm:mb-6">
                <i className={`fas ${feature.icon} text-primary text-2xl sm:text-3xl`} />
              </div>

              {/* Content */}
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2.5 sm:mb-3">{feature.title}</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed flex-grow font-medium">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
