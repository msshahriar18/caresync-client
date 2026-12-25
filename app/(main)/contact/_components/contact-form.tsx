"use client"

import { useState } from "react"
import { Loader2, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field } from "@/components/shared/field"
import { submitTicket } from "@/lib/actions/misc"
import { notify } from "@/lib/notify"

const EMPTY = { name: "", email: "", subject: "", message: "" }

export function ContactForm() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const update =
    (key: keyof typeof form) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const next: Record<string, string> = {}
    if (form.name.trim().length < 3) next.name = "Please tell us your name"
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "Enter a valid email"
    if (form.subject.trim().length < 3) next.subject = "Subject is required"
    if (form.message.trim().length < 15) next.message = "Message should be at least 15 characters"
    setErrors(next)
    if (Object.keys(next).length) return

    setLoading(true)
    const result = await submitTicket({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    })
    setLoading(false)

    if (!result.ok) {
      notify.error("Could not send your message", result.message)
      return
    }

    notify.success("Support ticket submitted", "Our team replies within one working day.")
    setForm(EMPTY)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border bg-card p-6">
      <h2 className="font-sans text-base font-semibold">Submit a support ticket</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Billing, booking or doctor verification, write to us and we will follow it up.
      </p>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" error={errors.name} required>
          <Input
            id="name"
            value={form.name}
            onChange={update("name")}
            placeholder="Your full name"
            className="h-11"
            aria-invalid={Boolean(errors.name)}
          />
        </Field>
        <Field label="Email" htmlFor="email" error={errors.email} required>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={update("email")}
            placeholder="you@example.com"
            className="h-11"
            aria-invalid={Boolean(errors.email)}
          />
        </Field>
        <Field label="Subject" htmlFor="subject" error={errors.subject} required className="sm:col-span-2">
          <Input
            id="subject"
            value={form.subject}
            onChange={update("subject")}
            placeholder="What is this about?"
            className="h-11"
            aria-invalid={Boolean(errors.subject)}
          />
        </Field>
        <Field
          label="Message"
          htmlFor="message"
          error={errors.message}
          hint={`${form.message.length}/1000`}
          required
          className="sm:col-span-2"
        >
          <Textarea
            id="message"
            rows={5}
            maxLength={1000}
            value={form.message}
            onChange={update("message")}
            placeholder="Tell us what happened, with the appointment date if there is one"
          />
        </Field>
      </div>

      <Button type="submit" disabled={loading} className="mt-6 h-11 px-6">
        {loading ? <Loader2 className="animate-spin" /> : <Send className="size-4" />}
        {loading ? "Sending..." : "Send message"}
      </Button>
    </form>
  )
}
