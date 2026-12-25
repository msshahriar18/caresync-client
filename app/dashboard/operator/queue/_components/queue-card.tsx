"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CircleCheckBig, Download, Loader2, Mail, MapPin, Phone, Play, Video } from "lucide-react"

import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/shared/status-badge"
import { UserAvatar } from "@/components/shared/user-avatar"
import { advanceAppointment, setAttendance } from "@/lib/actions/appointments"
import { formatDate, formatMoney, formatTimeRange } from "@/lib/formatters"
import { notify } from "@/lib/notify"
import { downloadPrescription } from "@/lib/pdf/prescription"
import type { Appointment } from "@/lib/types/appointment"
import { PatientHistory } from "./patient-history"
import { PrescriptionDialog } from "./prescription-dialog"

export function QueueCard({ appointment }: { appointment: Appointment }) {
  const router = useRouter()
  const [busy, setBusy] = useState("")

  const run = async (label: string, action: () => Promise<{ ok: boolean; message?: string }>) => {
    setBusy(label)
    const result = await action()
    setBusy("")

    if (!result.ok) {
      notify.error("Could not update", result.message)
      return
    }
    notify.success("Updated")
    router.refresh()
  }

  return (
    <article className="rounded-2xl border bg-card p-5">
      <div className="flex flex-wrap items-start gap-4">
        <UserAvatar
          src={appointment.patient?.image}
          name={appointment.patient?.name}
          className="size-12"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-sans text-base font-semibold">{appointment.patient?.name}</h3>
            <StatusBadge status={appointment.status} />
            {appointment.attended ? <StatusBadge status="active" /> : null}
          </div>

          <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Mail className="size-3.5" /> {appointment.patient?.email}
            </span>
            {appointment.patient?.phone ? (
              <span className="flex items-center gap-1">
                <Phone className="size-3.5" /> {appointment.patient.phone}
              </span>
            ) : null}
          </div>

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <span>{formatDate(appointment.date)}</span>
            <span>{formatTimeRange(appointment.startTime, appointment.endTime)}</span>
            <span className="flex items-center gap-1 text-muted-foreground">
              {appointment.mode === "online" ? (
                <Video className="size-3.5" />
              ) : (
                <MapPin className="size-3.5" />
              )}
              {appointment.mode === "online" ? "Online" : "In-person"}
            </span>
            <span className="font-medium">{formatMoney(appointment.fee)}</span>
          </div>
        </div>
      </div>

      <p className="mt-4 rounded-xl bg-secondary/50 px-4 py-3 text-sm">
        <span className="font-medium">Symptoms: </span>
        {appointment.symptoms}
      </p>

      {appointment.prescription ? (
        <div className="mt-3 rounded-xl border p-4 text-sm">
          <p className="font-semibold">{appointment.prescription.diagnosis}</p>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            {appointment.prescription.medicines.map((medicine, index) => (
              <li key={index}>
                {medicine.name} · {medicine.dose}
                {medicine.duration ? ` · ${medicine.duration}` : ""}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
        {appointment.status === "confirmed" ? (
          <Button
            size="sm"
            className="h-9"
            disabled={busy === "start"}
            onClick={() => run("start", () => advanceAppointment(appointment._id, "in-progress"))}
          >
            {busy === "start" ? <Loader2 className="animate-spin" /> : <Play className="size-4" />}
            Start consultation
          </Button>
        ) : null}

        {appointment.status === "in-progress" ? (
          <Button
            size="sm"
            className="h-9"
            disabled={busy === "complete"}
            onClick={() => run("complete", () => advanceAppointment(appointment._id, "completed"))}
          >
            {busy === "complete" ? (
              <Loader2 className="animate-spin" />
            ) : (
              <CircleCheckBig className="size-4" />
            )}
            Mark completed
          </Button>
        ) : null}

        {["confirmed", "in-progress", "completed"].includes(appointment.status) ? (
          <Button
            size="sm"
            variant="outline"
            className="h-9"
            disabled={busy === "attendance"}
            onClick={() =>
              run("attendance", () => setAttendance(appointment._id, !appointment.attended))
            }
          >
            {busy === "attendance" ? <Loader2 className="animate-spin" /> : null}
            {appointment.attended ? "Undo attendance" : "Mark attended"}
          </Button>
        ) : null}

        <PatientHistory
          appointmentId={appointment._id}
          patientName={appointment.patient?.name || "this patient"}
        />

        {["in-progress", "completed"].includes(appointment.status) ? (
          <PrescriptionDialog appointment={appointment} />
        ) : null}

        {appointment.prescription ? (
          <Button
            size="sm"
            variant="outline"
            className="h-9"
            onClick={() => downloadPrescription(appointment)}
          >
            <Download className="size-4" /> Download
          </Button>
        ) : null}
      </div>
    </article>
  )
}
