"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"

interface Stat {
  value: string
  prefix?: string
  suffix?: string
  label: string
  icon: string
}

const stats: Stat[] = [
  { prefix: "", value: "25", suffix: "+Lakh", label: "Active Users", icon: "fa-users" },
  { prefix: "", value: "100", suffix: "+Lakh", label: "Licenses Issued", icon: "fa-certificate" },
  { prefix: "", value: "2", suffix: "+Crore", label: "Vehicles Registered", icon: "fa-car" },
  { prefix: "", value: "24", suffix: "/7", label: "Support Available", icon: "fa-headset" },
]

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [counts, setCounts] = useState<Record<number, number>>({})

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const timers: NodeJS.Timeout[] = []
    stats.forEach((stat, index) => {
      const numericValue = Number.parseInt(stat.value)
      let current = 0
      const increment = Math.ceil(numericValue / 25)

      const timer = setInterval(() => {
        current += increment
        if (current >= numericValue) {
          setCounts((prev) => ({ ...prev, [index]: numericValue }))
          clearInterval(timer)
        } else {
          setCounts((prev) => ({ ...prev, [index]: current }))
        }
      }, 40)

      timers.push(timer)
    })

    return () => timers.forEach(clearInterval)
  }, [isVisible])

  return (
    <section className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50/80 to-white/80 dark:from-slate-900/50 dark:to-slate-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-14 lg:mb-18">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-5">
            Trusted by Millions
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground font-medium">
            Join millions of Indians who trust Parivahan Sewa for their transport needs
          </p>
        </div>

        {/* Stats Grid - Card Based */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="p-5 sm:p-6 lg:p-8 text-center hover:smooth-shadow-lg transition-all duration-300 border-2 border-border hover:border-primary/20 hover:scale-105 cursor-default"
            >
              {/* Icon */}
              <div className="flex justify-center mb-4 sm:mb-5">
                <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-xl bg-gradient-to-br from-primary/15 to-secondary/15 flex items-center justify-center">
                  <i className={`fas ${stat.icon} text-primary text-xl sm:text-2xl`} />
                </div>
              </div>

              {/* Number */}
              <div className="mb-3 sm:mb-4">
                <p className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {counts[index] || 0}
                  <span className="text-base sm:text-lg lg:text-xl ml-1">{stat.suffix}</span>
                </p>
              </div>

              {/* Label */}
              <p className="text-xs sm:text-sm lg:text-base text-muted-foreground font-bold">{stat.label}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
