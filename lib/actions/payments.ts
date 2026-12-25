"use server"

import { protectedMutation } from "@/lib/core/server"
import { getPaymentStatus } from "@/lib/api/payments"
import type { PaymentStatusResponse } from "@/lib/types/transaction"

// the server opens the sslcommerz session and returns the gateway url
export const startPayment = async (appointmentId: string) =>
  protectedMutation<{ url: string; tranId: string }>("/api/payments/init", "POST", {
    appointmentId,
  })

// the success page polls this while the gateway callback is still being processed
export const checkPaymentStatus = async (tranId: string) => {
  try {
    const data = await getPaymentStatus(tranId)
    return { ok: true as const, data }
  } catch (error) {
    // let next handle its own redirect signals
    if ((error as { digest?: string })?.digest?.startsWith("NEXT_REDIRECT")) throw error
    return { ok: false as const, data: null as PaymentStatusResponse | null }
  }
}
