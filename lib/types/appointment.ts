import type { Doctor } from "@/lib/types/doctor"
import type { ConsultationMode } from "@/lib/types/slot"

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "in-progress"
  | "completed"
  | "cancelled"

export type Medicine = { name: string; dose: string; duration: string }

export type Prescription = {
  diagnosis: string
  medicines: Medicine[]
  advice: string
  followUpDate: string
  issuedAt: string
}

export type Appointment = {
  _id: string
  slotId: string
  doctorId: string
  patientId: string
  date: string
  startTime: string
  endTime: string
  mode: ConsultationMode
  fee: number
  symptoms: string
  status: AppointmentStatus
  paymentStatus: "paid" | "unpaid"
  attended: boolean
  prescription: Prescription | null
  hasReview?: boolean
  consultationNote: string
  cancelReason?: string
  createdAt: string
  doctor?: Doctor
  patient?: { _id: string; name: string; email: string; image?: string | null; phone?: string }
}

export const APPOINTMENT_STATUSES: AppointmentStatus[] = [
  "pending",
  "confirmed",
  "in-progress",
  "completed",
  "cancelled",
]
