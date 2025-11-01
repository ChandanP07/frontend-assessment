"use client"

import { Button } from "@/components/ui/button"
import { LicenseTypeStep } from "@/components/license-type-step"
import { PersonalDetailsStep } from "@/components/personal-details-step"
import { DocumentUploadStep } from "@/components/document-upload-step"
import { PaymentStep } from "@/components/payment-step"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface ApplicationFormProps {
  currentStep: number
  onStepChange: (step: number) => void
}

export function ApplicationForm({ currentStep, onStepChange }: ApplicationFormProps) {
  const [formData, setFormData] = useState({
    licenseType: "",
    fullName: "",
    aadhaar: "",
    dateOfBirth: "",
    gender: "",
    mobile: "",
    email: "",
    documents: [],
  })

  const handleNext = () => {
    if (currentStep < 4) {
      onStepChange(currentStep + 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handlePrev = () => {
    if (currentStep > 1) {
      onStepChange(currentStep - 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <LicenseTypeStep data={formData} onChange={setFormData} />
      case 2:
        return <PersonalDetailsStep data={formData} onChange={setFormData} />
      case 3:
        return <DocumentUploadStep data={formData} onChange={setFormData} />
      case 4:
        return <PaymentStep data={formData} />
      default:
        return null
    }
  }

  return (
    <div>
      {renderStep()}

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-8">
        <Button
          variant="outline"
          onClick={handlePrev}
          disabled={currentStep === 1}
          className="flex items-center gap-2 bg-transparent"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </Button>
        <Button onClick={handleNext} disabled={currentStep === 4} className="ml-auto flex items-center gap-2">
          Continue
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
