import type { Metadata } from "next"
import Link from "next/link"
import { Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { DoctorCard } from "@/components/doctors/doctor-card"
import { PageHeader } from "@/components/dashboard/page-header"
import { EmptyState } from "@/components/shared/empty-state"
import { getWishlist } from "@/lib/api/users"
import { SavedDoctorActions } from "./_components/saved-doctor-actions"

export const metadata: Metadata = { title: "Saved Specialists" }

export default async function WishlistPage() {
  const doctors = await getWishlist()

  return (
    <div>
      <PageHeader
        title="Saved specialists"
        description="Doctors you bookmarked, ready to book again when you need them."
      />

      {doctors.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No saved specialists yet"
          description="Tap the heart on a doctor profile to keep them here for quick booking."
          action={
            <Button className="h-11 px-5" render={<Link href="/doctors" />} nativeButton={false}>
              Browse specialists
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <DoctorCard
              key={doctor._id}
              doctor={doctor}
              action={<SavedDoctorActions doctorId={doctor._id} />}
            />
          ))}
        </div>
      )}
    </div>
  )
}
