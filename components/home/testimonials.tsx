"use client"

import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

import { Button } from "@/components/ui/button"
import { RatingStars } from "@/components/doctors/rating-stars"
import { UserAvatar } from "@/components/shared/user-avatar"
import { SectionHeading } from "@/components/home/section-heading"
import { cn } from "@/lib/utils"

const FEEDBACK = [
  {
    name: "Sharmin Akter",
    city: "Mirpur, Dhaka",
    department: "Pediatrics",
    rating: 5,
    text: "My son had fever for three days and every chamber told me to come and wait. On CareSync I picked a 9:30 slot, paid online and we were seen on time. The prescription was in my dashboard before we reached home.",
  },
  {
    name: "Rezaul Karim",
    city: "Panchlaish, Chattogram",
    department: "Orthopedics",
    rating: 5,
    text: "I booked an orthopedic consultation for my back pain. What I liked most is that the slot I picked was really free, nobody else was sitting there with the same serial number.",
  },
  {
    name: "Tahmina Islam",
    city: "Uttara, Dhaka",
    department: "Dermatology",
    rating: 4,
    text: "The AI assistant suggested dermatology for my skin rash and showed me three verified doctors right away. I booked an online visit in the evening and did not have to take a day off work.",
  },
  {
    name: "Mohammad Faisal",
    city: "Rajshahi",
    department: "General Medicine",
    rating: 5,
    text: "Living outside Dhaka, finding a good doctor used to mean travelling. Now I do my diabetes follow up online every month and keep all my prescriptions in one place.",
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)

  // move on by itself, but stop as soon as the visitor takes control
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => setIndex((value) => (value + 1) % FEEDBACK.length), 6000)
    return () => clearInterval(timer)
  }, [paused])

  const go = (next: number) => {
    setPaused(true)
    setIndex((next + FEEDBACK.length) % FEEDBACK.length)
  }

  const item = FEEDBACK[index]

  return (
    <section className="bg-secondary/40 py-16 sm:py-20">
      <div className="container-page">
        <SectionHeading eyebrow="Patient feedback" title="What patients say after their visit" />

        <div className="mx-auto mt-10 max-w-3xl rounded-3xl border bg-card p-8 shadow-xs sm:p-10">
          <Quote className="size-8 text-primary/25" />
          <p className="mt-4 min-h-32 text-base leading-relaxed sm:min-h-28 sm:text-lg">
            {item.text}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
            <div className="flex items-center gap-3">
              <UserAvatar name={item.name} className="size-11" />
              <div>
                <p className="text-sm font-semibold">{item.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.department} · {item.city}
                </p>
              </div>
            </div>
            <RatingStars rating={item.rating} />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <Button variant="outline" size="icon-lg" aria-label="Previous review" onClick={() => go(index - 1)}>
            <ChevronLeft className="size-4" />
          </Button>

          <div className="flex gap-1.5">
            {FEEDBACK.map((feedback, dot) => (
              <button
                key={feedback.name}
                onClick={() => go(dot)}
                aria-label={`Show review ${dot + 1}`}
                aria-current={dot === index}
                className={cn(
                  "h-2 rounded-full transition-all",
                  dot === index ? "w-6 bg-primary" : "w-2 bg-border hover:bg-primary/40"
                )}
              />
            ))}
          </div>

          <Button variant="outline" size="icon-lg" aria-label="Next review" onClick={() => go(index + 1)}>
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
