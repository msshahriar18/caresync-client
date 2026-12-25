import type { Metadata } from "next"
import { getPaymentStatus } from "@/lib/api/payments"
import type { PaymentStatusResponse } from "@/lib/types/transaction"
import { PaymentResult } from "./_components/payment-result"

export const metadata: Metadata = { title: "Payment result" }

type SearchParams = Promise<{ tran_id?: string }>

export default async function PaymentSuccessPage({ searchParams }: { searchParams: SearchParams }) {
  const { tran_id: tranId } = await searchParams

  let initial: PaymentStatusResponse | null = null
  if (tranId) {
    try {
      initial = await getPaymentStatus(tranId)
    } catch {
      initial = null
    }
  }

  return (
    <div className="container-page py-16 sm:py-20">
      <PaymentResult tranId={tranId || ""} initial={initial} />
    </div>
  )
}
