"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, BadgeCheck, CalendarCheck, MapPin, Search, Video } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const STATS = [
  { value: "8", label: "Medical departments" },
  { value: "100%", label: "BMDC checked doctors" },
  { value: "24/7", label: "Online slot booking" },
]

export function Hero() {
  const router = useRouter()
  const reduce = useReducedMotion()
  const [search, setSearch] = useState("")
  const [city, setCity] = useState("")

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (search.trim()) params.set("search", search.trim())
    if (city.trim()) params.set("city", city.trim())
    router.push(params.size ? `/doctors?${params}` : "/doctors")
  }

  return (
    <section className="relative isolate overflow-hidden bg-[#0b2b36]">
      <div className="absolute -top-32 -left-24 -z-10 size-[28rem] rounded-full bg-primary/35 blur-3xl" />
      <div className="absolute -right-24 -bottom-40 -z-10 size-[32rem] rounded-full bg-mint/15 blur-3xl" />

      <div className="container-page grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[1.15fr_1fr]">
        <div className="text-white">
          <motion.p
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-mint"
          >
            <BadgeCheck className="size-3.5" />
            Verified specialists across Bangladesh
          </motion.p>

          <motion.h1 {...rise(0.08)} className="mt-5 text-4xl leading-tight font-semibold sm:text-5xl">
            The right specialist, <span className="text-mint">at a time that is really free.</span>
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-4 max-w-xl text-sm text-white/70 sm:text-base">
            Search by specialty or city, see the exact consultation slots a doctor has left, pay
            securely and join in person or on video.
          </motion.p>

          <motion.form
            {...rise(0.24)}
            onSubmit={handleSearch}
            className="mt-8 flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/10 p-2 backdrop-blur sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/60" />
              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Specialty, problem or doctor name"
                aria-label="Search specialists"
                className="h-12 border-0 bg-transparent pl-9 text-white placeholder:text-white/55 focus-visible:ring-0"
              />
            </div>
            <div className="relative sm:w-48">
              <MapPin className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/60" />
              <Input
                value={city}
                onChange={(event) => setCity(event.target.value)}
                placeholder="City"
                aria-label="City"
                className="h-12 border-0 bg-transparent pl-9 text-white placeholder:text-white/55 focus-visible:ring-0"
              />
            </div>
            <Button type="submit" className="h-12 px-6">
              Search
            </Button>
          </motion.form>

          <motion.div {...rise(0.32)} className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-2xl font-semibold text-mint">{stat.value}</p>
                <p className="text-xs text-white/60">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div {...rise(0.3)} className="relative hidden lg:block">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <p className="text-xs font-semibold tracking-[0.18em] text-mint uppercase">
              Next available
            </p>

            <div className="mt-4 space-y-3">
              {[
                { name: "Cardiology", time: "Today, 6:00 PM", mode: "In-person" },
                { name: "Dermatology", time: "Tomorrow, 12:00 PM", mode: "Online" },
                { name: "Pediatrics", time: "Tomorrow, 9:30 AM", mode: "In-person" },
              ].map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3 text-white"
                >
                  <div>
                    <p className="text-sm font-semibold">{item.name}</p>
                    <p className="text-xs text-white/60">{item.time}</p>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px]">
                    {item.mode === "Online" ? (
                      <Video className="size-3" />
                    ) : (
                      <CalendarCheck className="size-3" />
                    )}
                    {item.mode}
                  </span>
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              className="mt-5 h-11 w-full border-white/20 bg-transparent text-white hover:bg-white/10"
              render={<Link href="/doctors" />}
              nativeButton={false}
            >
              Browse all specialists <ArrowRight className="size-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
