import type { Appointment } from "@/lib/types/appointment"
import type { Doctor } from "@/lib/types/doctor"

export type PaymentStatus = "pending" | "paid" | "failed" | "cancelled"

export type Transaction = {
  _id: string
  tranId: string
  appointmentId: string
  amount: number
  currency: string
  status: PaymentStatus
  gateway: string
  cardType?: string
  bankTranId?: string
  paidAt: string | null
  createdAt: string
  appointment?: Appointment
  doctor?: Doctor
  patient?: { name: string; email: string }
}

export type PaymentStatusResponse = {
  status: PaymentStatus
  amount: number
  currency: string
  tranId: string
  paidAt: string | null
  appointment: Appointment | null
}
