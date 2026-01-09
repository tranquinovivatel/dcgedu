"use client"

import { useState, useEffect } from "react"

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    // Target date: Jan 12, 2026
    const targetDate = new Date("2026-01-12T00:00:00").getTime()

    const interval = setInterval(() => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference <= 0) {
        clearInterval(interval)
        return
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex gap-4 md:gap-8 justify-center">
      {[
        { label: "Dias", value: timeLeft.days },
        { label: "Horas", value: timeLeft.hours },
        { label: "Mins", value: timeLeft.minutes },
        { label: "Segs", value: timeLeft.seconds },
      ].map((item) => (
        <div key={item.label} className="flex flex-col items-center">
          <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-2xl md:text-3xl font-bold">
            {String(item.value).padStart(2, "0")}
          </div>
          <span className="mt-2 text-xs uppercase tracking-wider opacity-80">{item.label}</span>
        </div>
      ))}
    </div>
  )
}
