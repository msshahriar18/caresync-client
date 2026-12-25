import { requireRole } from "@/lib/core/server"

export default async function OperatorLayout({ children }: { children: React.ReactNode }) {
  await requireRole("operator")
  return <>{children}</>
}
