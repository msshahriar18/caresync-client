import type { Metadata } from "next"
import Link from "next/link"
import { CalendarCheck, CalendarDays, CircleCheckBig, Stethoscope, Wallet } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatCard } from "@/components/dashboard/stat-card"
import { StatusBadge } from "@/components/shared/status-badge"
import { EmptyState } from "@/components/shared/empty-state"
import { UserAvatar } from "@/components/shared/user-avatar"
import { getPatientAnalytics } from "@/lib/api/analytics"
import { getMyAppointments } from "@/lib/api/appointments"
import { getCurrentUser } from "@/lib/core/server"
import { formatMoney, formatTimeRange, relativeDay } from "@/lib/formatters"

export const metadata: Metadata = { title: "Patient Dashboard" }

export default async function PatientOverviewPage() {
  const [stats, appointments, user] = await Promise.all([
    getPatientAnalytics(),
    getMyAppointments(),
    getCurrentUser(),
  ])

  const today = new Date().toISOString().slice(0, 10)
  const upcoming = appointments
    .filter((item) => ["confirmed", "in-progress"].includes(item.status) && item.date >= today)
    .sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime))
    .slice(0, 3)

  return (
    <div>
      <PageHeader
        title={`Hello, ${user?.name.split(" ")[0] ?? "there"}`}
        description="Your consultations, payments and saved specialists in one place."
        action={
          <Button className="h-11 px-5" render={<Link href="/doctors" />} nativeButton={false}>
            Book a new visit
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total appointments" value={stats.total} icon={CalendarDays} />
        <StatCard label="Upcoming" value={stats.upcoming} icon={CalendarCheck} tone="info" />
        <StatCard label="Completed" value={stats.completed} icon={CircleCheckBig} tone="green" />
        <StatCard
          label="Total spent"
          value={formatMoney(stats.totalSpent)}
          icon={Wallet}
          tone="mint"
        />
      </div>

      <section className="mt-8">
        <h2 className="mb-4 font-sans text-base font-semibold">Next consultations</h2>

        {upcoming.length === 0 ? (
          <EmptyState
            icon={Stethoscope}
            title="No upcoming consultations"
            description="Find a specialist, pick a slot that suits you and pay online to confirm it."
            action={
              <Button className="h-11 px-5" render={<Link href="/doctors" />} nativeButton={false}>
                Find a specialist
              </Button>
            }
          />
        ) : (
          <ul className="grid gap-4 lg:grid-cols-2">
            {upcoming.map((appointment) => (
              <li
                key={appointment._id}
                className="flex items-start gap-4 rounded-2xl border bg-card p-5"
              >
                <UserAvatar
                  src={appointment.doctor?.image}
                  name={appointment.doctor?.name}
                  className="size-12"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{appointment.doctor?.name}</p>
                    <StatusBadge status={appointment.status} />
                  </div>
                  <p className="text-sm text-primary">{appointment.doctor?.department}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {relativeDay(appointment.date)} ·{" "}
                    {formatTimeRange(appointment.startTime, appointment.endTime)} ·{" "}
                    {appointment.mode === "online" ? "Online" : "In-person"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
