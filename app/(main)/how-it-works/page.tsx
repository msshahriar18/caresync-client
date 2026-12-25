import type { Metadata } from "next"
import Link from "next/link"
import { CalendarCheck, CreditCard, FileText, Search, ShieldCheck, Video } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/home/section-heading"

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "See how booking a specialist on CareSync works, from searching a department to downloading your prescription.",
}

const STEPS = [
  {
    icon: Search,
    title: "1. Find the right specialist",
    text: "Filter by department, city and consultation fee. Every profile shows the doctor's degrees, BMDC registration, chamber and patient rating, so you can compare before you decide.",
  },
  {
    icon: CalendarCheck,
    title: "2. Choose a real slot",
    text: "Doctors publish their own schedule, so you only see times that are still free. Pick in person or online, then write a short note about your symptoms for the doctor.",
  },
  {
    icon: CreditCard,
    title: "3. Pay and get confirmed",
    text: "Pay the fee through SSLCommerz. The slot is held for 20 minutes while you pay, and your appointment is only confirmed after the gateway verifies the payment on our server.",
  },
  {
    icon: Video,
    title: "4. Attend the consultation",
    text: "Go to the chamber at your time or join the online visit. The doctor marks your attendance, writes the prescription and the visit moves to completed.",
  },
  {
    icon: FileText,
    title: "5. Keep your records",
    text: "Prescriptions, consultation notes and payment receipts stay in your dashboard. Download a PDF receipt or prescription any time you need it.",
  },
]

const FAQ = [
  {
    question: "Is my appointment confirmed as soon as I pay?",
    answer:
      "It is confirmed once our server verifies the payment with SSLCommerz. If you close the browser during payment, the slot is released after 20 minutes and nothing is charged to you.",
  },
  {
    question: "Can I cancel a booking?",
    answer:
      "Yes. You can cancel a pending or confirmed appointment from My Appointments until the doctor starts the consultation. The slot goes back into the doctor's schedule straight away.",
  },
  {
    question: "How do you check that a doctor is real?",
    answer:
      "Doctors upload their BMDC registration number and licence documents when they join. An admin reviews the documents and only approved profiles appear in search.",
  },
  {
    question: "What does the AI Health Assistant do?",
    answer:
      "It reads the symptoms you describe and suggests which department fits best, along with specialists who are open for booking. It never gives a diagnosis or medicine and it is not a substitute for a doctor.",
  },
]

export default function HowItWorksPage() {
  return (
    <div className="container-page py-12 sm:py-16">
      <SectionHeading
        eyebrow="How it works"
        title="From symptom to prescription in five steps"
        description="CareSync keeps the whole visit in one place, so you are never guessing whether a slot, a payment or a prescription went through."
      />

      <div className="mx-auto mt-12 max-w-3xl space-y-4">
        {STEPS.map((step) => (
          <div key={step.title} className="flex gap-4 rounded-2xl border bg-card p-6">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <step.icon className="size-5" />
            </span>
            <div>
              <h2 className="font-sans text-base font-semibold">{step.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="mx-auto mt-16 max-w-3xl">
        <h2 className="text-2xl font-semibold">Common questions</h2>
        <div className="mt-6 divide-y rounded-2xl border bg-card">
          {FAQ.map((item) => (
            <details key={item.question} className="group p-5">
              <summary className="cursor-pointer list-none font-medium">
                <span className="flex items-center justify-between gap-4">
                  {item.question}
                  <span className="text-primary transition-transform group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-14 flex flex-col items-center gap-4 rounded-3xl border bg-secondary/40 p-10 text-center">
        <ShieldCheck className="size-10 text-primary" />
        <h2 className="text-2xl font-semibold">Ready to see a specialist?</h2>
        <p className="max-w-md text-sm text-muted-foreground">
          Search by department or city and book a slot that is actually free.
        </p>
        <Button className="h-11 px-6" render={<Link href="/doctors" />} nativeButton={false}>
          Find a specialist
        </Button>
      </div>
    </div>
  )
}
