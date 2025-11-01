"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { useState } from "react"

interface DocumentUploadStepProps {
  data: any
  onChange: (data: any) => void
}

const REQUIRED_DOCUMENTS = [
  {
    id: "identity",
    title: "Proof of Identity",
    description: "Aadhaar Card / Passport / PAN Card",
    icon: "fa-id-badge",
    acceptedFormats: "JPG, PNG, PDF",
    maxSize: "5MB",
  },
  {
    id: "address",
    title: "Proof of Address",
    description: "Utility Bill / Rent Agreement / Bank Statement",
    icon: "fa-file-invoice",
    acceptedFormats: "JPG, PNG, PDF",
    maxSize: "5MB",
  },
  {
    id: "photo",
    title: "Passport Size Photo",
    description: "Recent photograph (white background, 35x45mm)",
    icon: "fa-camera",
    acceptedFormats: "JPG, PNG",
    maxSize: "2MB",
  },
]

export function DocumentUploadStep({ data, onChange }: DocumentUploadStepProps) {
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, any>>({})
  const [dragOver, setDragOver] = useState<string | null>(null)

  const handleDragOver = (e: React.DragEvent, docId: string) => {
    e.preventDefault()
    setDragOver(docId)
  }

  const handleDragLeave = () => {
    setDragOver(null)
  }

  const handleDrop = (e: React.DragEvent, docId: string) => {
    e.preventDefault()
    setDragOver(null)
    const file = e.dataTransfer.files[0]
    if (file) {
      handleFileSelect(file, docId)
    }
  }

  const handleFileSelect = (file: File, docId: string) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      setUploadedDocs((prev) => ({
        ...prev,
        [docId]: {
          name: file.name,
          size: (file.size / 1024).toFixed(2),
          preview: e.target?.result,
          uploadedAt: new Date().toLocaleTimeString(),
        },
      }))
    }
    reader.readAsDataURL(file)
  }

  const allUploaded = REQUIRED_DOCUMENTS.every((doc) => uploadedDocs[doc.id])

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 sm:mb-3">
          <i className="fas fa-cloud-arrow-up mr-2 sm:mr-3 text-primary" />
          Upload Documents
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground">
          Upload clear, readable copies of all required documents
        </p>
      </div>

      {/* Upload Progress */}
      <div className="flex items-center gap-3 px-4 sm:px-5 py-3 bg-accent/10 rounded-lg border border-accent/20">
        <div className="flex-1">
          <p className="text-xs sm:text-sm font-medium text-accent mb-1">
            Documents Uploaded: {Object.keys(uploadedDocs).length}/{REQUIRED_DOCUMENTS.length}
          </p>
          <div className="w-full h-2 bg-accent/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${(Object.keys(uploadedDocs).length / REQUIRED_DOCUMENTS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Upload Zones */}
      <div className="space-y-4 sm:space-y-5">
        {REQUIRED_DOCUMENTS.map((doc) => {
          const uploaded = uploadedDocs[doc.id]

          return (
            <Card
              key={doc.id}
              onDragOver={(e) => handleDragOver(e, doc.id)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, doc.id)}
              className={`p-4 sm:p-5 border-2 transition-all ${
                uploaded
                  ? "border-accent bg-accent/5"
                  : dragOver === doc.id
                    ? "border-primary bg-primary/5"
                    : "border-dashed border-border hover:border-primary/50"
              }`}
            >
              <div className="flex items-start gap-3 sm:gap-4">
                {/* Icon/Preview */}
                {uploaded && uploaded.preview ? (
                  <img
                    src={uploaded.preview || "/placeholder.svg"}
                    alt="preview"
                    className="w-12 sm:w-14 h-12 sm:h-14 rounded-lg object-cover flex-shrink-0"
                  />
                ) : (
                  <div className="w-12 sm:w-14 h-12 sm:h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <i className={`fas ${doc.icon} text-primary text-lg sm:text-xl`} />
                  </div>
                )}

                {/* Content */}
                <div className="flex-grow min-w-0">
                  <h3 className="font-semibold text-foreground text-sm sm:text-base">{doc.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2">{doc.description}</p>
                  <div className="flex items-center gap-2 sm:gap-3 text-xs text-muted-foreground flex-wrap">
                    <span>{doc.acceptedFormats}</span>
                    <span>•</span>
                    <span>Max {doc.maxSize}</span>
                  </div>
                </div>

                {/* Status */}
                {uploaded ? (
                  <div className="flex flex-col items-end justify-center flex-shrink-0">
                    <div className="flex items-center gap-2 text-accent font-semibold mb-1">
                      <i className="fas fa-check-circle" />
                      <span className="text-xs sm:text-sm">Uploaded</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{uploaded.size}KB</p>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-muted-foreground flex-shrink-0">
                    <i className="fas fa-upload text-lg" />
                  </div>
                )}
              </div>

              {/* Upload File Info */}
              {uploaded && (
                <div className="mt-4 pt-4 border-t border-border flex items-start gap-2 sm:gap-3">
                  <i className="fas fa-file text-muted-foreground text-sm flex-shrink-0 mt-0.5" />
                  <div className="flex-grow min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-foreground truncate">{uploaded.name}</p>
                    <p className="text-xs text-muted-foreground">Uploaded at {uploaded.uploadedAt}</p>
                  </div>
                  <button
                    onClick={() =>
                      setUploadedDocs((prev) => {
                        const { [doc.id]: _, ...rest } = prev
                        return rest
                      })
                    }
                    className="px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                  >
                    Remove
                  </button>
                </div>
              )}

              {/* Upload Prompt */}
              {!uploaded && (
                <div
                  onClick={() => {
                    const input = document.createElement("input")
                    input.type = "file"
                    input.onchange = (e) => {
                      const file = (e.target as HTMLInputElement).files?.[0]
                      if (file) handleFileSelect(file, doc.id)
                    }
                    input.click()
                  }}
                  className="mt-4 pt-4 border-t border-dashed border-border cursor-pointer text-center"
                >
                  <p className="text-sm font-medium text-primary mb-1">Click to upload or drag and drop</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG, PDF up to {doc.maxSize}</p>
                </div>
              )}
            </Card>
          )
        })}
      </div>

      {/* Tips */}
      <Card className="p-4 sm:p-5 bg-amber-50 border border-amber-200">
        <h4 className="font-semibold text-amber-900 mb-3 flex items-center gap-2">
          <i className="fas fa-lightbulb text-amber-600" />
          Tips for Clear Documents
        </h4>
        <ul className="space-y-2 text-sm text-amber-800">
          <li className="flex items-start gap-2">
            <i className="fas fa-check text-amber-600 flex-shrink-0 mt-0.5" />
            <span>Ensure all corners of the document are visible in the frame</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="fas fa-check text-amber-600 flex-shrink-0 mt-0.5" />
            <span>Avoid glare, shadows, and poor lighting</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="fas fa-check text-amber-600 flex-shrink-0 mt-0.5" />
            <span>All text should be clearly readable at 100% zoom</span>
          </li>
          <li className="flex items-start gap-2">
            <i className="fas fa-check text-amber-600 flex-shrink-0 mt-0.5" />
            <span>For photos: use white background and neutral expression</span>
          </li>
        </ul>
      </Card>

      {/* Auto-Compression Info */}
      <Card className="p-4 sm:p-5 bg-primary/5 border border-primary/20">
        <p className="text-xs sm:text-sm text-primary flex items-center gap-2">
          <i className="fas fa-zap flex-shrink-0" />
          Large images are automatically compressed while maintaining quality
        </p>
      </Card>
    </div>
  )
}
