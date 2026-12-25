"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BadgeCheck,
  CalendarClock,
  CalendarDays,
  ChartColumn,
  Heart,
  Home,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Receipt,
  Settings,
  Stethoscope,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { Logo } from "@/components/shared/logo"
import { UserAvatar } from "@/components/shared/user-avatar"
import { useLogout } from "@/components/layout/user-menu"
import { ROLE_LABEL, type UserRole } from "@/lib/types/user"

type NavItem = { label: string; href: string; icon: LucideIcon }

const NAV_BY_ROLE: Record<UserRole, NavItem[]> = {
  patient: [
    { label: "Overview", href: "/dashboard/patient", icon: LayoutDashboard },
    { label: "My Appointments", href: "/dashboard/patient/appointments", icon: CalendarDays },
    { label: "Payment History", href: "/dashboard/patient/payments", icon: Wallet },
    { label: "Saved Specialists", href: "/dashboard/patient/wishlist", icon: Heart },
  ],
  operator: [
    { label: "Overview", href: "/dashboard/operator", icon: LayoutDashboard },
    { label: "Doctor Profile", href: "/dashboard/operator/profile", icon: Stethoscope },
    { label: "Schedule & Slots", href: "/dashboard/operator/slots", icon: CalendarClock },
    { label: "Patient Queue", href: "/dashboard/operator/queue", icon: Users },
    { label: "Analytics & Earnings", href: "/dashboard/operator/analytics", icon: ChartColumn },
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Doctor Verification", href: "/dashboard/admin/doctors", icon: BadgeCheck },
    { label: "Manage Users", href: "/dashboard/admin/users", icon: Users },
    { label: "Departments", href: "/dashboard/admin/departments", icon: LayoutGrid },
    { label: "All Appointments", href: "/dashboard/admin/appointments", icon: CalendarDays },
    { label: "Transactions", href: "/dashboard/admin/transactions", icon: Receipt },
  ],
}

type SidebarUser = {
  name: string
  email: string
  image?: string | null
  role: UserRole
}

export function DashboardSidebar({ user }: { user: SidebarUser }) {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()
  const logout = useLogout()
  const items = NAV_BY_ROLE[user.role] ?? []

  // the longest matching link wins, so a child page doesn't also light up Overview
  const activeHref = items
    .filter((item) => pathname === item.href || pathname.startsWith(item.href + "/"))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href

  return (
    <Sidebar>
      <SidebarHeader className="px-4 pt-5 pb-3">
        <Logo />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{ROLE_LABEL[user.role]} menu</SidebarGroupLabel>
          <SidebarMenu className="gap-1">
            {items.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  isActive={activeHref === item.href}
                  render={<Link href={item.href} onClick={() => setOpenMobile(false)} />}
                  className="h-10 data-active:bg-primary data-active:text-primary-foreground"
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
            <SidebarMenuItem>
              <SidebarMenuButton
                render={<Link href="/profile" onClick={() => setOpenMobile(false)} />}
                className="h-10"
              >
                <Settings />
                <span>Profile Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarMenu className="gap-1">
            <SidebarMenuItem>
              <SidebarMenuButton render={<Link href="/" />} className="h-10">
                <Home />
                <span>Back to website</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={logout}
                className="h-10 text-destructive hover:text-destructive"
              >
                <LogOut />
                <span>Logout</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-3">
        <div className="flex items-center gap-3 rounded-lg px-1 py-1">
          <UserAvatar src={user.image} name={user.name} className="size-9" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="truncate text-xs text-muted-foreground">{ROLE_LABEL[user.role]}</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
