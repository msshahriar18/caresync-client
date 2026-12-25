import type { Metadata } from "next"
import { ProfileForm } from "@/components/dashboard/profile-form"
import { PageHeader } from "@/components/dashboard/page-header"
import { getMyProfile } from "@/lib/api/users"

// the page reads the session, so it is never a static page
export const dynamic = "force-dynamic"


export const metadata: Metadata = { title: "My Profile" }

export default async function ProfilePage() {
  const profile = await getMyProfile()

  return (
    <div className="container-page max-w-5xl py-12 sm:py-16">
      <PageHeader
        title="My profile"
        description="Update the details doctors and the support team see when you book."
      />
      <ProfileForm profile={profile} />
    </div>
  )
}
