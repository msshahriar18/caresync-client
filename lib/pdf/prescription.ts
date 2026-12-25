import { formatDate, formatDateTime, formatTimeRange } from "@/lib/formatters"
import type { Appointment } from "@/lib/types/appointment"
import { footerNote, paragraph, row, sectionTitle, startDocument } from "@/lib/pdf/document"

export const downloadPrescription = (appointment: Appointment) => {
  const prescription = appointment.prescription
  if (!prescription) return

  const { doc, width } = startDocument("Prescription")
  const doctor = appointment.doctor

  let y = 130
  y = sectionTitle(doc, "Patient", y)
  y = row(doc, "Name", appointment.patient?.name || "Patient", y, width)
  y = row(doc, "Visit date", formatDate(appointment.date), y, width)
  y = row(doc, "Time", formatTimeRange(appointment.startTime, appointment.endTime), y, width)

  y += 10
  y = sectionTitle(doc, "Doctor", y)
  y = row(doc, "Name", doctor?.name || "Specialist", y, width)
  y = row(doc, "Department", doctor?.department || "-", y, width)
  y = row(doc, "BMDC registration", doctor?.bmdcNumber || "-", y, width)

  y += 10
  y = sectionTitle(doc, "Diagnosis", y)
  y = paragraph(doc, prescription.diagnosis, y, width)

  y += 4
  y = sectionTitle(doc, "Medicines", y)
  prescription.medicines.forEach((medicine, index) => {
    y = row(
      doc,
      `${index + 1}. ${medicine.name}`,
      [medicine.dose, medicine.duration].filter(Boolean).join(" · "),
      y,
      width
    )
  })

  if (prescription.advice) {
    y += 6
    y = sectionTitle(doc, "Advice", y)
    y = paragraph(doc, prescription.advice, y, width)
  }

  if (appointment.consultationNote) {
    y += 4
    y = sectionTitle(doc, "Consultation note", y)
    y = paragraph(doc, appointment.consultationNote, y, width)
  }

  if (prescription.followUpDate) {
    y += 4
    row(doc, "Follow up on", formatDate(prescription.followUpDate), y, width)
  }

  footerNote(
    doc,
    `Issued through CareSync on ${formatDateTime(prescription.issuedAt)}. Take medicines only as written above and contact your doctor if symptoms get worse.`
  )

  doc.save(`caresync-prescription-${appointment._id}.pdf`)
}
