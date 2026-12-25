export type ConsultationMode = "in-person" | "online"

export type SlotStatus = "open" | "held" | "booked" | "cancelled"

export type Slot = {
  _id: string
  doctorId: string
  date: string
  startTime: string
  endTime: string
  fee: number
  mode: ConsultationMode
  status: SlotStatus
  doctorName?: string
  clinicName?: string
  createdAt?: string
}
