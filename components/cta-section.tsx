"use client";
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary via-primary to-secondary relative overflow-hidden">
      <div className="absolute inset-0 opacity-12">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Main CTA */}
        <div className="text-center mb-12 sm:mb-14 lg:mb-18">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5 sm:mb-6 leading-tight">
            Join Millions of Satisfied Citizens
          </h2>
          <p className="text-base sm:text-lg text-white/95 max-w-2xl mx-auto leading-relaxed font-medium">
            Experience hassle-free government services. Fast, secure, transparent—all in one platform.
          </p>
        </div>

        {/* CTA Buttons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 max-w-2xl mx-auto mb-14 sm:mb-16 lg:mb-20">
          <Link
            href="/apply-license"
            className="flex flex-col items-center justify-center gap-3 px-6 py-6 sm:py-7 bg-white text-primary font-bold rounded-xl hover:bg-slate-50 transition-all smooth-shadow-lg hover:smooth-shadow-xl hover:scale-105 text-base sm:text-lg"
          >
            <i className="fas fa-id-card text-2xl sm:text-3xl" />
            <span>Get Driving License</span>
          </Link>
          <Link
            href="/register-vehicle"
            className="flex flex-col items-center justify-center gap-3 px-6 py-6 sm:py-7 bg-white text-secondary font-bold rounded-xl hover:bg-slate-50 transition-all smooth-shadow-lg hover:smooth-shadow-xl hover:scale-105 text-base sm:text-lg"
          >
            <i className="fas fa-car text-2xl sm:text-3xl" />
            <span>Register Vehicle</span>
          </Link>
        </div>

        {/* Value Propositions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-3xl mx-auto">
          <ValueProposition icon="fa-bolt" text="Faster than ever" subtext="Complete in minutes" />
          <ValueProposition icon="fa-shield" text="Completely secure" subtext="256-bit encrypted" />
          <ValueProposition icon="fa-headset" text="24/7 support" subtext="Always available" />
        </div>
      </div>
    </section>
  )
}

function ValueProposition({ icon, text, subtext }: { icon: string; text: string; subtext: string }) {
  return (
    <div className="flex flex-col items-center text-center text-white p-5 sm:p-6">
      <i className={`fas ${icon} text-3xl sm:text-4xl mb-3 sm:mb-4 text-white/90`} />
      <p className="font-bold text-base sm:text-lg mb-1">{text}</p>
      <p className="text-sm text-white/80 font-medium">{subtext}</p>
    </div>
  )
}
