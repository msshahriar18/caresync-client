import type { Metadata } from "next"
import { CalendarDays } from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatusTabs } from "@/components/dashboard/status-tabs"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { getAdminAppointments } from "@/lib/api/admin"
import { formatDate, formatMoney, formatTimeRange } from "@/lib/formatters"

export const metadata: Metadata = { title: "All Appointments" }

const TABS = [
  { value: "", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "in-progress", label: "In progress" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
]

type SearchParams = Promise<{ status?: string }>

export default async function AdminAppointmentsPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const { status } = await searchParams
  const query = new URLSearchParams()
  if (status) query.set("status", status)

  const appointments = await getAdminAppointments(query.toString())

  return (
    <div>
      <PageHeader
        title="All appointments"
        description="Every booking on the platform, newest first."
      />

      <StatusTabs basePath="/dashboard/admin/appointments" current={status} options={TABS} />

      {appointments.length === 0 ? (
        <EmptyState icon={CalendarDays} title="No appointments in this view" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>When</TableHead>
                <TableHead>Fee</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {appointments.map((appointment) => (
                <TableRow key={appointment._id}>
                  <TableCell>
                    <p className="font-medium">{appointment.patient?.name}</p>
                    <p className="text-xs text-muted-foreground">{appointment.patient?.email}</p>
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">{appointment.doctor?.name}</p>
                    <p className="text-xs text-muted-foreground">{appointment.doctor?.department}</p>
                  </TableCell>
                  <TableCell className="text-sm">
                    <p>{formatDate(appointment.date)}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatTimeRange(appointment.startTime, appointment.endTime)}
                    </p>
                  </TableCell>
                  <TableCell className="font-medium">{formatMoney(appointment.fee)}</TableCell>
                  <TableCell>
                    <StatusBadge status={appointment.paymentStatus} />
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={appointment.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
