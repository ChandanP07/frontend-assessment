"use client"

import { Card } from "@/components/ui/card"

interface ProgressTrackerProps {
  currentStep: number
  totalSteps: number
}

const STEPS = [
  { number: 1, label: "License Type", icon: "fa-square-1" },
  { number: 2, label: "Personal Info", icon: "fa-square-2" },
  { number: 3, label: "Documents", icon: "fa-square-3" },
  { number: 4, label: "Payment", icon: "fa-square-4" },
  { number: 5, label: "Confirmation", icon: "fa-square-5" },
]

export function ProgressTracker({ currentStep, totalSteps }: ProgressTrackerProps) {
  const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100

  return (
    <Card className="p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8 lg:mb-10">
      {/* Progress Bar */}
      <div className="mb-6 sm:mb-8">
        <div className="flex justify-between items-center mb-3 sm:mb-4">
          <h3 className="font-semibold text-foreground text-sm sm:text-base">
            Step {currentStep} of {totalSteps}
          </h3>
          <span className="text-xs sm:text-sm font-medium text-accent bg-accent/10 px-2.5 sm:px-3 py-1 rounded-full">
            {Math.round(progressPercentage)}% Complete
          </span>
        </div>
        <div className="w-full h-2 sm:h-2.5 bg-border rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Step Indicators */}
      <div className="flex items-center justify-between relative">
        {/* Connector Line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-border -z-10 hidden sm:block" />
        <div
          className="absolute top-5 left-0 h-0.5 bg-gradient-to-r from-primary to-secondary -z-10 hidden sm:block transition-all duration-500"
          style={{ width: `${progressPercentage}%` }}
        />

        {STEPS.map((step) => {
          const isCompleted = step.number < currentStep
          const isActive = step.number === currentStep
          const isUpcoming = step.number > currentStep

          return (
            <div key={step.number} className="flex flex-col items-center flex-1">
              {/* Step Circle */}
              <div
                className={`w-8 sm:w-10 h-8 sm:h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 relative z-10 flex-shrink-0 ${
                  isCompleted
                    ? "bg-accent text-white shadow-lg shadow-accent/30"
                    : isActive
                      ? "bg-primary text-white shadow-lg shadow-primary/50 ring-4 ring-primary/20 scale-110"
                      : "bg-border text-muted-foreground"
                }`}
              >
                {isCompleted ? (
                  <i className="fas fa-check text-xs sm:text-sm" />
                ) : (
                  <span className="text-xs sm:text-sm">{step.number}</span>
                )}
              </div>

              {/* Step Label */}
              <span
                className={`text-xs sm:text-sm font-semibold mt-2 text-center px-1 transition-colors ${
                  isCompleted || isActive ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {step.label}
              </span>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
