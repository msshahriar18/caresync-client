"use client"

import { useState } from "react"
import { History, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { StatusBadge } from "@/components/shared/status-badge"
import { loadPatientHistory } from "@/lib/actions/appointments"
import { formatDate, formatTime } from "@/lib/formatters"
import type { Appointment } from "@/lib/types/appointment"

export function PatientHistory({
  appointmentId,
  patientName,
}: {
  appointmentId: string
  patientName: string
}) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [visits, setVisits] = useState<Appointment[] | null>(null)

  const show = async () => {
    setOpen(true)
    if (visits) return

    setLoading(true)
    const result = await loadPatientHistory(appointmentId)
    setVisits(result.data)
    setLoading(false)
  }

  return (
    <>
      <Button size="sm" variant="outline" className="h-9" onClick={show}>
        <History className="size-4" /> Patient history
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[80vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Earlier visits of {patientName}</DialogTitle>
            <DialogDescription>
              Consultations this patient has had with you before, newest first.
            </DialogDescription>
          </DialogHeader>

          {loading ? (
            <p className="flex items-center gap-2 py-6 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" /> Loading history...
            </p>
          ) : visits && visits.length > 0 ? (
            <ul className="space-y-3">
              {visits.map((visit) => (
                <li key={visit._id} className="rounded-xl border p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold">
                      {formatDate(visit.date)} · {formatTime(visit.startTime)}
                    </p>
                    <StatusBadge status={visit.status} />
                  </div>

                  <p className="mt-2 text-sm">
                    <span className="font-medium">Symptoms: </span>
                    {visit.symptoms}
                  </p>

                  {visit.prescription ? (
                    <div className="mt-2 text-sm text-muted-foreground">
                      <p>
                        <span className="font-medium text-foreground">Diagnosis: </span>
                        {visit.prescription.diagnosis}
                      </p>
                      <p className="mt-1">
                        {visit.prescription.medicines
                          .map((medicine) => `${medicine.name} (${medicine.dose})`)
                          .join(", ")}
                      </p>
                    </div>
                  ) : null}

                  {visit.consultationNote ? (
                    <p className="mt-2 text-sm text-muted-foreground">{visit.consultationNote}</p>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-6 text-sm text-muted-foreground">
              This is the first consultation you are having with this patient.
            </p>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
