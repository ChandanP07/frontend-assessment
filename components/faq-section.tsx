"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"

const faqs = [
  {
    category: "Getting Started",
    icon: "fa-rocket",
    question: "What documents are required for a driving license?",
    answer:
      "You need a valid ID proof (Aadhaar/Passport), address proof, age proof, 4 passport-sized photos, filled application form (Form 1), and eye test certificate. Complete list available in the portal.",
  },
  {
    category: "Getting Started",
    icon: "fa-rocket",
    question: "How long does the license application take?",
    answer:
      "Typically 2-3 weeks from application to delivery after successful verification and test completion. You can track status real-time using your application ID.",
  },
  {
    category: "Processing",
    icon: "fa-hourglass-end",
    question: "Can I renew my license online?",
    answer:
      "Yes, license renewal can be done completely online. You can apply up to 180 days before expiry. No need to visit RTO office.",
  },
  {
    category: "Payment",
    icon: "fa-credit-card",
    question: "What are the payment methods available?",
    answer:
      "We accept all major credit/debit cards, UPI, NetBanking, NEFT, and Wallet payments. All transactions are 256-bit SSL encrypted and secure.",
  },
  {
    category: "Tracking",
    icon: "fa-map",
    question: "Can I track my application status?",
    answer:
      "Yes, you can track your application real-time using your application ID. SMS and email notifications are sent at each stage.",
  },
  {
    category: "Support",
    icon: "fa-headset",
    question: "What if my application is rejected?",
    answer:
      "You will receive a detailed rejection reason via email within 24 hours. You can reapply after addressing the issues with no additional fee.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 sm:mb-14 lg:mb-18">
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-primary/10 text-primary font-bold text-xs sm:text-sm mb-5 smooth-shadow">
            <i className="fas fa-circle-question" />
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-5">Common Questions</h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-medium">
            Find answers to questions about licensing, registration, and our services
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3 sm:space-y-4 mb-14 sm:mb-16 lg:mb-20">
          {faqs.map((faq, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:smooth-shadow-lg transition-all duration-300 border-2 border-border hover:border-primary/20"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-5 sm:px-6 lg:px-7 py-5 sm:py-6 flex items-start sm:items-center justify-between gap-4 sm:gap-5 bg-white hover:bg-slate-50/50 transition-colors"
                aria-expanded={openIndex === index}
              >
                <div className="flex items-start sm:items-center gap-4 sm:gap-5 flex-1 text-left">
                  <div className="flex-shrink-0 w-11 sm:w-12 h-11 sm:h-12 rounded-lg bg-primary/12 flex items-center justify-center hidden sm:flex">
                    <i className={`fas ${faq.icon} text-primary text-base`} />
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-xs sm:text-sm text-accent font-bold mb-1.5">{faq.category}</p>
                    <p className="font-bold text-foreground text-sm sm:text-base text-left">{faq.question}</p>
                  </div>
                </div>
                <i
                  className={`fas fa-chevron-down text-primary text-lg flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-5 sm:px-6 lg:px-7 py-5 sm:py-6 bg-slate-50/50 border-t-2 border-border text-sm sm:text-base text-foreground leading-relaxed animate-slide-in-up font-medium">
                  {faq.answer}
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Still Have Questions */}
        <div className="p-7 sm:p-8 lg:p-9 bg-gradient-to-r from-primary/8 to-secondary/8 rounded-2xl border-2 border-primary/15">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">
            <div className="flex-grow text-center sm:text-left">
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2">Still have questions?</h3>
              <p className="text-sm sm:text-base text-muted-foreground font-medium">
                Our support team is available 24/7 to help you
              </p>
            </div>
            <a
              href="mailto:support@parivahan.gov.in"
              className="flex-shrink-0 inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 bg-primary text-white font-bold rounded-lg hover:opacity-90 transition-all smooth-shadow hover:smooth-shadow-lg whitespace-nowrap text-sm sm:text-base"
            >
              <i className="fas fa-envelope" />
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
