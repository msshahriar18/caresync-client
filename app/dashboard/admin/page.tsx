import type { Metadata } from "next"
import Link from "next/link"
import {
  BadgeCheck,
  CalendarCheck,
  CalendarDays,
  CircleCheckBig,
  Stethoscope,
  Users,
  Wallet,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/dashboard/page-header"
import { StatCard } from "@/components/dashboard/stat-card"
import { getAdminAnalytics } from "@/lib/api/analytics"
import { formatMoney } from "@/lib/formatters"

export const metadata: Metadata = { title: "Admin Dashboard" }

export default async function AdminOverviewPage() {
  const stats = await getAdminAnalytics()
  const topDepartment = stats.topDepartments[0]

  return (
    <div>
      <PageHeader
        title="Platform overview"
        description="Revenue, users and appointments across CareSync."
        action={
          stats.pendingDoctors > 0 ? (
            <Button
              className="h-11 px-5"
              render={<Link href="/dashboard/admin/doctors?status=pending" />}
              nativeButton={false}
            >
              Review {stats.pendingDoctors} pending{" "}
              {stats.pendingDoctors === 1 ? "doctor" : "doctors"}
            </Button>
          ) : null
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Total revenue"
          value={formatMoney(stats.totalRevenue)}
          icon={Wallet}
          tone="mint"
          hint={`${stats.payments} successful payments`}
        />
        <StatCard
          label="Total users"
          value={stats.totalUsers}
          icon={Users}
          hint={`${stats.patients} patients · ${stats.operators} doctors`}
        />
        <StatCard
          label="Pending verification"
          value={stats.pendingDoctors}
          icon={BadgeCheck}
          tone="amber"
        />
        <StatCard
          label="Active appointments"
          value={stats.activeAppointments}
          icon={CalendarCheck}
          tone="info"
        />
        <StatCard
          label="Completed consultations"
          value={stats.completedAppointments}
          icon={CircleCheckBig}
          tone="green"
        />
        <StatCard
          label="All appointments"
          value={stats.totalAppointments}
          icon={CalendarDays}
          tone="slate"
        />
      </div>

      <section className="mt-8 rounded-2xl border bg-card p-6">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Stethoscope className="size-5" />
          </span>
          <div>
            <h2 className="font-sans text-base font-semibold">Top specialties</h2>
            <p className="text-sm text-muted-foreground">
              {topDepartment
                ? `${topDepartment.department} is leading with ${topDepartment.appointments} appointments.`
                : "No appointments have been booked yet."}
            </p>
          </div>
        </div>

        {stats.topDepartments.length > 0 ? (
          <ul className="mt-5 space-y-3">
            {stats.topDepartments.map((department) => {
              const share = topDepartment
                ? Math.round((department.appointments / topDepartment.appointments) * 100)
                : 0
              return (
                <li key={department.department}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{department.department}</span>
                    <span className="text-muted-foreground">
                      {department.appointments} · {formatMoney(department.revenue)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${share}%` }} />
                  </div>
                </li>
              )
            })}
          </ul>
        ) : null}
      </section>
    </div>
  )
}
