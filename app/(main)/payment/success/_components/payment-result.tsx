"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { CalendarCheck, CircleCheckBig, Clock, Download, Loader2, XCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { checkPaymentStatus } from "@/lib/actions/payments"
import { formatDate, formatMoney, formatTimeRange } from "@/lib/formatters"
import { downloadInvoice } from "@/lib/pdf/invoice"
import type { PaymentStatusResponse } from "@/lib/types/transaction"

const MAX_TRIES = 8

export function PaymentResult({
  tranId,
  initial,
}: {
  tranId: string
  initial: PaymentStatusResponse | null
}) {
  const [status, setStatus] = useState(initial)
  const [tries, setTries] = useState(0)

  const pending = status?.status === "pending"

  // the gateway callback can land a moment after the browser comes back
  useEffect(() => {
    if (!pending || tries >= MAX_TRIES) return
    const timer = setTimeout(async () => {
      const result = await checkPaymentStatus(tranId)
      if (result.ok && result.data) setStatus(result.data)
      setTries((value) => value + 1)
    }, 3000)
    return () => clearTimeout(timer)
  }, [pending, tries, tranId])

  if (!status) {
    return (
      <Result
        icon={XCircle}
        tone="text-destructive"
        title="We could not find this payment"
        text="If money left your account, contact support with the transaction id and we will check it."
      />
    )
  }

  if (status.status === "paid") {
    const appointment = status.appointment
    return (
      <Result
        icon={CircleCheckBig}
        tone="text-success"
        title="Appointment confirmed"
        text="Your payment was verified and the slot is now reserved for you."
      >
        {appointment ? (
          <div className="mt-6 space-y-3 rounded-xl border bg-secondary/40 p-5 text-left text-sm">
            <Row label="Doctor" value={appointment.doctor?.name || "Specialist"} />
            <Row label="Date" value={formatDate(appointment.date)} />
            <Row
              label="Time"
              value={formatTimeRange(appointment.startTime, appointment.endTime)}
            />
            <Row label="Mode" value={appointment.mode === "online" ? "Online" : "In-person"} />
            <Row label="Paid" value={formatMoney(status.amount, status.currency)} />
            <Row label="Transaction" value={status.tranId} />
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            className="h-11 px-6"
            render={<Link href="/dashboard/patient/appointments" />}
            nativeButton={false}
          >
            <CalendarCheck className="size-4" /> View my appointments
          </Button>
          {appointment ? (
            <Button
              variant="outline"
              className="h-11 px-6"
              onClick={() =>
                downloadInvoice({
                  tranId: status.tranId,
                  amount: status.amount,
                  currency: status.currency,
                  paidAt: status.paidAt,
                  appointment,
                })
              }
            >
              <Download className="size-4" /> Download receipt
            </Button>
          ) : null}
        </div>
      </Result>
    )
  }

  if (status.status === "pending") {
    return (
      <Result
        icon={tries >= MAX_TRIES ? Clock : Loader2}
        tone="text-primary"
        spin={tries < MAX_TRIES}
        title={tries >= MAX_TRIES ? "Still processing" : "Checking your payment"}
        text={
          tries >= MAX_TRIES
            ? "The gateway has not confirmed this payment yet. Open My Appointments in a minute, it updates by itself."
            : "We are waiting for the gateway to confirm. This usually takes a few seconds."
        }
      >
        <Button
          variant="outline"
          className="mt-6 h-11 px-6"
          render={<Link href="/dashboard/patient/appointments" />}
          nativeButton={false}
        >
          Go to my appointments
        </Button>
      </Result>
    )
  }

  return (
    <Result
      icon={XCircle}
      tone="text-destructive"
      title="Payment was not completed"
      text="The slot has been released, so you can try booking again whenever you are ready."
    >
      <Button className="mt-6 h-11 px-6" render={<Link href="/doctors" />} nativeButton={false}>
        Find a specialist
      </Button>
    </Result>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium break-all">{value}</span>
    </div>
  )
}

function Result({
  icon: Icon,
  tone,
  title,
  text,
  spin,
  children,
}: {
  icon: React.ElementType
  tone: string
  title: string
  text: string
  spin?: boolean
  children?: React.ReactNode
}) {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border bg-card p-8 text-center sm:p-10">
      <Icon className={`mx-auto size-14 ${tone} ${spin ? "animate-spin" : ""}`} />
      <h1 className="mt-5 text-2xl font-semibold">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{text}</p>
      {children}
    </div>
  )
}
