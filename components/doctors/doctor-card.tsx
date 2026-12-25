import Link from "next/link"
import { BadgeCheck, Briefcase, MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import { RatingStars } from "@/components/doctors/rating-stars"
import { UserAvatar } from "@/components/shared/user-avatar"
import { formatMoney } from "@/lib/formatters"
import type { Doctor } from "@/lib/types/doctor"

export function DoctorCard({ doctor, action }: { doctor: Doctor; action?: React.ReactNode }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border bg-card p-5 shadow-xs transition-shadow hover:shadow-md">
      <div className="flex items-start gap-3">
        <UserAvatar src={doctor.image} name={doctor.name} className="size-14 text-base" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate font-sans text-base font-semibold">{doctor.name}</h3>
            {doctor.isVerified ? (
              <BadgeCheck className="size-4 shrink-0 text-primary" aria-label="Verified doctor" />
            ) : null}
          </div>
          <p className="truncate text-sm text-primary">{doctor.specialization}</p>
          <RatingStars rating={doctor.avgRating} count={doctor.ratingCount} className="mt-1" />
        </div>
      </div>

      <span className="mt-4 w-fit rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
        {doctor.department}
      </span>

      <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
        <li className="flex items-center gap-2">
          <Briefcase className="size-3.5 shrink-0" />
          <span className="truncate">
            {doctor.experienceYears} years · {doctor.degrees}
          </span>
        </li>
        <li className="flex items-center gap-2">
          <MapPin className="size-3.5 shrink-0" />
          <span className="truncate">
            {doctor.clinicName}, {doctor.city}
          </span>
        </li>
      </ul>

      <div className="mt-auto flex items-center justify-between gap-3 border-t pt-4">
        <p className="text-sm">
          <span className="font-heading text-lg font-semibold">
            {formatMoney(doctor.consultationFee)}
          </span>
          <span className="text-muted-foreground"> / visit</span>
        </p>
        {action ?? (
          <Button
            size="sm"
            className="h-9"
            render={<Link href={`/doctors/${doctor._id}`} />}
            nativeButton={false}
          >
            View Profile
          </Button>
        )}
      </div>
    </article>
  )
}
