import type { Metadata } from "next"
import { Clock, Mail, MapPin, Phone, ShieldAlert } from "lucide-react"

import { SectionHeading } from "@/components/home/section-heading"
import { EMERGENCY_HELPLINE, SUPPORT_EMAIL, SUPPORT_HOTLINE } from "@/lib/constants"
import { ContactForm } from "./_components/contact-form"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to the CareSync support team about bookings, payments or doctor verification, or find our emergency helpline details.",
}

export default function ContactPage() {
  return (
    <div className="container-page py-12 sm:py-16">
      <SectionHeading
        eyebrow="Contact"
        title="We are here between visits too"
        description="Support answers booking, payment and verification questions. For anything clinical, please speak to your doctor."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6">
            <span className="flex size-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
              <ShieldAlert className="size-5" />
            </span>
            <h2 className="mt-4 font-sans text-base font-semibold">Medical emergency</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Do not wait for a reply here. Call the national emergency service right away.
            </p>
            <a
              href={`tel:${EMERGENCY_HELPLINE}`}
              className="mt-3 inline-block font-heading text-3xl font-semibold text-destructive"
            >
              {EMERGENCY_HELPLINE}
            </a>
          </div>

          <div className="rounded-2xl border bg-card p-6">
            <h2 className="font-sans text-base font-semibold">Support hotline</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" />
                <a href={`tel:${SUPPORT_HOTLINE.replace(/\s|-/g, "")}`} className="hover:text-primary">
                  {SUPPORT_HOTLINE}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-primary">
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                Saturday to Thursday, 9:00 AM to 9:00 PM
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                Level 4, House 27, Road 11, Banani, Dhaka 1213
              </li>
            </ul>
          </div>

          <div className="overflow-hidden rounded-2xl border bg-card">
            <iframe
              title="CareSync office location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=90.3950%2C23.7890%2C90.4150%2C23.8020&layer=mapnik&marker=23.7955%2C90.4050"
              className="h-64 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  )
}
