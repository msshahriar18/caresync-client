"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2 } from "lucide-react"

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
import { Field } from "@/components/shared/field"
import { MultiImageUpload } from "@/components/shared/multi-image-upload"
import { saveDoctorProfile } from "@/lib/actions/doctors"
import { notify } from "@/lib/notify"
import type { Department, DoctorProfile } from "@/lib/types/doctor"

type Errors = Record<string, string>

export function DoctorProfileForm({
  profile,
  departments,
  doctorName,
}: {
  profile: DoctorProfile | null
  departments: Department[]
  doctorName: string
}) {
  const router = useRouter()

  const [form, setForm] = useState({
    name: profile?.name || doctorName,
    department: profile?.department || departments[0]?.name || "",
    specialization: profile?.specialization || "",
    degrees: profile?.degrees || "",
    bmdcNumber: profile?.bmdcNumber || "",
    experienceYears: profile?.experienceYears ? String(profile.experienceYears) : "",
    consultationFee: profile?.consultationFee ? String(profile.consultationFee) : "",
    clinicName: profile?.clinicName || "",
    city: profile?.city || "",
    address: profile?.address || "",
    about: profile?.about || "",
  })
  const [licenseDocs, setLicenseDocs] = useState<string[]>(profile?.licenseDocs || [])
  const [uploading, setUploading] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [saving, setSaving] = useState(false)

  const update =
    (key: keyof typeof form) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const validate = () => {
    const next: Errors = {}
    if (form.name.trim().length < 3) next.name = "Write the name patients will see"
    if (!form.department) next.department = "Choose a department"
    if (form.specialization.trim().length < 3) next.specialization = "Specialization is required"
    if (form.degrees.trim().length < 2) next.degrees = "For example MBBS, FCPS (Medicine)"
    if (!/^[A-Za-z0-9-]{4,20}$/.test(form.bmdcNumber.trim())) {
      next.bmdcNumber = "Use the number printed on your BMDC certificate"
    }
    const years = Number(form.experienceYears)
    if (!Number.isInteger(years) || years < 0 || years > 60) {
      next.experienceYears = "Years must be between 0 and 60"
    }
    const fee = Number(form.consultationFee)
    if (!Number.isFinite(fee) || fee < 100 || fee > 50000) {
      next.consultationFee = "Fee must be between 100 and 50000 BDT"
    }
    if (form.clinicName.trim().length < 3) next.clinicName = "Clinic or hospital name is required"
    if (!form.city.trim()) next.city = "City is required"
    if (form.about.trim().length < 30) next.about = "Write at least 30 characters about your work"
    if (licenseDocs.length === 0) next.licenseDocs = "Upload at least one licence document"
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) return

    setSaving(true)
    const result = await saveDoctorProfile({
      name: form.name.trim(),
      department: form.department,
      specialization: form.specialization.trim(),
      degrees: form.degrees.trim(),
      bmdcNumber: form.bmdcNumber.trim(),
      experienceYears: Number(form.experienceYears),
      consultationFee: Number(form.consultationFee),
      clinicName: form.clinicName.trim(),
      city: form.city.trim(),
      address: form.address.trim(),
      about: form.about.trim(),
      licenseDocs,
    })
    setSaving(false)

    if (!result.ok) {
      notify.error("Could not save your profile", result.message)
      return
    }

    notify.success(
      profile ? "Profile updated" : "Profile submitted",
      "An admin will check your documents before your profile goes live."
    )
    router.refresh()
  }

  const departmentItems = departments.map((item) => ({ value: item.name, label: item.name }))

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <section className="rounded-2xl border bg-card p-6">
        <h2 className="font-sans text-base font-semibold">Professional details</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field label="Display name" htmlFor="name" error={errors.name} required>
            <Input
              id="name"
              value={form.name}
              onChange={update("name")}
              placeholder="Dr. Tanvir Ahmed"
              className="h-11"
            />
          </Field>

          <Field label="Department" error={errors.department} required>
            <Select
              value={form.department}
              items={departmentItems}
              onValueChange={(value) => setForm({ ...form, department: String(value) })}
            >
              <SelectTrigger className="h-11 w-full" aria-label="Department">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {departmentItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field
            label="Specialization"
            htmlFor="specialization"
            error={errors.specialization}
            required
          >
            <Input
              id="specialization"
              value={form.specialization}
              onChange={update("specialization")}
              placeholder="Interventional Cardiologist"
              className="h-11"
            />
          </Field>

          <Field label="Degrees" htmlFor="degrees" error={errors.degrees} required>
            <Input
              id="degrees"
              value={form.degrees}
              onChange={update("degrees")}
              placeholder="MBBS, FCPS (Medicine)"
              className="h-11"
            />
          </Field>

          <Field
            label="BMDC registration number"
            htmlFor="bmdcNumber"
            error={errors.bmdcNumber}
            required
          >
            <Input
              id="bmdcNumber"
              value={form.bmdcNumber}
              onChange={update("bmdcNumber")}
              placeholder="A-48213"
              className="h-11"
            />
          </Field>

          <Field
            label="Years of experience"
            htmlFor="experienceYears"
            error={errors.experienceYears}
            required
          >
            <Input
              id="experienceYears"
              type="number"
              min={0}
              max={60}
              value={form.experienceYears}
              onChange={update("experienceYears")}
              className="h-11"
            />
          </Field>
        </div>
      </section>

      <section className="rounded-2xl border bg-card p-6">
        <h2 className="font-sans text-base font-semibold">Chamber and fee</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field
            label="Default consultation fee (BDT)"
            htmlFor="consultationFee"
            error={errors.consultationFee}
            hint="You can set a different fee on each slot"
            required
          >
            <Input
              id="consultationFee"
              type="number"
              min={100}
              value={form.consultationFee}
              onChange={update("consultationFee")}
              className="h-11"
            />
          </Field>

          <Field label="Clinic or hospital" htmlFor="clinicName" error={errors.clinicName} required>
            <Input
              id="clinicName"
              value={form.clinicName}
              onChange={update("clinicName")}
              placeholder="Labaid Cardiac Hospital"
              className="h-11"
            />
          </Field>

          <Field label="City" htmlFor="city" error={errors.city} required>
            <Input
              id="city"
              value={form.city}
              onChange={update("city")}
              placeholder="Dhaka"
              className="h-11"
            />
          </Field>

          <Field label="Chamber address" htmlFor="address">
            <Input
              id="address"
              value={form.address}
              onChange={update("address")}
              placeholder="House 1, Road 4, Dhanmondi"
              className="h-11"
            />
          </Field>

          <Field
            label="About your practice"
            htmlFor="about"
            error={errors.about}
            hint={`${form.about.length}/800`}
            required
            className="sm:col-span-2"
          >
            <Textarea
              id="about"
              rows={5}
              maxLength={800}
              value={form.about}
              onChange={update("about")}
              placeholder="What you treat, the procedures you do and how you follow patients up."
            />
          </Field>
        </div>
      </section>

      <section className="rounded-2xl border bg-card p-6">
        <h2 className="font-sans text-base font-semibold">Licence documents</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload a clear photo of your BMDC certificate. Only the admin sees these files.
        </p>
        <div className="mt-4">
          <MultiImageUpload
            value={licenseDocs}
            onChange={setLicenseDocs}
            max={4}
            invalid={Boolean(errors.licenseDocs)}
            onUploadingChange={setUploading}
          />
        </div>
        {errors.licenseDocs ? (
          <p className="mt-2 text-xs font-medium text-destructive">{errors.licenseDocs}</p>
        ) : null}
      </section>

      <div className="flex justify-end">
        <Button type="submit" disabled={saving || uploading} className="h-11 px-6">
          {saving ? <Loader2 className="animate-spin" /> : null}
          {profile ? "Save changes" : "Submit for verification"}
        </Button>
      </div>
    </form>
  )
}
