"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { BadgeCheck, Ban, Check, FileText, Loader2, RotateCcw, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { StatusBadge } from "@/components/shared/status-badge"
import { UserAvatar } from "@/components/shared/user-avatar"
import { reviewDoctor, setDoctorBadge, suspendDoctor } from "@/lib/actions/doctors"
import { formatDate, formatMoney } from "@/lib/formatters"
import { notify } from "@/lib/notify"
import type { DoctorProfile } from "@/lib/types/doctor"

export function VerificationPanel({ doctor }: { doctor: DoctorProfile }) {
  const router = useRouter()
  const [busy, setBusy] = useState("")

  const run = async (label: string, action: () => Promise<{ ok: boolean; message?: string }>) => {
    setBusy(label)
    const result = await action()
    setBusy("")

    if (!result.ok) {
      notify.error("Could not update", result.message)
      return false
    }
    notify.success("Doctor updated")
    router.refresh()
  }

  return (
    <article className="rounded-2xl border bg-card p-5">
      <div className="flex flex-wrap items-start gap-4">
        <UserAvatar src={doctor.image} name={doctor.name} className="size-12" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-sans text-base font-semibold">{doctor.name}</h3>
            <StatusBadge status={doctor.verificationStatus} />
            {doctor.isVerified ? (
              <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                <BadgeCheck className="size-3.5" /> Badge on
              </span>
            ) : null}
            {doctor.isSuspended ? <StatusBadge status="suspended" /> : null}
          </div>
          <p className="text-sm text-primary">
            {doctor.department} · {doctor.specialization}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{doctor.email}</p>
        </div>
      </div>

      <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
        <Detail label="BMDC number" value={doctor.bmdcNumber || "-"} />
        <Detail label="Degrees" value={doctor.degrees} />
        <Detail label="Experience" value={`${doctor.experienceYears} years`} />
        <Detail label="Fee" value={formatMoney(doctor.consultationFee)} />
        <Detail label="Chamber" value={`${doctor.clinicName}, ${doctor.city}`} />
        <Detail label="Applied" value={formatDate(doctor.createdAt || "")} />
      </dl>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{doctor.about}</p>

      <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
        <Dialog>
          <DialogTrigger
            render={
              <Button size="sm" variant="outline" className="h-9">
                <FileText className="size-4" /> Licence documents ({doctor.licenseDocs.length})
              </Button>
            }
          />
          <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Documents from {doctor.name}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4">
              {doctor.licenseDocs.map((url, index) => (
                <a key={url} href={url} target="_blank" rel="noreferrer" className="block">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={`Licence document ${index + 1}`}
                    className="w-full rounded-xl border"
                  />
                </a>
              ))}
            </div>
          </DialogContent>
        </Dialog>

        {doctor.verificationStatus !== "approved" ? (
          <Button
            size="sm"
            className="h-9"
            disabled={busy === "approve"}
            onClick={() => run("approve", () => reviewDoctor(doctor._id, "approved"))}
          >
            {busy === "approve" ? <Loader2 className="animate-spin" /> : <Check className="size-4" />}
            Approve
          </Button>
        ) : null}

        {doctor.verificationStatus !== "rejected" ? (
          <ConfirmDialog
            trigger={
              <Button size="sm" variant="outline" className="h-9 text-destructive">
                <X className="size-4" /> Reject
              </Button>
            }
            title="Reject this doctor profile?"
            description="The doctor is hidden from search and told to fix their documents before submitting again."
            confirmLabel="Reject"
            destructive
            onConfirm={() => run("reject", () => reviewDoctor(doctor._id, "rejected"))}
          />
        ) : null}

        {doctor.verificationStatus === "approved" ? (
          <Button
            size="sm"
            variant="outline"
            className="h-9"
            disabled={busy === "badge"}
            onClick={() => run("badge", () => setDoctorBadge(doctor._id, !doctor.isVerified))}
          >
            {busy === "badge" ? <Loader2 className="animate-spin" /> : <BadgeCheck className="size-4" />}
            {doctor.isVerified ? "Remove badge" : "Give badge"}
          </Button>
        ) : null}

        {doctor.isSuspended ? (
          <Button
            size="sm"
            variant="outline"
            className="h-9"
            disabled={busy === "suspend"}
            onClick={() => run("suspend", () => suspendDoctor(doctor._id, false))}
          >
            {busy === "suspend" ? <Loader2 className="animate-spin" /> : <RotateCcw className="size-4" />}
            Reactivate
          </Button>
        ) : (
          <ConfirmDialog
            trigger={
              <Button size="sm" variant="outline" className="h-9 text-destructive">
                <Ban className="size-4" /> Suspend
              </Button>
            }
            title="Suspend this doctor?"
            description="Their profile and slots disappear from the site until you reactivate them."
            confirmLabel="Suspend"
            destructive
            onConfirm={() => run("suspend", () => suspendDoctor(doctor._id, true))}
          />
        )}
      </div>
    </article>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b py-1.5 last:border-0 sm:border-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  )
}
