import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BadgeCheck, Briefcase, Building2, GraduationCap, MapPin, Stethoscope } from "lucide-react"

import { Button } from "@/components/ui/button"
import { RatingStars } from "@/components/doctors/rating-stars"
import { SaveDoctorButton } from "@/components/doctors/save-doctor-button"
import { UserAvatar } from "@/components/shared/user-avatar"
import { getDoctorById, getDoctorReviews, getDoctorSlots } from "@/lib/api/doctors"
import { getCurrentUser } from "@/lib/core/server"
import { formatDate, formatMoney } from "@/lib/formatters"
import { SlotBooking } from "./_components/slot-booking"

// the page reads the session, so it is never a static page
export const dynamic = "force-dynamic"


type Params = Promise<{ id: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params
  const { doctor } = await getDoctorById(id)
  if (!doctor) return { title: "Doctor not found" }
  return {
    title: `${doctor.name} — ${doctor.specialization}`,
    description: doctor.about?.slice(0, 150),
  }
}

export default async function DoctorDetailsPage({ params }: { params: Params }) {
  const { id } = await params
  const { doctor } = await getDoctorById(id)
  if (!doctor) notFound()

  const [slots, reviews, user] = await Promise.all([
    getDoctorSlots(id),
    getDoctorReviews(id),
    getCurrentUser(),
  ])

  const isPatient = user?.role === "patient"
  const blockedReason =
    user?.role === "operator"
      ? "Doctor accounts cannot book appointments. Sign in with a patient account to book."
      : "Only patient accounts can book appointments."

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <section className="rounded-2xl border bg-card p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <UserAvatar src={doctor.image} name={doctor.name} className="size-24 text-2xl" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-semibold sm:text-3xl">{doctor.name}</h1>
                  {doctor.isVerified ? (
                    <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                      <BadgeCheck className="size-3.5" /> Verified
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-primary">{doctor.specialization}</p>
                <RatingStars rating={doctor.avgRating} count={doctor.ratingCount} className="mt-2" />

                <div className="mt-4 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                  <p className="flex items-center gap-2">
                    <Stethoscope className="size-4 shrink-0" /> {doctor.department}
                  </p>
                  <p className="flex items-center gap-2">
                    <Briefcase className="size-4 shrink-0" /> {doctor.experienceYears} years of
                    experience
                  </p>
                  <p className="flex items-center gap-2">
                    <GraduationCap className="size-4 shrink-0" /> {doctor.degrees}
                  </p>
                  <p className="flex items-center gap-2">
                    <Building2 className="size-4 shrink-0" /> {doctor.clinicName}
                  </p>
                </div>
              </div>
            </div>

            {doctor.about ? (
              <div className="mt-6 border-t pt-5">
                <h2 className="font-sans text-base font-semibold">About</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{doctor.about}</p>
              </div>
            ) : null}

            <div className="mt-6 border-t pt-5">
              <h2 className="font-sans text-base font-semibold">Chamber</h2>
              <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                {doctor.address ? `${doctor.address}` : `${doctor.clinicName}, ${doctor.city}`}
              </p>
            </div>
          </section>

          <section className="mt-6 rounded-2xl border bg-card p-6">
            <h2 className="font-sans text-base font-semibold">
              Patient reviews {reviews.length ? `(${reviews.length})` : ""}
            </h2>

            {reviews.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                No reviews yet. Patients can leave one after a completed consultation.
              </p>
            ) : (
              <ul className="mt-4 space-y-4">
                {reviews.map((review) => (
                  <li key={review._id} className="border-t pt-4 first:border-t-0 first:pt-0">
                    <div className="flex items-center gap-3">
                      <UserAvatar
                        src={review.patient?.image}
                        name={review.patient?.name}
                        className="size-9"
                      />
                      <div>
                        <p className="text-sm font-semibold">{review.patient?.name || "Patient"}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(review.createdAt)}
                        </p>
                      </div>
                      <RatingStars rating={review.rating} className="ml-auto" />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {review.comment}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">Consultation fee</p>
            <p className="font-heading text-3xl font-semibold">
              {formatMoney(doctor.consultationFee)}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Paid online, refundable only if the doctor cancels.
            </p>
            {isPatient ? <SaveDoctorButton doctorId={doctor._id} /> : null}
            {!user ? (
              <Button
                className="mt-4 h-11 w-full"
                render={<Link href={`/sign-in?redirect=/doctors/${doctor._id}`} />}
                nativeButton={false}
              >
                Sign in to book
              </Button>
            ) : null}
          </div>

          <SlotBooking
            doctorName={doctor.name}
            slots={slots}
            canBook={isPatient}
            blockedReason={blockedReason}
          />
        </aside>
      </div>
    </div>
  )
}
