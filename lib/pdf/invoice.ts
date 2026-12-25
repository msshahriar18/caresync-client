import { formatDate, formatDateTime, formatMoney, formatTimeRange } from "@/lib/formatters"
import type { Appointment } from "@/lib/types/appointment"
import { footerNote, paragraph, row, sectionTitle, startDocument } from "@/lib/pdf/document"

export type InvoiceData = {
  tranId: string
  amount: number
  currency: string
  paidAt: string | null
  appointment: Appointment
}

export const downloadInvoice = ({
  tranId,
  amount,
  currency,
  paidAt,
  appointment,
}: InvoiceData) => {
  const { doc, width } = startDocument("Payment receipt")
  const doctor = appointment.doctor

  let y = 130
  y = sectionTitle(doc, "Consultation details", y)
  y = row(doc, "Doctor", doctor?.name || "Specialist", y, width)
  y = row(doc, "Department", doctor?.department || "-", y, width)
  y = row(doc, "BMDC registration", doctor?.bmdcNumber || "-", y, width)
  y = row(doc, "Chamber", doctor ? `${doctor.clinicName}, ${doctor.city}` : "-", y, width)
  y = row(doc, "Date", formatDate(appointment.date), y, width)
  y = row(doc, "Time", formatTimeRange(appointment.startTime, appointment.endTime), y, width)
  y = row(doc, "Mode", appointment.mode === "online" ? "Online" : "In-person", y, width)

  y += 10
  y = sectionTitle(doc, "Fee breakdown", y)
  y = row(doc, "Consultation fee", formatMoney(appointment.fee, currency), y, width)
  y = row(doc, "Platform charge", formatMoney(0, currency), y, width)

  doc.setDrawColor(226, 232, 240)
  doc.line(48, y - 6, width - 48, y - 6)
  y += 10
  y = row(doc, "Total paid", formatMoney(amount, currency), y, width)

  y += 10
  y = sectionTitle(doc, "Payment confirmation", y)
  y = row(doc, "Status", "Paid", y, width)
  y = row(doc, "Gateway", "SSLCommerz", y, width)
  y = row(doc, "Transaction id", tranId, y, width)
  y = row(doc, "Paid at", paidAt ? formatDateTime(paidAt) : "-", y, width)

  y += 6
  paragraph(
    doc,
    "This receipt confirms the consultation fee was received and verified through the payment gateway. Please carry it with you or keep it for your records.",
    y,
    width
  )

  footerNote(
    doc,
    "CareSync is a booking platform and not a medical provider. For questions about this payment write to support@caresync.com."
  )

  doc.save(`caresync-receipt-${tranId}.pdf`)
}
