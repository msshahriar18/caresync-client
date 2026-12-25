import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { UserMenu } from "@/components/layout/user-menu"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { requireUser } from "@/lib/core/server"
import type { UserRole } from "@/lib/types/user"

// every page below reads the session, so none of them can be static
export const dynamic = "force-dynamic"


export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser()

  const sidebarUser = {
    name: user.name,
    email: user.email,
    image: user.image,
    role: user.role as UserRole,
  }

  return (
    <SidebarProvider>
      <DashboardSidebar user={sidebarUser} />
      <SidebarInset className="min-w-0 bg-background">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b bg-background/90 px-4 backdrop-blur sm:px-6">
          <SidebarTrigger className="size-9" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <UserMenu user={sidebarUser} />
          </div>
        </header>
        <div className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
