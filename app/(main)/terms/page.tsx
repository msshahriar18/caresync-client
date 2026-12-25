import type { Metadata } from "next"
import { PolicyPage } from "@/components/shared/policy-page"

export const metadata: Metadata = { title: "Terms of Service" }

export default function TermsPage() {
  return (
    <PolicyPage title="Terms of Service" updated="December 2026">
      <p>
        CareSync is a booking platform. We connect patients with registered doctors and clinics. We
        do not practise medicine, and nothing on this site is a diagnosis or a treatment plan.
      </p>

      <h2>Using the platform</h2>
      <ul>
        <li>One account per person, with real details.</li>
        <li>Doctor accounts must upload a valid BMDC registration and licence documents.</li>
        <li>Admin accounts are created internally and never through public sign up.</li>
      </ul>

      <h2>Appointments and payments</h2>
      <p>
        A slot is held for twenty minutes while you pay. An appointment is confirmed only after our
        server verifies the payment with the gateway. You can cancel a pending or confirmed
        appointment until the doctor starts the consultation.
      </p>

      <h2>Doctor responsibilities</h2>
      <p>
        Doctors are responsible for keeping their schedule accurate, attending the slots they
        publish, and for every clinical decision, prescription and note they issue.
      </p>

      <h2>Suspension</h2>
      <p>
        We can suspend a doctor profile or block an account that posts false information, misses
        published slots repeatedly or abuses other users.
      </p>

      <h2>Emergencies</h2>
      <p>
        CareSync is not an emergency service. In an emergency call 999 or go to the nearest
        hospital.
      </p>
    </PolicyPage>
  )
}
