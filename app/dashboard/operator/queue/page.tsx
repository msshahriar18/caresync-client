import type { Metadata } from "next"
import { Users } from "lucide-react"

import { PageHeader } from "@/components/dashboard/page-header"
import { StatusTabs } from "@/components/dashboard/status-tabs"
import { EmptyState } from "@/components/shared/empty-state"
import { getPatientQueue } from "@/lib/api/appointments"
import { QueueCard } from "./_components/queue-card"

export const metadata: Metadata = { title: "Patient Queue" }

const TABS = [
  { value: "", label: "All" },
  { value: "confirmed", label: "Confirmed" },
  { value: "in-progress", label: "In progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
]

type SearchParams = Promise<{ status?: string; date?: string }>

export default async function PatientQueuePage({ searchParams }: { searchParams: SearchParams }) {
  const { status, date } = await searchParams

  const query = new URLSearchParams()
  if (status) query.set("status", status)
  if (date) query.set("date", date)

  const appointments = await getPatientQueue(query.toString())

  return (
    <div>
      <PageHeader
        title="Patient queue"
        description="Everyone who paid for a slot with you, with their symptom notes and prescriptions."
      />

      <StatusTabs basePath="/dashboard/operator/queue" current={status} options={TABS} />

      {appointments.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No patients in this view"
          description="Confirmed bookings appear here as soon as a patient pays for one of your slots."
        />
      ) : (
        <div className="grid gap-4">
          {appointments.map((appointment) => (
            <QueueCard key={appointment._id} appointment={appointment} />
          ))}
        </div>
      )}
    </div>
  )
}
