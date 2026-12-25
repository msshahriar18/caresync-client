import { requireRole } from "@/lib/core/server"

export default async function PatientLayout({ children }: { children: React.ReactNode }) {
  await requireRole("patient")
  return <>{children}</>
}
