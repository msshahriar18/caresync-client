import type { Metadata } from "next"
import { Receipt } from "lucide-react"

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
import { getAdminTransactions } from "@/lib/api/admin"
import { formatDateTime, formatMoney } from "@/lib/formatters"

export const metadata: Metadata = { title: "Transactions" }

const TABS = [
  { value: "", label: "All" },
  { value: "paid", label: "Paid" },
  { value: "failed", label: "Failed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "pending", label: "Pending" },
]

type SearchParams = Promise<{ status?: string }>

export default async function AdminTransactionsPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const { status } = await searchParams
  const query = new URLSearchParams()
  if (status) query.set("status", status)

  const transactions = await getAdminTransactions(query.toString())
  const collected = transactions
    .filter((item) => item.status === "paid")
    .reduce((sum, item) => sum + item.amount, 0)

  return (
    <div>
      <PageHeader
        title="Transactions"
        description="Read only audit of every payment processed through SSLCommerz."
      />

      <div className="mb-5 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">Collected in this view</p>
          <p className="mt-1 font-heading text-2xl font-semibold">{formatMoney(collected)}</p>
        </div>
        <div className="rounded-2xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">Records</p>
          <p className="mt-1 font-heading text-2xl font-semibold">{transactions.length}</p>
        </div>
        <div className="rounded-2xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">Gateway</p>
          <p className="mt-1 font-heading text-2xl font-semibold">SSLCommerz</p>
        </div>
      </div>

      <StatusTabs basePath="/dashboard/admin/transactions" current={status} options={TABS} />

      {transactions.length === 0 ? (
        <EmptyState icon={Receipt} title="No transactions in this view" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Transaction</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>When</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((transaction) => (
                <TableRow key={transaction._id}>
                  <TableCell className="font-mono text-xs break-all">
                    {transaction.tranId}
                  </TableCell>
                  <TableCell>{transaction.patient?.name || "-"}</TableCell>
                  <TableCell>{transaction.doctor?.name || "-"}</TableCell>
                  <TableCell className="font-medium">
                    {formatMoney(transaction.amount, transaction.currency)}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {transaction.cardType || "-"}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDateTime(transaction.paidAt || transaction.createdAt)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={transaction.status} />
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
