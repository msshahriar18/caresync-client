import Link from "next/link"
import { Mail, MapPin, Phone, ShieldAlert } from "lucide-react"
import { FacebookIcon, LinkedinIcon, XIcon, YoutubeIcon } from "@/components/shared/social-icons"
import { Logo } from "@/components/shared/logo"
import { EMERGENCY_HELPLINE, SUPPORT_EMAIL, SUPPORT_HOTLINE } from "@/lib/constants"

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Find Specialists", href: "/doctors" },
  { label: "Clinics & Departments", href: "/departments" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "AI Health Assistant", href: "/ai-assistant" },
]

const COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Sign In", href: "/sign-in" },
  { label: "Join as a Doctor", href: "/sign-up" },
]

const SOCIALS = [
  { label: "X", href: "https://x.com", icon: XIcon },
  { label: "Facebook", href: "https://facebook.com", icon: FacebookIcon },
  { label: "LinkedIn", href: "https://linkedin.com", icon: LinkedinIcon },
  { label: "YouTube", href: "https://youtube.com", icon: YoutubeIcon },
]

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-[#0b2b36] text-white/75">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            CareSync connects patients with verified specialists, clinics and diagnostic centres
            across Bangladesh, with real consultation slots and secure payment.
          </p>
          <div className="mt-5 flex gap-2">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="flex size-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-mint hover:text-mint"
              >
                <social.icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-sans text-sm font-semibold tracking-wide text-white uppercase">
            Platform
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-mint">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-sm font-semibold tracking-wide text-white uppercase">
            Company
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {COMPANY_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-mint">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-sm font-semibold tracking-wide text-white uppercase">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-mint" />
              Level 4, House 27, Road 11, Banani, Dhaka 1213
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0 text-mint" />
              <a href={`tel:${SUPPORT_HOTLINE.replace(/\s|-/g, "")}`} className="hover:text-mint">
                {SUPPORT_HOTLINE}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-mint" />
              <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-mint">
                {SUPPORT_EMAIL}
              </a>
            </li>
            <li className="flex gap-2.5 font-medium text-white">
              <ShieldAlert className="mt-0.5 size-4 shrink-0 text-destructive" />
              Emergency: {EMERGENCY_HELPLINE}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-5 text-xs">
          <p className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 leading-relaxed">
            Health disclaimer: CareSync is a booking platform, not a medical provider. Information
            on this site, including answers from the AI Health Assistant, is for general guidance
            only and never replaces advice from a registered doctor. In an emergency call{" "}
            {EMERGENCY_HELPLINE} straight away.
          </p>
          <div className="mt-4 flex flex-col items-center justify-between gap-2 sm:flex-row">
            <p>&copy; {new Date().getFullYear()} CareSync. All rights reserved.</p>
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-mint">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-mint">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
