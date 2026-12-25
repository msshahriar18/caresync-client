import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { Reveal, Stagger, StaggerItem } from "@/components/home/reveal"
import { SectionHeading } from "@/components/home/section-heading"
import { departmentHref, departmentIcon } from "@/lib/constants"
import type { Department } from "@/lib/types/doctor"

export function DepartmentsSection({ departments }: { departments: Department[] }) {
  if (departments.length === 0) return null

  return (
    <section className="bg-secondary/40 py-16 sm:py-20">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Browse by department"
            title="Start with the right specialty"
            description="Not sure which doctor you need? Pick a department and compare fees, experience and open slots."
          />
        </Reveal>

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.slice(0, 6).map((department) => {
            const Icon = departmentIcon(department.icon)
            return (
              <StaggerItem key={department._id} className="h-full">
                <Link
                  href={departmentHref(department.name)}
                  className="group flex h-full flex-col rounded-2xl border bg-card p-6 transition-colors hover:border-primary/50"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-4 flex items-center gap-1.5 font-sans text-base font-semibold">
                    {department.name}
                    <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
                    {department.description}
                  </p>
                  <p className="mt-auto pt-4 text-xs font-medium text-primary">
                    {department.doctorCount}{" "}
                    {department.doctorCount === 1 ? "doctor" : "doctors"} available
                  </p>
                </Link>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
