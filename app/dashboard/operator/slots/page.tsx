import type { Metadata } from "next"
import Link from "next/link"
import { CalendarClock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/dashboard/page-header"
import { EmptyState } from "@/components/shared/empty-state"
import { getMyDoctorProfile } from "@/lib/api/doctors"
import { getMySlots } from "@/lib/api/slots"
import { SlotManager } from "./_components/slot-manager"

export const metadata: Metadata = { title: "Schedule & Slots" }

export default async function SlotsPage() {
  const profile = await getMyDoctorProfile()

  if (!profile || profile.verificationStatus !== "approved") {
    return (
      <div>
        <PageHeader title="Schedule and slots" />
        <EmptyState
          icon={CalendarClock}
          title="Slots open after verification"
          description="Once an admin approves your doctor profile you can publish consultation times here."
          action={
            <Button
              className="h-11 px-5"
              render={<Link href="/dashboard/operator/profile" />}
              nativeButton={false}
            >
              Go to my profile
            </Button>
          }
        />
      </div>
    )
  }

  const slots = await getMySlots()

  return (
    <div>
      <PageHeader
        title="Schedule and slots"
        description="Publish the times you are free. Booked slots cannot be edited or removed."
      />
      <SlotManager slots={slots} defaultFee={profile.consultationFee} />
    </div>
  )
}
