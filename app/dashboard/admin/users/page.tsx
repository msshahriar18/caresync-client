import type { Metadata } from "next"
import { Users } from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { FilterBar } from "@/components/dashboard/filter-bar"
import { EmptyState } from "@/components/shared/empty-state"
import { StatusBadge } from "@/components/shared/status-badge"
import { UserAvatar } from "@/components/shared/user-avatar"
import { getAdminUsers } from "@/lib/api/admin"
import { getCurrentUser } from "@/lib/core/server"
import { formatDate } from "@/lib/formatters"
import { ROLE_LABEL } from "@/lib/types/user"
import { UserActions } from "./_components/user-actions"

export const metadata: Metadata = { title: "Manage Users" }

const FILTERS = [
  {
    name: "role",
    label: "All roles",
    options: [
      { value: "patient", label: "Patient" },
      { value: "operator", label: "Doctor" },
      { value: "admin", label: "Admin" },
    ],
  },
  {
    name: "status",
    label: "All accounts",
    options: [
      { value: "active", label: "Active" },
      { value: "blocked", label: "Blocked" },
    ],
  },
]

type SearchParams = Promise<{ role?: string; status?: string; search?: string }>

export default async function AdminUsersPage({ searchParams }: { searchParams: SearchParams }) {
  const { role, status, search } = await searchParams

  const query = new URLSearchParams()
  if (role) query.set("role", role)
  if (status) query.set("status", status)
  if (search) query.set("search", search)

  const [users, me] = await Promise.all([getAdminUsers(query.toString()), getCurrentUser()])

  return (
    <div>
      <PageHeader
        title="Manage users"
        description="Change roles or block accounts that break the platform rules."
      />

      <FilterBar
        placeholder="Search by name or email"
        selects={FILTERS}
        initial={{ search, role, status }}
      />

      {users.length === 0 ? (
        <EmptyState icon={Users} title="No users match this filter" />
      ) : (
        <div className="overflow-x-auto rounded-2xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user._id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <UserAvatar src={user.image} name={user.name} className="size-9" />
                      <div className="min-w-0">
                        <p className="font-medium">{user.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{ROLE_LABEL[user.role] ?? user.role}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDate(user.createdAt)}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={user.isBlocked ? "blocked" : "active"} />
                  </TableCell>
                  <TableCell className="text-right">
                    <UserActions user={user} isSelf={user._id === me?.id} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
