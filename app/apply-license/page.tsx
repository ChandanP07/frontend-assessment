"use client";

import { Header } from "@/components/header";
import { ApplicationForm } from "@/components/application-form";
import { ProgressTracker } from "@/components/progress-tracker";
import { useState } from "react";
import { LicenseTypeStep }from '@/components/license-type-step';

export default function ApplyLicensePage() {
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-slate-50">
      <Header />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProgressTracker currentStep={currentStep} totalSteps={4} />
        <ApplicationForm currentStep={currentStep} onStepChange={setCurrentStep} />
      </div>
    </main>
  );
}
