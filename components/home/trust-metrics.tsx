import { CalendarCheck, HeartPulse, Smile, Stethoscope } from "lucide-react"
import { Reveal } from "@/components/home/reveal"

const METRICS = [
  { icon: CalendarCheck, value: "10,000+", label: "Consultations booked" },
  { icon: Smile, value: "98.4%", label: "Patient satisfaction" },
  { icon: Stethoscope, value: "500+", label: "Verified specialists" },
  { icon: HeartPulse, value: "64", label: "Districts covered" },
]

export function TrustMetrics() {
  return (
    <section className="container-page py-6">
      <Reveal>
        <div className="grid gap-6 rounded-3xl bg-[#0b2b36] px-6 py-10 text-white sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
          {METRICS.map((metric) => (
            <div key={metric.label} className="flex items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-mint">
                <metric.icon className="size-5" />
              </span>
              <div>
                <p className="font-heading text-2xl font-semibold">{metric.value}</p>
                <p className="text-xs text-white/60">{metric.label}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
