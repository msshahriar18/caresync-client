import type { Metadata } from "next"
import Link from "next/link"
import { Building2, HeartPulse, ShieldCheck, Target, Users } from "lucide-react"

import { Button } from "@/components/ui/button"
import { UserAvatar } from "@/components/shared/user-avatar"
import { SectionHeading } from "@/components/home/section-heading"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Why CareSync exists, how we verify doctors and the clinical standards behind every consultation booked on the platform.",
}

const ADVISORS = [
  {
    name: "Prof. Dr. Anisur Rahman",
    role: "Chief Medical Advisor",
    detail: "MBBS, FCPS (Medicine) · 28 years in internal medicine",
  },
  {
    name: "Dr. Shahana Parvin",
    role: "Head of Clinical Quality",
    detail: "MBBS, MPH · Hospital quality and patient safety",
  },
  {
    name: "Dr. Imran Hossain",
    role: "Telemedicine Lead",
    detail: "MBBS, MD (Cardiology) · Remote follow up programmes",
  },
  {
    name: "Farhana Haque",
    role: "Patient Experience Lead",
    detail: "Health service management · Complaints and feedback",
  },
]

const STANDARDS = [
  {
    icon: ShieldCheck,
    title: "Registration checked first",
    text: "A doctor cannot appear in search until an admin has seen the BMDC number and licence documents and approved the profile.",
  },
  {
    icon: HeartPulse,
    title: "No diagnosis without a doctor",
    text: "The AI assistant only points to a department. Diagnosis, tests and medicine always come from the registered doctor you consult.",
  },
  {
    icon: Users,
    title: "Patient records stay with the patient",
    text: "Symptom notes, prescriptions and receipts live in the patient dashboard and are shared only with the doctor being consulted.",
  },
  {
    icon: Building2,
    title: "Clear money trail",
    text: "Every consultation fee is verified with the payment gateway on our server and recorded as a transaction an admin can audit.",
  },
]

export default function AboutPage() {
  return (
    <div className="container-page py-12 sm:py-16">
      <SectionHeading
        eyebrow="About CareSync"
        title="Healthcare booking that respects your time"
        description="CareSync started with a simple frustration: finding a trusted specialist in Bangladesh usually means phone calls, serial numbers and long waits with no idea when you will actually be seen."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border bg-card p-8">
          <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Target className="size-6" />
          </span>
          <h2 className="mt-4 text-xl font-semibold">Our vision</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            A country where any patient, in any district, can see the right specialist within a day,
            without knowing someone at the hospital. Verified doctors, honest fees and a slot that
            belongs to you alone.
          </p>
        </div>

        <div className="rounded-2xl border bg-card p-8">
          <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <HeartPulse className="size-6" />
          </span>
          <h2 className="mt-4 text-xl font-semibold">Our mission</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            To put the full visit online, from finding a department to paying the fee and keeping
            the prescription, while leaving every clinical decision where it belongs, with a
            registered doctor.
          </p>
        </div>
      </div>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Healthcare advisory team"
          title="The people who set our clinical rules"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ADVISORS.map((advisor) => (
            <div key={advisor.name} className="rounded-2xl border bg-card p-6 text-center">
              <UserAvatar name={advisor.name} className="mx-auto size-16 text-lg" />
              <h3 className="mt-4 font-sans text-sm font-semibold">{advisor.name}</h3>
              <p className="text-xs font-medium text-primary">{advisor.role}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{advisor.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHeading eyebrow="Core clinical standards" title="What we promise every patient" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {STANDARDS.map((standard) => (
            <div key={standard.title} className="flex gap-4 rounded-2xl border bg-card p-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <standard.icon className="size-5" />
              </span>
              <div>
                <h3 className="font-sans text-sm font-semibold">{standard.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {standard.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-14 flex flex-col items-center gap-4 rounded-3xl bg-[#0b2b36] p-10 text-center text-white">
        <h2 className="text-2xl font-semibold">Are you a specialist?</h2>
        <p className="max-w-lg text-sm text-white/70">
          Publish your chamber hours once and let patients book the slots you actually have free.
          Verification usually takes less than a working day.
        </p>
        <Button className="h-11 px-6" render={<Link href="/sign-up" />} nativeButton={false}>
          Join as a doctor
        </Button>
      </div>
    </div>
  )
}
