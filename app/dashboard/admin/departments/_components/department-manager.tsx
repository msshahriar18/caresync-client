"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Plus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { ConfirmDialog } from "@/components/shared/confirm-dialog"
import { Field } from "@/components/shared/field"
import { createDepartment, deleteDepartment, updateDepartment } from "@/lib/actions/misc"
import { DEPARTMENT_ICONS, departmentIcon } from "@/lib/constants"
import { notify } from "@/lib/notify"
import type { Department } from "@/lib/types/doctor"

const ICON_ITEMS = Object.keys(DEPARTMENT_ICONS).map((name) => ({ value: name, label: name }))

export function DepartmentManager({ departments }: { departments: Department[] }) {
  const router = useRouter()
  const [form, setForm] = useState({ name: "", description: "", icon: "Stethoscope" })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [editing, setEditing] = useState<string>("")
  const [editValue, setEditValue] = useState("")

  const handleCreate = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const next: Record<string, string> = {}
    if (form.name.trim().length < 3) next.name = "Department name is required"
    if (form.description.trim().length < 10) next.description = "Write a short description"
    setErrors(next)
    if (Object.keys(next).length) return

    setSaving(true)
    const result = await createDepartment({
      name: form.name.trim(),
      description: form.description.trim(),
      icon: form.icon,
    })
    setSaving(false)

    if (!result.ok) {
      notify.error("Could not add the department", result.message)
      return
    }
    notify.success("Department added")
    setForm({ name: "", description: "", icon: "Stethoscope" })
    router.refresh()
  }

  const handleUpdate = async (department: Department) => {
    if (editValue.trim().length < 10) {
      notify.error("Description is too short")
      return
    }
    const result = await updateDepartment(department._id, {
      description: editValue.trim(),
      icon: department.icon,
    })
    if (!result.ok) {
      notify.error("Could not update", result.message)
      return
    }
    notify.success("Department updated")
    setEditing("")
    router.refresh()
  }

  const handleDelete = async (department: Department) => {
    const result = await deleteDepartment(department._id)
    if (!result.ok) {
      notify.error("Could not remove", result.message)
      return false
    }
    notify.success("Department removed")
    router.refresh()
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <form onSubmit={handleCreate} noValidate className="h-fit rounded-2xl border bg-card p-6">
        <h2 className="font-sans text-base font-semibold">Add a department</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Doctors pick from this list when they fill in their profile.
        </p>

        <div className="mt-5 grid gap-5">
          <Field label="Name" htmlFor="name" error={errors.name} required>
            <Input
              id="name"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Gastroenterology"
              className="h-11"
            />
          </Field>

          <Field label="Description" htmlFor="description" error={errors.description} required>
            <Textarea
              id="description"
              rows={3}
              maxLength={200}
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
              placeholder="Stomach, liver and digestion problems"
            />
          </Field>

          <Field label="Icon">
            <Select
              value={form.icon}
              items={ICON_ITEMS}
              onValueChange={(value) => setForm({ ...form, icon: String(value) })}
            >
              <SelectTrigger className="h-11 w-full" aria-label="Icon">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ICON_ITEMS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Button type="submit" disabled={saving} className="h-11">
            {saving ? <Loader2 className="animate-spin" /> : <Plus className="size-4" />}
            Add department
          </Button>
        </div>
      </form>

      <div className="grid gap-4 sm:grid-cols-2">
        {departments.map((department) => {
          const Icon = departmentIcon(department.icon)
          return (
            <article key={department._id} className="flex flex-col rounded-2xl border bg-card p-5">
              <div className="flex items-start gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-sans text-sm font-semibold">{department.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {department.doctorCount} {department.doctorCount === 1 ? "doctor" : "doctors"}
                  </p>
                </div>
              </div>

              {editing === department._id ? (
                <div className="mt-3">
                  <Textarea
                    rows={3}
                    maxLength={200}
                    value={editValue}
                    onChange={(event) => setEditValue(event.target.value)}
                    aria-label={`Description for ${department.name}`}
                  />
                  <div className="mt-2 flex gap-2">
                    <Button size="sm" className="h-9" onClick={() => handleUpdate(department)}>
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-9"
                      onClick={() => setEditing("")}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="mt-3 text-sm text-muted-foreground">{department.description}</p>
              )}

              {editing === department._id ? null : (
                <div className="mt-auto flex gap-2 pt-4">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-9"
                    onClick={() => {
                      setEditing(department._id)
                      setEditValue(department.description)
                    }}
                  >
                    Edit
                  </Button>
                  <ConfirmDialog
                    trigger={
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-9 text-destructive"
                        aria-label={`Remove ${department.name}`}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    }
                    title={`Remove ${department.name}?`}
                    description="A department can only be removed while no doctor is listed under it."
                    confirmLabel="Remove"
                    destructive
                    onConfirm={() => handleDelete(department)}
                  />
                </div>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
