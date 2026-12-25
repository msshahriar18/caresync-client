import type { Metadata } from "next"
import { CalendarCheck, CircleCheckBig, Star, Users, Wallet, XCircle } from "lucide-react"

import { PageHeader } from "@/components/dashboard/page-header"
import { StatCard } from "@/components/dashboard/stat-card"
import { getOperatorAnalytics } from "@/lib/api/analytics"
import { formatMoney } from "@/lib/formatters"
import { MonthlyCharts } from "./_components/monthly-charts"

export const metadata: Metadata = { title: "Analytics & Earnings" }

export default async function OperatorAnalyticsPage() {
  const stats = await getOperatorAnalytics()

  return (
    <div>
      <PageHeader
        title="Analytics and earnings"
        description="Built from your appointments with a MongoDB aggregation, so the numbers always match the database."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Total revenue"
          value={formatMoney(stats.totals.totalRevenue)}
          icon={Wallet}
          tone="mint"
          hint="Paid consultations only"
        />
        <StatCard
          label="Total appointments"
          value={stats.totals.totalAppointments}
          icon={CalendarCheck}
        />
        <StatCard
          label="Average rating"
          value={stats.avgRating ? stats.avgRating.toFixed(1) : "New"}
          icon={Star}
          tone="amber"
          hint={`${stats.ratingCount} patient ${stats.ratingCount === 1 ? "review" : "reviews"}`}
        />
        <StatCard
          label="Completed"
          value={stats.totals.completed}
          icon={CircleCheckBig}
          tone="green"
        />
        <StatCard label="Unique patients" value={stats.totals.patients} icon={Users} tone="slate" />
        <StatCard label="Cancelled" value={stats.totals.cancelled} icon={XCircle} tone="red" />
      </div>

      <div className="mt-8">
        <MonthlyCharts monthly={stats.monthly} />
      </div>
    </div>
  )
}
