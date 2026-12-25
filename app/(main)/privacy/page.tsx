import type { Metadata } from "next"
import { PolicyPage } from "@/components/shared/policy-page"

export const metadata: Metadata = { title: "Privacy Policy" }

export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy Policy" updated="December 2026">
      <p>
        CareSync collects only what a booking needs: your name, email, phone number, the symptom
        note you write for the doctor and the record of your payments. We do not sell this
        information and we do not share it with anyone outside the consultation.
      </p>

      <h2>What the doctor can see</h2>
      <p>
        A doctor can see your name, photo, phone number and the symptom note for appointments you
        booked with them. They cannot see your payment details or your visits to other doctors.
      </p>

      <h2>Payments</h2>
      <p>
        Card and mobile banking details are entered on the SSLCommerz gateway, never on CareSync.
        We store only the transaction id, the amount, the status and the time of payment.
      </p>

      <h2>The AI Health Assistant</h2>
      <p>
        What you type into the assistant is sent to the AI provider to generate a reply and to
        suggest a department. Please do not include your national id number, card details or any
        information you would not share with a receptionist.
      </p>

      <h2>Keeping your account safe</h2>
      <ul>
        <li>Passwords are stored hashed, never in plain text.</li>
        <li>Each request to our api is checked with a short lived token.</li>
        <li>An admin can block an account, which ends every active session for it.</li>
      </ul>

      <h2>Your choices</h2>
      <p>
        You can update your profile at any time, and you can write to support to ask for your
        account and its records to be removed.
      </p>
    </PolicyPage>
  )
}
