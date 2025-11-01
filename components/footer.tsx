"use client";
import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-foreground to-foreground/95 text-primary-foreground py-12 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-10 sm:mb-12 lg:mb-14">
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <i className="fas fa-shield text-white" />
              </div>
              <h3 className="text-lg font-bold">Parivahan Sewa</h3>
            </div>
            <p className="text-sm text-primary-foreground/75 leading-relaxed font-medium">
              Official government portal for digital transport services in India.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-base mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/apply-license"
                  className="text-primary-foreground/70 hover:text-white transition-colors font-medium"
                >
                  Driving License
                </Link>
              </li>
              <li>
                <Link
                  href="/register-vehicle"
                  className="text-primary-foreground/70 hover:text-white transition-colors font-medium"
                >
                  Vehicle Registration
                </Link>
              </li>
              <li>
                <Link
                  href="/challan-status"
                  className="text-primary-foreground/70 hover:text-white transition-colors font-medium"
                >
                  Check Challan
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-base mb-4">Support</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="#" className="text-primary-foreground/70 hover:text-white transition-colors font-medium">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#" className="text-primary-foreground/70 hover:text-white transition-colors font-medium">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="#" className="text-primary-foreground/70 hover:text-white transition-colors font-medium">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-base mb-4">Legal</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="#" className="text-primary-foreground/70 hover:text-white transition-colors font-medium">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-primary-foreground/70 hover:text-white transition-colors font-medium">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="#" className="text-primary-foreground/70 hover:text-white transition-colors font-medium">
                  Accessibility
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 sm:pt-10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-5 text-xs sm:text-sm text-primary-foreground/65">
            <p>&copy; {currentYear} Government of India. All rights reserved.</p>
            <div className="flex gap-5 sm:gap-6">
              <Link href="#" className="hover:text-white transition-colors font-medium">
                Twitter
              </Link>
              <Link href="#" className="hover:text-white transition-colors font-medium">
                Facebook
              </Link>
              <Link href="#" className="hover:text-white transition-colors font-medium">
                LinkedIn
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
