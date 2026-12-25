"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Loader2, Send, ShieldAlert, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DoctorCard } from "@/components/doctors/doctor-card"
import { askHealthAssistant, type ChatMessage } from "@/lib/actions/ai"
import { AI_DISCLAIMER, AI_QUICK_QUESTIONS, EMERGENCY_HELPLINE } from "@/lib/constants"
import { notify } from "@/lib/notify"
import type { Doctor } from "@/lib/types/doctor"
import { cn } from "@/lib/utils"

type Turn = ChatMessage & {
  department?: string
  urgency?: "normal" | "emergency"
  doctors?: Doctor[]
}

const GREETING: Turn = {
  role: "assistant",
  content:
    "Hello, I am the CareSync Health Assistant. Tell me what you are feeling, how long it has been going on, and I will point you to the right department.",
}

export function AssistantChat({ patientName }: { patientName: string }) {
  const [turns, setTurns] = useState<Turn[]>([GREETING])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [turns, loading])

  const send = async (text: string) => {
    const question = text.trim()
    if (!question || loading) return

    const history: Turn[] = [...turns, { role: "user", content: question }]
    setTurns(history)
    setInput("")
    setLoading(true)

    const payload: ChatMessage[] = history
      .slice(1)
      .map((turn) => ({ role: turn.role, content: turn.content }))

    const result = await askHealthAssistant(payload)
    setLoading(false)

    if (!result.ok) {
      notify.error("The assistant could not answer", result.message)
      setTurns((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Sorry, I could not answer that just now. You can still browse specialists by department.",
        },
      ])
      return
    }

    setTurns((prev) => [
      ...prev,
      {
        role: "assistant",
        content: result.data.reply,
        department: result.data.recommendedDepartment,
        urgency: result.data.urgency,
        doctors: result.data.doctors,
      },
    ])
  }

  return (
    <div className="rounded-2xl border bg-card">
      <div className="flex items-center gap-3 border-b p-5">
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Sparkles className="size-5" />
        </span>
        <div>
          <p className="font-sans text-sm font-semibold">CareSync Health Assistant</p>
          <p className="text-xs text-muted-foreground">
            Triage guidance for {patientName.split(" ")[0]}, not a diagnosis
          </p>
        </div>
      </div>

      <div className="max-h-[32rem] space-y-5 overflow-y-auto p-5">
        {turns.map((turn, index) => (
          <div
            key={index}
            className={cn("flex flex-col gap-3", turn.role === "user" ? "items-end" : "items-start")}
          >
            <div
              className={cn(
                "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                turn.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground"
              )}
            >
              {turn.content}
            </div>

            {turn.urgency === "emergency" ? (
              <div className="flex w-full items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm">
                <ShieldAlert className="mt-0.5 size-5 shrink-0 text-destructive" />
                <p>
                  This sounds like it could be an emergency. Please call{" "}
                  <a href={`tel:${EMERGENCY_HELPLINE}`} className="font-semibold text-destructive">
                    {EMERGENCY_HELPLINE}
                  </a>{" "}
                  or go to the nearest hospital now instead of waiting for an appointment.
                </p>
              </div>
            ) : null}

            {turn.department ? (
              <p className="text-xs text-muted-foreground">
                Suggested department:{" "}
                <Link
                  href={`/doctors?department=${encodeURIComponent(turn.department)}`}
                  className="font-medium text-primary hover:underline"
                >
                  {turn.department}
                </Link>
              </p>
            ) : null}

            {turn.doctors && turn.doctors.length > 0 ? (
              <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {turn.doctors.map((doctor) => (
                  <DoctorCard key={doctor._id} doctor={doctor} />
                ))}
              </div>
            ) : null}

            {turn.role === "assistant" && index > 0 ? (
              <p className="text-[11px] text-muted-foreground">{AI_DISCLAIMER}</p>
            ) : null}
          </div>
        ))}

        {loading ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin" /> Thinking about what you described...
          </div>
        ) : null}

        <div ref={endRef} />
      </div>

      {turns.length === 1 ? (
        <div className="flex flex-wrap gap-2 border-t p-5 pb-0">
          {AI_QUICK_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => send(question)}
              className="rounded-full border px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary hover:text-primary"
            >
              {question}
            </button>
          ))}
        </div>
      ) : null}

      <form
        onSubmit={(event) => {
          event.preventDefault()
          send(input)
        }}
        className="flex gap-2 p-5"
      >
        <Input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Describe your symptoms"
          aria-label="Describe your symptoms"
          maxLength={1000}
          className="h-11"
        />
        <Button type="submit" className="h-11 px-5" disabled={loading || !input.trim()}>
          {loading ? <Loader2 className="animate-spin" /> : <Send className="size-4" />}
          <span className="sr-only sm:not-sr-only">Send</span>
        </Button>
      </form>
    </div>
  )
}
