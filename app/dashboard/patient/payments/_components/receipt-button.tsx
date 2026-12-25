"use client"

import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { downloadInvoice } from "@/lib/pdf/invoice"
import type { Transaction } from "@/lib/types/transaction"

export function ReceiptButton({ transaction }: { transaction: Transaction }) {
  if (transaction.status !== "paid" || !transaction.appointment) return null

  return (
    <Button
      size="sm"
      variant="outline"
      className="h-9"
      onClick={() =>
        downloadInvoice({
          tranId: transaction.tranId,
          amount: transaction.amount,
          currency: transaction.currency,
          paidAt: transaction.paidAt,
          appointment: transaction.appointment!,
        })
      }
    >
      <Download className="size-4" /> Receipt
    </Button>
  )
}
