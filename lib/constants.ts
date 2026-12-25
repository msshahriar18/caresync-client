import {
  Baby,
  Bone,
  Brain,
  Ear,
  Flower2,
  HeartPulse,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from "lucide-react"

// the department list lives in the database, this only maps it to an icon
export const DEPARTMENT_ICONS: Record<string, LucideIcon> = {
  HeartPulse,
  Brain,
  Baby,
  Sparkles,
  Bone,
  Stethoscope,
  Flower2,
  Ear,
}

export const departmentIcon = (name?: string) => DEPARTMENT_ICONS[name || ""] || Stethoscope

export const departmentHref = (name: string) =>
  `/doctors?department=${encodeURIComponent(name)}`

export const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "fee_asc", label: "Fee: Low to High" },
  { value: "fee_desc", label: "Fee: High to Low" },
  { value: "rating_desc", label: "Top Rated" },
  { value: "experience_desc", label: "Most Experienced" },
]

export const CONSULTATION_MODES = [
  { value: "in-person", label: "In-Person" },
  { value: "online", label: "Online" },
]

export const EMERGENCY_HELPLINE = "999"
export const SUPPORT_HOTLINE = "+880 1700-000000"
export const SUPPORT_EMAIL = "support@caresync.com"

export const AI_DISCLAIMER =
  "This guidance is informational only and does not replace professional medical advice."

export const AI_QUICK_QUESTIONS = [
  "I have had a headache for three days",
  "My child has fever and a cough",
  "My knee hurts when I climb stairs",
  "I get chest tightness after walking",
]
