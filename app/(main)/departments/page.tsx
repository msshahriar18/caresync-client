import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Building2, MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/home/section-heading"
import { getDepartments } from "@/lib/api/doctors"
import { departmentHref, departmentIcon } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Clinics & Departments",
  description:
    "Browse the medical departments on CareSync and the partner clinics and diagnostic centres behind them.",
}

const PARTNER_CLINICS = [
  { name: "Labaid Cardiac Hospital", city: "Dhanmondi, Dhaka", focus: "Cardiology and cardiac surgery" },
  { name: "Square Hospital", city: "Panthapath, Dhaka", focus: "Multi-specialty and diagnostics" },
  { name: "Ibn Sina Medical College Hospital", city: "Kallyanpur, Dhaka", focus: "General and child care" },
  { name: "Popular Diagnostic Centre", city: "Shantinagar, Dhaka", focus: "Neurology and imaging" },
  { name: "Chattogram Metropolitan Hospital", city: "Panchlaish, Chattogram", focus: "Orthopedics and trauma" },
  { name: "Rajshahi Health Point", city: "Laxmipur, Rajshahi", focus: "Internal medicine and diabetes" },
]

export default async function DepartmentsPage() {
  const departments = await getDepartments()

  return (
    <div className="container-page py-12 sm:py-16">
      <SectionHeading
        eyebrow="Clinics and departments"
        title="Care grouped the way hospitals work"
        description="Pick the department that matches your problem. Each one lists the verified specialists currently taking appointments on CareSync."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {departments.map((department) => {
          const Icon = departmentIcon(department.icon)
          return (
            <article key={department._id} className="flex h-full flex-col rounded-2xl border bg-card p-6">
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-6" />
              </span>
              <h2 className="mt-4 font-sans text-base font-semibold">{department.name}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {department.description}
              </p>
              <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                <span className="text-xs font-medium text-primary">
                  {department.doctorCount} {department.doctorCount === 1 ? "doctor" : "doctors"}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-9"
                  render={<Link href={departmentHref(department.name)} />}
                  nativeButton={false}
                >
                  View doctors <ArrowRight className="size-3.5" />
                </Button>
              </div>
            </article>
          )
        })}
      </div>

      <section className="mt-16">
        <SectionHeading
          eyebrow="Partner network"
          title="Clinics and diagnostic centres we work with"
          description="Consultations booked on CareSync take place at these chambers, or online over video."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PARTNER_CLINICS.map((clinic) => (
            <div key={clinic.name} className="rounded-2xl border bg-card p-5">
              <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                <Building2 className="size-5" />
              </span>
              <h3 className="mt-3 font-sans text-sm font-semibold">{clinic.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="size-3.5" /> {clinic.city}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{clinic.focus}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
