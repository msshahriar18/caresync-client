import "server-only"
import { authFetch } from "@/lib/core/server"
import type { PaymentStatusResponse, Transaction } from "@/lib/types/transaction"

export const getMyPayments = () => authFetch<Transaction[]>("/api/payments/my")

export const getPaymentStatus = (tranId: string) =>
  authFetch<PaymentStatusResponse>(`/api/payments/status/${encodeURIComponent(tranId)}`)
