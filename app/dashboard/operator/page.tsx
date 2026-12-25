import type { Metadata } from "next"
import Link from "next/link"
import {
  CalendarCheck,
  CalendarClock,
  CircleCheckBig,
  Star,
  Users,
  Wallet,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatCard } from "@/components/dashboard/stat-card"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { UserAvatar } from "@/components/shared/user-avatar"
import { getOperatorAnalytics } from "@/lib/api/analytics"
import { getPatientQueue } from "@/lib/api/appointments"
import { getMyDoctorProfile } from "@/lib/api/doctors"
import { formatMoney, formatTimeRange, relativeDay } from "@/lib/formatters"

export const metadata: Metadata = { title: "Doctor Dashboard" }

export default async function OperatorOverviewPage() {
  const profile = await getMyDoctorProfile()

  if (!profile || profile.verificationStatus !== "approved") {
    return (
      <div>
        <PageHeader title="Overview" description="Your dashboard opens once you are verified." />
        <EmptyState
          icon={CalendarClock}
          title={profile ? "Waiting for admin approval" : "Your doctor profile is not set up yet"}
          description={
            profile
              ? "As soon as the admin approves your licence documents you can publish slots and see patients here."
              : "Add your degrees, chamber and licence documents so the admin can verify you."
          }
          action={
            <Button
              className="h-11 px-5"
              render={<Link href="/dashboard/operator/profile" />}
              nativeButton={false}
            >
              {profile ? "Review my profile" : "Complete my profile"}
            </Button>
          }
        />
      </div>
    )
  }

  const [stats, queue] = await Promise.all([getOperatorAnalytics(), getPatientQueue("")])

  const today = new Date().toISOString().slice(0, 10)
  const todayQueue = queue
    .filter((item) => item.date === today && item.status !== "cancelled")
    .sort((a, b) => a.startTime.localeCompare(b.startTime))

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${profile.name}`}
        description="Your schedule, patients and earnings at a glance."
        action={
          <Button
            className="h-11 px-5"
            render={<Link href="/dashboard/operator/slots" />}
            nativeButton={false}
          >
            Manage slots
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total appointments"
          value={stats.totals.totalAppointments}
          icon={CalendarCheck}
        />
        <StatCard label="Upcoming" value={stats.totals.upcoming} icon={CalendarClock} tone="info" />
        <StatCard
          label="Completed"
          value={stats.totals.completed}
          icon={CircleCheckBig}
          tone="green"
        />
        <StatCard
          label="Revenue"
          value={formatMoney(stats.totals.totalRevenue)}
          icon={Wallet}
          tone="mint"
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <StatCard label="Patients seen" value={stats.totals.patients} icon={Users} tone="slate" />
        <StatCard
          label="Average rating"
          value={stats.avgRating ? stats.avgRating.toFixed(1) : "New"}
          icon={Star}
          tone="amber"
          hint={`${stats.ratingCount} patient ${stats.ratingCount === 1 ? "review" : "reviews"}`}
        />
      </div>

      <section className="mt-8">
        <h2 className="mb-4 font-sans text-base font-semibold">Today&apos;s queue</h2>

        {todayQueue.length === 0 ? (
          <EmptyState
            icon={CalendarCheck}
            title="No patients booked for today"
            description="Publish more slots or check the queue for upcoming days."
          />
        ) : (
          <ul className="grid gap-3">
            {todayQueue.map((appointment) => (
              <li
                key={appointment._id}
                className="flex flex-wrap items-center gap-4 rounded-2xl border bg-card p-4"
              >
                <UserAvatar
                  src={appointment.patient?.image}
                  name={appointment.patient?.name}
                  className="size-11"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{appointment.patient?.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {relativeDay(appointment.date)} ·{" "}
                    {formatTimeRange(appointment.startTime, appointment.endTime)} ·{" "}
                    {appointment.mode === "online" ? "Online" : "In-person"}
                  </p>
                </div>
                <StatusBadge status={appointment.status} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
