import Link from "next/link"
import { UserX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/empty-state"

export default function DoctorNotFound() {
  return (
    <div className="container-page py-20">
      <EmptyState
        icon={UserX}
        title="This doctor is not available"
        description="The profile may have been removed, suspended or is still waiting for admin approval."
        action={
          <Button render={<Link href="/doctors" />} nativeButton={false} className="h-11 px-6">
            Browse all specialists
          </Button>
        }
      />
    </div>
  )
}
