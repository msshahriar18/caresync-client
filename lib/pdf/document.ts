import { jsPDF } from "jspdf"

export const TEAL: [number, number, number] = [13, 148, 136]
export const SLATE: [number, number, number] = [71, 85, 105]

// shared header so the receipt and the prescription look like one family
export const startDocument = (subtitle: string) => {
  const doc = new jsPDF({ unit: "pt", format: "a4" })
  const width = doc.internal.pageSize.getWidth()

  doc.setFillColor(...TEAL)
  doc.rect(0, 0, width, 90, "F")

  doc.setTextColor(255, 255, 255)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(22)
  doc.text("CareSync", 48, 46)

  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  doc.text("Telehealth and specialist care booking", 48, 64)
  doc.text(subtitle.toUpperCase(), width - 48, 46, { align: "right" })

  doc.setTextColor(15, 23, 42)
  return { doc, width }
}

export const sectionTitle = (doc: jsPDF, title: string, y: number) => {
  doc.setFont("helvetica", "bold")
  doc.setFontSize(12)
  doc.setTextColor(...TEAL)
  doc.text(title, 48, y)
  doc.setTextColor(15, 23, 42)
  return y + 18
}

export const row = (doc: jsPDF, label: string, value: string, y: number, width: number) => {
  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  doc.setTextColor(...SLATE)
  doc.text(label, 48, y)

  doc.setFont("helvetica", "bold")
  doc.setTextColor(15, 23, 42)
  doc.text(value || "-", width - 48, y, { align: "right" })
  return y + 20
}

export const paragraph = (doc: jsPDF, text: string, y: number, width: number) => {
  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  doc.setTextColor(...SLATE)
  const lines = doc.splitTextToSize(text, width - 96)
  doc.text(lines, 48, y)
  doc.setTextColor(15, 23, 42)
  return y + lines.length * 14 + 6
}

export const footerNote = (doc: jsPDF, note: string) => {
  const width = doc.internal.pageSize.getWidth()
  const height = doc.internal.pageSize.getHeight()

  doc.setDrawColor(226, 232, 240)
  doc.line(48, height - 70, width - 48, height - 70)
  doc.setFont("helvetica", "normal")
  doc.setFontSize(9)
  doc.setTextColor(...SLATE)
  doc.text(note, 48, height - 52, { maxWidth: width - 96 })
}
