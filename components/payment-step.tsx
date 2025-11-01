"use client"

import { Card } from "@/components/ui/card"
import { useState } from "react"

interface PaymentStepProps {
  data: any
}

const PAYMENT_METHODS = [
  { id: "debit", name: "Debit Card", icon: "fa-credit-card" },
  { id: "credit", name: "Credit Card", icon: "fa-credit-card" },
  { id: "netbanking", name: "Net Banking", icon: "fa-building" },
  { id: "upi", name: "UPI", icon: "fa-mobile" },
  { id: "wallet", name: "Wallet", icon: "fa-wallet" },
]

const CHARGES = [
  { label: "License Application Fee", amount: 150 },
  { label: "Smart Card Fee", amount: 200 },
  { label: "Service Charge", amount: 50 },
]

export function PaymentStep({ data }: PaymentStepProps) {
  const [selectedMethod, setSelectedMethod] = useState("upi")
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentConfirmed, setPaymentConfirmed] = useState(false)

  const totalAmount = CHARGES.reduce((sum, charge) => sum + charge.amount, 0)

  const handlePay = async () => {
    setIsProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
    setPaymentConfirmed(true)
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 sm:mb-3">
          <i className="fas fa-credit-card mr-2 sm:mr-3 text-primary" />
          Complete Payment
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground">
          Secure payment gateway powered by Government of India
        </p>
      </div>

      {/* Payment Summary */}
      <Card className="p-5 sm:p-6 bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/10">
        <h3 className="font-bold text-foreground mb-5 flex items-center gap-2">
          <i className="fas fa-receipt text-primary" />
          Payment Summary
        </h3>

        {/* Charges */}
        <div className="space-y-3 mb-5 pb-5 border-b border-border">
          {CHARGES.map((charge, idx) => (
            <div key={idx} className="flex justify-between items-center text-sm">
              <span className="text-muted-foreground">{charge.label}</span>
              <span className="font-semibold text-foreground">₹{charge.amount}</span>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="flex justify-between items-center">
          <span className="font-bold text-foreground text-lg">Total Amount</span>
          <span className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            ₹{totalAmount}
          </span>
        </div>
      </Card>

      {/* Payment Method Selection */}
      <div>
        <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
          <i className="fas fa-wallet text-primary" />
          Select Payment Method
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {PAYMENT_METHODS.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`p-4 sm:p-5 rounded-lg border-2 transition-all text-center ${
                selectedMethod === method.id ? "border-primary bg-primary/10" : "border-border hover:border-primary/30"
              }`}
            >
              <i className={`fas ${method.icon} text-2xl sm:text-3xl text-primary mb-2 block`} />
              <p className="text-xs sm:text-sm font-semibold text-foreground">{method.name}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Security Badge */}
      <Card className="p-4 sm:p-5 bg-accent/10 border border-accent/20">
        <div className="flex items-start gap-3 sm:gap-4">
          <i className="fas fa-shield-check text-accent text-lg sm:text-xl flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-accent mb-1">Secure Payment</h4>
            <p className="text-xs sm:text-sm text-accent/90">
              Your payment information is encrypted with 256-bit SSL. This is an official Government of India portal
              verified by DIGICERT.
            </p>
          </div>
        </div>
      </Card>

      {/* Terms & Conditions */}
      <Card className="p-4 sm:p-5 bg-slate-50 border border-border">
        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" defaultChecked className="mt-1 flex-shrink-0 w-4 h-4 accent-primary rounded" />
          <span className="text-xs sm:text-sm text-foreground">
            I agree to the{" "}
            <a href="#" className="text-primary font-semibold hover:underline">
              terms and conditions
            </a>{" "}
            and authorize the payment of <span className="font-bold">₹{totalAmount}</span> for my application
            processing.
          </span>
        </label>
      </Card>

      {/* Payment Button */}
      <button
        onClick={handlePay}
        disabled={isProcessing || paymentConfirmed}
        className={`w-full py-3 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all flex items-center justify-center gap-2 ${
          paymentConfirmed
            ? "bg-accent text-white"
            : isProcessing
              ? "bg-primary text-white"
              : "bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 smooth-shadow-lg"
        }`}
      >
        {paymentConfirmed ? (
          <>
            <i className="fas fa-check-circle" />
            Payment Successful
          </>
        ) : isProcessing ? (
          <>
            <i className="fas fa-spinner animate-spin" />
            Processing Payment...
          </>
        ) : (
          <>
            <i className="fas fa-lock" />
            Pay ₹{totalAmount} Securely
          </>
        )}
      </button>

      {/* Confirmation Message */}
      {paymentConfirmed && (
        <Card className="p-5 sm:p-6 bg-accent/10 border-2 border-accent animate-fade-in">
          <div className="flex items-start gap-4">
            <i className="fas fa-circle-check text-accent text-3xl sm:text-4xl flex-shrink-0" />
            <div>
              <h4 className="font-bold text-accent text-lg mb-2">Payment Successful!</h4>
              <p className="text-sm text-accent/90 mb-3">
                Your application has been submitted successfully. You'll receive a confirmation email shortly with your
                application ID.
              </p>
              <p className="text-xs text-accent/70">
                <i className="fas fa-envelope mr-2" />
                Check your email for status updates
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Support */}
      <div className="text-center p-4 sm:p-5 bg-slate-50 rounded-lg border border-border">
        <p className="text-xs sm:text-sm text-muted-foreground mb-3">Having trouble with payment?</p>
        <a
          href="mailto:support@parivahan.gov.in"
          className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80"
        >
          <i className="fas fa-headset" />
          Contact Support (24/7)
        </a>
      </div>
    </div>
  )
}
