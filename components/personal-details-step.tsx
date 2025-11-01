"use client"

import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useState } from "react"

interface PersonalDetailsStepProps {
  data: any
  onChange: (data: any) => void
}

interface ValidationError {
  field: string
  message: string
}

export function PersonalDetailsStep({ data, onChange }: PersonalDetailsStepProps) {
  const [errors, setErrors] = useState<ValidationError[]>([])
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  // Validation rules
  const validateField = (name: string, value: string): string | null => {
    switch (name) {
      case "fullName":
        if (!value.trim()) return "Full name is required"
        if (value.length < 3) return "Name must be at least 3 characters"
        if (!/^[a-zA-Z\s]+$/.test(value)) return "Name can only contain letters and spaces"
        return null
      case "aadhaar":
        const aadhaarDigits = value.replace(/\s/g, "")
        if (!aadhaarDigits) return "Aadhaar number is required"
        if (!/^\d{12}$/.test(aadhaarDigits)) return "Aadhaar must be exactly 12 digits"
        return null
      case "dateOfBirth":
        if (!value) return "Date of birth is required"
        const age = new Date().getFullYear() - new Date(value).getFullYear()
        if (age < 16) return "You must be at least 16 years old"
        if (age > 100) return "Please enter a valid date of birth"
        return null
      case "gender":
        if (!value) return "Gender is required"
        return null
      case "mobile":
        if (!value) return "Mobile number is required"
        if (!/^[6-9]\d{9}$/.test(value)) return "Enter valid 10-digit mobile number starting with 6-9"
        return null
      case "email":
        if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter valid email address"
        return null
      default:
        return null
    }
  }

  const handleFieldChange = (name: string, value: string) => {
    onChange({ ...data, [name]: value })
    if (touched[name]) {
      const error = validateField(name, value)
      setErrors((prev) => prev.filter((e) => e.field !== name).concat(error ? [{ field: name, message: error }] : []))
    }
  }

  const handleFieldBlur = (name: string) => {
    setTouched((prev) => ({ ...prev, [name]: true }))
    const error = validateField(name, data[name] || "")
    setErrors((prev) => prev.filter((e) => e.field !== name).concat(error ? [{ field: name, message: error }] : []))
  }

  const getFieldError = (field: string) => errors.find((e) => e.field === field)?.message

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 sm:mb-3">
          <i className="fas fa-user mr-2 sm:mr-3 text-primary" />
          Personal Information
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground">Enter your details as per government records</p>
      </div>

      {/* DigiLocker Banner */}
      <Card className="p-4 sm:p-5 bg-primary/10 border-primary/20">
        <div className="flex items-start gap-3 sm:gap-4">
          <i className="fas fa-cloud text-primary text-lg flex-shrink-0 mt-0.5" />
          <div className="flex-grow">
            <p className="font-semibold text-primary mb-1">DigiLocker Integration</p>
            <p className="text-sm text-primary/80 mb-3">Link your DigiLocker to auto-populate your information</p>
            <button className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity">
              <i className="fas fa-link" />
              Link DigiLocker
            </button>
          </div>
        </div>
      </Card>

      {/* Form Card */}
      <Card className="p-5 sm:p-6 space-y-4 sm:space-y-5">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            <i className="fas fa-asterisk text-red-500 text-xs mr-1" />
            Full Name (as per Aadhaar)
          </label>
          <Input
            type="text"
            placeholder="Enter your full name"
            value={data.fullName || ""}
            onChange={(e) => handleFieldChange("fullName", e.target.value)}
            onBlur={() => handleFieldBlur("fullName")}
            className={`h-10 sm:h-11 text-sm sm:text-base ${getFieldError("fullName") ? "border-red-500" : ""}`}
          />
          {getFieldError("fullName") && (
            <div className="flex items-center gap-2 mt-2 text-xs text-red-600">
              <i className="fas fa-circle-exclamation flex-shrink-0" />
              {getFieldError("fullName")}
            </div>
          )}
        </div>

        {/* Aadhaar Number */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            <i className="fas fa-asterisk text-red-500 text-xs mr-1" />
            Aadhaar Number
          </label>
          <Input
            type="text"
            placeholder="XXXX XXXX XXXX"
            maxLength={14}
            value={data.aadhaar || ""}
            onChange={(e) => {
              const val =
                e.target.value
                  .replace(/\s/g, "")
                  .match(/.{1,4}/g)
                  ?.join(" ") || e.target.value
              handleFieldChange("aadhaar", val)
            }}
            onBlur={() => handleFieldBlur("aadhaar")}
            className={`h-10 sm:h-11 text-sm sm:text-base ${getFieldError("aadhaar") ? "border-red-500" : ""}`}
          />
          {getFieldError("aadhaar") && (
            <div className="flex items-center gap-2 mt-2 text-xs text-red-600">
              <i className="fas fa-circle-exclamation flex-shrink-0" />
              {getFieldError("aadhaar")}
            </div>
          )}
          <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
            <i className="fas fa-info-circle flex-shrink-0" />
            12-digit Aadhaar number from identity card
          </p>
        </div>

        {/* Date of Birth & Gender */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              <i className="fas fa-asterisk text-red-500 text-xs mr-1" />
              Date of Birth
            </label>
            <Input
              type="date"
              value={data.dateOfBirth || ""}
              onChange={(e) => handleFieldChange("dateOfBirth", e.target.value)}
              onBlur={() => handleFieldBlur("dateOfBirth")}
              className={`h-10 sm:h-11 text-sm sm:text-base ${getFieldError("dateOfBirth") ? "border-red-500" : ""}`}
            />
            {getFieldError("dateOfBirth") && (
              <div className="flex items-center gap-2 mt-2 text-xs text-red-600">
                <i className="fas fa-circle-exclamation flex-shrink-0" />
                {getFieldError("dateOfBirth")}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              <i className="fas fa-asterisk text-red-500 text-xs mr-1" />
              Gender
            </label>
            <select
              value={data.gender || ""}
              onChange={(e) => handleFieldChange("gender", e.target.value)}
              onBlur={() => handleFieldBlur("gender")}
              className={`w-full h-10 sm:h-11 px-3 border rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary ${
                getFieldError("gender") ? "border-red-500" : "border-border"
              }`}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
            {getFieldError("gender") && (
              <div className="flex items-center gap-2 mt-2 text-xs text-red-600">
                <i className="fas fa-circle-exclamation flex-shrink-0" />
                {getFieldError("gender")}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Number */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">
            <i className="fas fa-asterisk text-red-500 text-xs mr-1" />
            Mobile Number
          </label>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground px-3 py-2 sm:py-2.5 bg-slate-50 rounded-lg">
              <i className="fas fa-phone mr-2" />
              +91
            </span>
            <Input
              type="tel"
              placeholder="9000000000"
              maxLength={10}
              value={data.mobile || ""}
              onChange={(e) => handleFieldChange("mobile", e.target.value.replace(/\D/g, "").slice(0, 10))}
              onBlur={() => handleFieldBlur("mobile")}
              className={`h-10 sm:h-11 text-sm sm:text-base flex-1 ${getFieldError("mobile") ? "border-red-500" : ""}`}
            />
          </div>
          {getFieldError("mobile") && (
            <div className="flex items-center gap-2 mt-2 text-xs text-red-600">
              <i className="fas fa-circle-exclamation flex-shrink-0" />
              {getFieldError("mobile")}
            </div>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-2">Email Address (Optional)</label>
          <Input
            type="email"
            placeholder="your.email@example.com"
            value={data.email || ""}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            onBlur={() => handleFieldBlur("email")}
            className={`h-10 sm:h-11 text-sm sm:text-base ${getFieldError("email") ? "border-red-500" : ""}`}
          />
          {getFieldError("email") && (
            <div className="flex items-center gap-2 mt-2 text-xs text-red-600">
              <i className="fas fa-circle-exclamation flex-shrink-0" />
              {getFieldError("email")}
            </div>
          )}
          <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
            <i className="fas fa-info-circle flex-shrink-0" />
            We'll use this for important application updates
          </p>
        </div>
      </Card>

      {/* Privacy Notice */}
      <Card className="p-4 sm:p-5 bg-slate-50 border border-border">
        <div className="flex items-start gap-3">
          <i className="fas fa-shield text-primary flex-shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-foreground">
            <p className="font-semibold mb-1">Data Security</p>
            <p className="text-muted-foreground">
              Your personal information is protected with 256-bit SSL encryption and will never be shared with
              unauthorized parties.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
