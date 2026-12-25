import { CalendarCheck, ShieldCheck, Stethoscope } from "lucide-react"
import { Logo } from "@/components/shared/logo"

const POINTS = [
  { icon: ShieldCheck, text: "Every doctor is checked against their BMDC registration" },
  { icon: CalendarCheck, text: "Slots are held the moment your payment is verified" },
  { icon: Stethoscope, text: "Join in person or online, whichever suits you" },
]

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-4 py-6 sm:px-10">
        <Logo />
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>

      <div className="relative hidden overflow-hidden bg-[#0b2b36] lg:block">
        <div className="absolute -top-24 -right-20 size-96 rounded-full bg-primary/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-16 size-96 rounded-full bg-mint/20 blur-3xl" />

        <div className="relative flex h-full flex-col justify-end p-12 text-white">
          <p className="font-heading text-3xl leading-snug">
            Care that starts with a <span className="text-mint">confirmed slot.</span>
          </p>
          <p className="mt-3 max-w-sm text-sm text-white/70">
            No more calling five chambers to find out who is free. Search, check the time, pay and
            get your appointment in one place.
          </p>

          <ul className="mt-8 space-y-3">
            {POINTS.map((point) => (
              <li key={point.text} className="flex items-start gap-3 text-sm text-white/80">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-mint">
                  <point.icon className="size-4" />
                </span>
                {point.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
