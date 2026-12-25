import Link from "next/link"
import { ArrowRight, Stethoscope } from "lucide-react"

import { Button } from "@/components/ui/button"
import { DoctorCard } from "@/components/doctors/doctor-card"
import { EmptyState } from "@/components/shared/empty-state"
import { Reveal, Stagger, StaggerItem } from "@/components/home/reveal"
import { SectionHeading } from "@/components/home/section-heading"
import type { Doctor } from "@/lib/types/doctor"

export function FeaturedDoctors({ doctors }: { doctors: Doctor[] }) {
  return (
    <section className="container-page py-16 sm:py-20">
      <Reveal>
        <SectionHeading
          eyebrow="Featured specialists"
          title="Top rated doctors on CareSync"
          description="Every doctor here has been checked by our admin team against their BMDC registration and clinic details."
        />
      </Reveal>

      {doctors.length === 0 ? (
        <EmptyState
          className="mt-10"
          icon={Stethoscope}
          title="No specialists listed yet"
          description="Approved doctor profiles will show up here as soon as the admin verifies them."
        />
      ) : (
        <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <StaggerItem key={doctor._id} className="h-full">
              <DoctorCard doctor={doctor} />
            </StaggerItem>
          ))}
        </Stagger>
      )}

      <div className="mt-10 flex justify-center">
        <Button
          variant="outline"
          className="h-11 px-6"
          render={<Link href="/doctors" />}
          nativeButton={false}
        >
          See all specialists <ArrowRight className="size-4" />
        </Button>
      </div>
    </section>
  )
}
