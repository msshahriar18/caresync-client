import type { Metadata } from "next"
import Link from "next/link"
import { CalendarX2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatusTabs } from "@/components/dashboard/status-tabs"
import { EmptyState } from "@/components/shared/empty-state"
import { getMyAppointments } from "@/lib/api/appointments"
import { AppointmentCard } from "./_components/appointment-card"

export const metadata: Metadata = { title: "My Appointments" }

const TABS = [
  { value: "", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "in-progress", label: "In progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
]

type SearchParams = Promise<{ status?: string }>

export default async function MyAppointmentsPage({ searchParams }: { searchParams: SearchParams }) {
  const { status } = await searchParams
  const appointments = await getMyAppointments(status)

  return (
    <div>
      <PageHeader
        title="My appointments"
        description="Track every consultation, pay for pending bookings and download prescriptions."
      />

      <StatusTabs basePath="/dashboard/patient/appointments" current={status} options={TABS} />

      {appointments.length === 0 ? (
        <EmptyState
          icon={CalendarX2}
          title="Nothing here yet"
          description="Appointments you book will show up here with their payment and consultation status."
          action={
            <Button className="h-11 px-5" render={<Link href="/doctors" />} nativeButton={false}>
              Find a specialist
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4">
          {appointments.map((appointment) => (
            <AppointmentCard key={appointment._id} appointment={appointment} />
          ))}
        </div>
      )}
    </div>
  )
}
