"use client"

import { Card } from "@/components/ui/card"
import { useState } from "react"

interface LicenseTypeStepProps {
  data: any
  onChange: (data: any) => void
}

const LICENSE_OPTIONS = [
  {
    id: "learners",
    title: "Learner's License",
    description: "For first-time applicants",
    fee: "₹150",
    validity: "Valid for 6 months",
    icon: "fa-graduation-cap",
    benefits: ["Valid for 6 months", "Allows practice driving", "Required before permanent license"],
  },
  {
    id: "permanent",
    title: "Permanent License",
    description: "After 30 days from Learner's",
    fee: "₹200",
    validity: "Valid for 20 years",
    icon: "fa-certificate",
    benefits: ["Valid for 20 years", "Full driving authority", "Nationwide validity"],
  },
]

export function LicenseTypeStep({ data, onChange }: LicenseTypeStepProps) {
  const [showDetails, setShowDetails] = useState<string | null>(null)

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 sm:mb-3">
          <i className="fas fa-id-card mr-2 sm:mr-3 text-primary" />
          Select License Type
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground">
          Choose the type of driving license you want to apply for
        </p>
      </div>

      {/* Info Banner */}
      <Card className="p-4 sm:p-5 bg-accent/10 border-accent/20">
        <div className="flex items-start gap-3">
          <i className="fas fa-info-circle text-accent text-lg flex-shrink-0 mt-0.5" />
          <div className="flex-grow min-w-0">
            <p className="font-semibold text-accent mb-1">First time applicant?</p>
            <p className="text-sm text-accent/90">
              Start with Learner's License. After 30 days of valid driving, you can upgrade to Permanent License.
            </p>
          </div>
        </div>
      </Card>

      {/* License Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {LICENSE_OPTIONS.map((option) => {
          const isSelected = data.licenseType === option.id

          return (
            <Card
              key={option.id}
              onClick={() => onChange({ ...data, licenseType: option.id })}
              className={`p-5 sm:p-6 cursor-pointer transition-all duration-300 border-2 ${
                isSelected
                  ? "border-primary bg-primary/5 smooth-shadow-lg"
                  : "border-border hover:border-primary/30 hover:smooth-shadow"
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4 sm:mb-5">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div
                    className={`w-12 sm:w-14 h-12 sm:h-14 rounded-lg flex items-center justify-center ${
                      isSelected ? "bg-primary/20" : "bg-primary/10"
                    }`}
                  >
                    <i className={`fas ${option.icon} text-primary text-xl sm:text-2xl`} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">{option.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">{option.description}</p>
                  </div>
                </div>
                {isSelected && (
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                    <i className="fas fa-check text-white text-sm" />
                  </div>
                )}
              </div>

              {/* Fee & Validity */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-5 pb-4 sm:pb-5 border-b border-border">
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium mb-1">Application Fee</p>
                  <p className="text-xl sm:text-2xl font-bold text-primary">{option.fee}</p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium mb-1">Validity</p>
                  <p className="text-lg sm:text-xl font-bold text-foreground">{option.validity}</p>
                </div>
              </div>

              {/* Benefits */}
              <div className="space-y-2">
                {option.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <i className="fas fa-check text-accent text-sm flex-shrink-0" />
                    <span className="text-xs sm:text-sm text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Selection Indicator */}
              {isSelected && (
                <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-primary/20">
                  <p className="text-xs sm:text-sm font-semibold text-primary flex items-center gap-2">
                    <i className="fas fa-check-circle" />
                    Selected
                  </p>
                </div>
              )}
            </Card>
          )
        })}
      </div>

      {/* Additional Info */}
      <Card className="p-5 sm:p-6 bg-slate-50 border border-border">
        <h4 className="font-semibold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
          <i className="fas fa-question-circle text-primary" />
          Need Help Choosing?
        </h4>
        <div className="space-y-3 text-sm text-foreground">
          <p>
            <span className="font-semibold">Learner's License:</span> Required to learn driving. Must be held for 30
            days before applying for permanent license.
          </p>
          <p>
            <span className="font-semibold">Permanent License:</span> Grants full driving authority nationwide. Valid
            for 20 years with option to renew.
          </p>
        </div>
      </Card>
    </div>
  )
}
