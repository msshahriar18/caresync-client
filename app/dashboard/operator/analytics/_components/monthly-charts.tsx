"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { formatMoney, formatMonth } from "@/lib/formatters"
import type { OperatorAnalytics } from "@/lib/types/analytics"

type Row = { month: string; label: string; appointments: number; revenue: number }

function ChartTooltip({
  active,
  payload,
  label,
  format,
}: {
  active?: boolean
  payload?: { value: number }[]
  label?: string
  format: (value: number) => string
}) {
  if (!active || !payload?.length) return null

  return (
    <div className="rounded-lg border bg-popover px-3 py-2 text-xs shadow-md">
      <p className="font-medium text-popover-foreground">{label}</p>
      <p className="mt-0.5 text-muted-foreground">{format(payload[0].value)}</p>
    </div>
  )
}

export function MonthlyCharts({ monthly }: { monthly: OperatorAnalytics["monthly"] }) {
  if (monthly.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed bg-card p-8 text-center text-sm text-muted-foreground">
        Monthly numbers appear here once patients start booking your slots.
      </p>
    )
  }

  const rows: Row[] = monthly.map((item) => ({ ...item, label: formatMonth(item.month) }))

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border bg-card p-5">
          <h3 className="font-sans text-sm font-semibold">Appointments per month</h3>
          <div className="mt-4 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rows} margin={{ top: 8, right: 8, bottom: 0, left: -20 }}>
                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                />
                <Tooltip
                  cursor={{ fill: "var(--muted)" }}
                  content={<ChartTooltip format={(value) => `${value} appointments`} />}
                />
                <Bar dataKey="appointments" fill="var(--chart-1)" radius={[4, 4, 0, 0]} maxBarSize={38} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-2xl border bg-card p-5">
          <h3 className="font-sans text-sm font-semibold">Revenue per month</h3>
          <div className="mt-4 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={rows} margin={{ top: 8, right: 8, bottom: 0, left: -10 }}>
                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                />
                <Tooltip
                  cursor={{ fill: "var(--muted)" }}
                  content={<ChartTooltip format={(value) => formatMoney(value)} />}
                />
                <Bar dataKey="revenue" fill="var(--chart-1)" radius={[4, 4, 0, 0]} maxBarSize={38} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className="overflow-x-auto rounded-2xl border bg-card">
        <table className="w-full text-sm">
          <caption className="sr-only">Monthly appointments and revenue</caption>
          <thead>
            <tr className="border-b text-left text-muted-foreground">
              <th scope="col" className="px-5 py-3 font-medium">
                Month
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Appointments
              </th>
              <th scope="col" className="px-5 py-3 font-medium">
                Revenue
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.month} className="border-b last:border-0">
                <th scope="row" className="px-5 py-3 text-left font-medium">
                  {row.label}
                </th>
                <td className="px-5 py-3">{row.appointments}</td>
                <td className="px-5 py-3">{formatMoney(row.revenue)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}
