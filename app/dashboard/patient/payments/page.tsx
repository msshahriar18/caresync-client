import type { Metadata } from "next"
import { Wallet } from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { getMyPayments } from "@/lib/api/payments"
import { formatDateTime, formatMoney } from "@/lib/formatters"
import { ReceiptButton } from "./_components/receipt-button"

export const metadata: Metadata = { title: "Payment History" }

export default async function PaymentHistoryPage() {
  const transactions = await getMyPayments()
  const paid = transactions.filter((item) => item.status === "paid")
  const totalPaid = paid.reduce((sum, item) => sum + item.amount, 0)

  return (
    <div>
      <PageHeader
        title="Payment history"
        description="Every consultation fee you paid through the gateway, with downloadable receipts."
      />

      {transactions.length === 0 ? (
        <EmptyState
          icon={Wallet}
          title="No payments yet"
          description="Once you pay for a consultation, the transaction and its receipt appear here."
        />
      ) : (
        <>
          <div className="mb-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border bg-card p-5">
              <p className="text-sm text-muted-foreground">Total paid</p>
              <p className="mt-1 font-heading text-2xl font-semibold">{formatMoney(totalPaid)}</p>
            </div>
            <div className="rounded-2xl border bg-card p-5">
              <p className="text-sm text-muted-foreground">Successful payments</p>
              <p className="mt-1 font-heading text-2xl font-semibold">{paid.length}</p>
            </div>
            <div className="rounded-2xl border bg-card p-5">
              <p className="text-sm text-muted-foreground">Payment gateway</p>
              <p className="mt-1 font-heading text-2xl font-semibold">SSLCommerz</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Transaction</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Receipt</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((transaction) => (
                  <TableRow key={transaction._id}>
                    <TableCell>
                      <p className="font-medium">
                        {transaction.appointment?.doctor?.name || "Consultation"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {transaction.appointment?.doctor?.department}
                      </p>
                    </TableCell>
                    <TableCell className="font-mono text-xs break-all">
                      {transaction.tranId}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatDateTime(transaction.paidAt || transaction.createdAt)}
                    </TableCell>
                    <TableCell className="font-medium">
                      {formatMoney(transaction.amount, transaction.currency)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={transaction.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <ReceiptButton transaction={transaction} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </>
      )}
    </div>
  )
}
