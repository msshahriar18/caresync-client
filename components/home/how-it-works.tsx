import { CalendarCheck, CreditCard, Search, Video } from "lucide-react"

import { Reveal, Stagger, StaggerItem } from "@/components/home/reveal"
import { SectionHeading } from "@/components/home/section-heading"

const STEPS = [
  {
    icon: Search,
    title: "Find a doctor",
    text: "Search by department, city or fee and compare verified specialists side by side.",
  },
  {
    icon: CalendarCheck,
    title: "Pick a slot",
    text: "Open the doctor's profile and choose a real consultation slot from their schedule.",
  },
  {
    icon: CreditCard,
    title: "Instant payment",
    text: "Pay the consultation fee through SSLCommerz. The slot is held while you pay.",
  },
  {
    icon: Video,
    title: "Get consultation",
    text: "Attend at the chamber or join online, then download your prescription afterwards.",
  },
]

export function HowItWorks() {
  return (
    <section className="container-page py-16 sm:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="How CareSync works"
          title="Four steps from symptom to prescription"
        />
      </Reveal>

      <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <StaggerItem key={step.title} className="h-full">
            <div className="relative flex h-full flex-col rounded-2xl border bg-card p-6">
              <span className="absolute top-5 right-5 font-heading text-4xl font-semibold text-muted/70">
                {index + 1}
              </span>
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <step.icon className="size-5" />
              </span>
              <h3 className="mt-4 font-sans text-base font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
