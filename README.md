# CareSync — Client

Next.js front end for **CareSync**, a telehealth and specialist care booking platform for
Bangladesh. Patients search verified doctors, book a real consultation slot, pay through
SSLCommerz and keep their prescriptions in one place. Doctors publish their chamber hours and run
their patient queue. Admins verify doctor licences and watch the platform numbers.

**Live site:** https://caresync-client-gold.vercel.app
**Live API:** https://caresync-server-sigma.vercel.app
**Server repository:** https://github.com/msshahriar18/caresync-server

## Test credentials

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@caresync.com | Admin@1234 |
| Doctor | tanvir.cardio@caresync.com | Doctor@1234 |
| Patient | patient@caresync.com | Patient@1234 |

The doctor and patient accounts come from the server seed script. The admin account is created
through normal sign up and then promoted with `npm run make-admin`.

## Key features

- **Three roles** — patient, doctor (operator) and admin, each with its own dashboard and its own
  server side guard, so changing the url does not open another role's pages.
- **Verified doctors only** — a doctor uploads BMDC registration and licence documents, and an
  admin approves them before the profile appears in search.
- **Real slots** — doctors publish their own time slots, overlapping times are rejected and a slot
  is held for twenty minutes while the patient pays.
- **SSLCommerz payment** — the appointment is confirmed only after the server validates the payment
  with the gateway, never from the browser redirect.
- **AI Health Assistant** — describe symptoms, get one recommended department, three verified
  specialists and a safety disclaimer on every answer.
- **Prescriptions and receipts** — doctors write prescriptions in the queue, patients download them
  and their payment receipts as PDF.
- **Search that scales** — department, city and fee filters with sorting and server side
  pagination, all kept in the url so a reload shows the same results.
- **Dark mode, skeletons and toasts** — no browser alerts anywhere, Sonner style toasts instead.

## Tech stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui (base-nova) · Better Auth with
the MongoDB adapter · Motion · Recharts · jsPDF · Lucide icons · ImgBB uploads

## Local setup

```bash
git clone https://github.com/msshahriar18/caresync-client.git
cd caresync-client
npm install
```

Copy `.env.example` to `.env.local` and fill it in:

- `MONGODB_URI` and `DB_NAME` — the same Atlas database the server uses
- `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL`
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` from Google Cloud Console
- `JWT_SECRET` — must match the server exactly
- `NEXT_PUBLIC_API_BASE_URL` — where the Express server runs
- `IMGBB_API_KEY` for image uploads

```bash
npm run dev
```

The app runs at http://localhost:3000. Start the server from the `caresync-server` repository
first, otherwise the pages that read the api will show an error.

## Project structure

```
app/
  (main)/        public pages, doctor search, booking, ai assistant, payment results
  (auth)/        sign in, sign up
  dashboard/     patient, operator and admin dashboards
  api/           better auth handler and the imgbb upload proxy
components/      ui, layout, home sections, doctor cards, dashboard pieces
lib/
  api/           server side reads from the express api
  actions/       server actions for every mutation
  core/server.ts session, jwt signing, authFetch, protectedMutation, requireRole
  pdf/           receipt and prescription documents
proxy.ts         cookie check for private routes
```
