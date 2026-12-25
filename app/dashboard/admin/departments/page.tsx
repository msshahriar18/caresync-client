import type { Metadata } from "next"
import { PageHeader } from "@/components/dashboard/page-header"
import { getAdminDepartments } from "@/lib/api/admin"
import { DepartmentManager } from "./_components/department-manager"

export const metadata: Metadata = { title: "Departments" }

export default async function AdminDepartmentsPage() {
  const departments = await getAdminDepartments()

  return (
    <div>
      <PageHeader
        title="Departments"
        description="The specialties patients browse and doctors choose from."
      />
      <DepartmentManager departments={departments} />
    </div>
  )
}
