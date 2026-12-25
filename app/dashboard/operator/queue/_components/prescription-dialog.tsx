"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Plus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field } from "@/components/shared/field"
import { savePrescription } from "@/lib/actions/appointments"
import { notify } from "@/lib/notify"
import type { Appointment, Medicine } from "@/lib/types/appointment"

const EMPTY_MEDICINE: Medicine = { name: "", dose: "", duration: "" }

export function PrescriptionDialog({ appointment }: { appointment: Appointment }) {
  const router = useRouter()
  const existing = appointment.prescription

  const [open, setOpen] = useState(false)
  const [diagnosis, setDiagnosis] = useState(existing?.diagnosis || "")
  const [medicines, setMedicines] = useState<Medicine[]>(
    existing?.medicines.length ? existing.medicines : [{ ...EMPTY_MEDICINE }]
  )
  const [advice, setAdvice] = useState(existing?.advice || "")
  const [followUpDate, setFollowUpDate] = useState(existing?.followUpDate || "")
  const [note, setNote] = useState(appointment.consultationNote || "")
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  const updateMedicine = (index: number, key: keyof Medicine, value: string) =>
    setMedicines((prev) =>
      prev.map((item, position) => (position === index ? { ...item, [key]: value } : item))
    )

  const handleSave = async () => {
    const cleaned = medicines
      .map((item) => ({
        name: item.name.trim(),
        dose: item.dose.trim(),
        duration: item.duration.trim(),
      }))
      .filter((item) => item.name || item.dose || item.duration)

    const next: Record<string, string> = {}
    if (diagnosis.trim().length < 3) next.diagnosis = "Write the diagnosis"
    if (cleaned.length === 0) next.medicines = "Add at least one medicine"
    if (cleaned.some((item) => !item.name || !item.dose)) {
      next.medicines = "Every medicine needs a name and a dose"
    }
    setErrors(next)
    if (Object.keys(next).length) return

    setSaving(true)
    const result = await savePrescription(appointment._id, {
      diagnosis: diagnosis.trim(),
      medicines: cleaned,
      advice: advice.trim(),
      followUpDate,
      consultationNote: note.trim(),
    })
    setSaving(false)

    if (!result.ok) {
      notify.error("Could not save the prescription", result.message)
      return
    }

    notify.success("Prescription saved", "The patient can download it from their dashboard.")
    setOpen(false)
    router.refresh()
  }

  return (
    <Dialog open={open} onOpenChange={(value) => !saving && setOpen(value)}>
      <DialogTrigger
        render={
          <Button size="sm" variant="outline" className="h-9">
            {existing ? "Edit prescription" : "Write prescription"}
          </Button>
        }
      />
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Prescription for {appointment.patient?.name}</DialogTitle>
          <DialogDescription>
            The patient can download this as a PDF after you save it.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-5">
          <Field label="Diagnosis" htmlFor="diagnosis" error={errors.diagnosis} required>
            <Input
              id="diagnosis"
              value={diagnosis}
              onChange={(event) => setDiagnosis(event.target.value)}
              placeholder="Acute pharyngitis"
              className="h-11"
            />
          </Field>

          <div>
            <p className="text-sm font-medium">Medicines</p>
            <div className="mt-2 space-y-2">
              {medicines.map((medicine, index) => (
                <div key={index} className="grid gap-2 sm:grid-cols-[1.4fr_1fr_1fr_auto]">
                  <Input
                    value={medicine.name}
                    onChange={(event) => updateMedicine(index, "name", event.target.value)}
                    placeholder="Napa 500mg"
                    aria-label="Medicine name"
                    className="h-11"
                  />
                  <Input
                    value={medicine.dose}
                    onChange={(event) => updateMedicine(index, "dose", event.target.value)}
                    placeholder="1+0+1 after meals"
                    aria-label="Dose"
                    className="h-11"
                  />
                  <Input
                    value={medicine.duration}
                    onChange={(event) => updateMedicine(index, "duration", event.target.value)}
                    placeholder="5 days"
                    aria-label="Duration"
                    className="h-11"
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="size-11 text-destructive"
                    aria-label="Remove medicine"
                    disabled={medicines.length === 1}
                    onClick={() =>
                      setMedicines((prev) => prev.filter((_, position) => position !== index))
                    }
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              ))}
            </div>
            {errors.medicines ? (
              <p className="mt-2 text-xs font-medium text-destructive">{errors.medicines}</p>
            ) : null}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-3 h-9"
              disabled={medicines.length >= 10}
              onClick={() => setMedicines((prev) => [...prev, { ...EMPTY_MEDICINE }])}
            >
              <Plus className="size-4" /> Add medicine
            </Button>
          </div>

          <Field label="Advice" htmlFor="advice">
            <Textarea
              id="advice"
              rows={3}
              maxLength={500}
              value={advice}
              onChange={(event) => setAdvice(event.target.value)}
              placeholder="Warm saline gargle twice a day, plenty of fluids and rest."
            />
          </Field>

          <Field label="Consultation note" htmlFor="note" hint="Shared with the patient">
            <Textarea
              id="note"
              rows={3}
              maxLength={800}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="What you examined and what to watch out for."
            />
          </Field>

          <Field label="Follow up date" htmlFor="followUpDate">
            <Input
              id="followUpDate"
              type="date"
              value={followUpDate}
              onChange={(event) => setFollowUpDate(event.target.value)}
              className="h-11"
            />
          </Field>
        </div>

        <DialogFooter>
          <Button variant="outline" className="h-11" disabled={saving} onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button className="h-11" disabled={saving} onClick={handleSave}>
            {saving ? <Loader2 className="animate-spin" /> : null}
            Save prescription
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
