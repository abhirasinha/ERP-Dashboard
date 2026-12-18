# MARGUS Coaching Institute Management Portal

Full-stack MERN application for managing a coaching institute with role-based portals for Admin, Faculty, and Students.

## Features

- 🎓 **Public Website** — Courses, faculty, admission info
- 👨‍💼 **Admin Portal** — Manage users, courses, batches, admissions, fees, attendance, leaves, salaries
- 👨‍🏫 **Faculty Portal** — Batches, classes, assignments, doubts, leaves, salary
- 🎒 **Student Portal** — Courses, schedule, materials, tests, geofenced attendance, fees
- 🔐 **JWT Auth** — Secure cookies + role-based access control
- 📍 **Geofencing** — GPS-based check-in/out with server validation
- 💳 **Razorpay** — Online payment integration
- 📊 **Dashboards** — Real-time metrics per role
- 📝 **Audit Logs** — Traceability of important actions

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, Razorpay, Helmet
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Recharts, Lucide Icons

## Quick Setup

### 1. Prerequisites
- Node.js 18+
- MongoDB 6+ (running locally or Atlas URI)
- Razorpay account (for payment features — optional for testing)

### 2. Backend Setup

```bash
cd backend
npm install
cp .env .env.local  # (edit credentials if needed)
npm run seed        # creates demo users + sample courses
npm run dev         # starts on http://localhost:5000

## Render Deployment

The backend connects only through `MONGODB_URI` and explicitly selects the existing
`MargusDB` database. Do not use a localhost URI or commit Atlas credentials.

### Backend service

- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Environment variables:
  - `NODE_ENV=production`
  - `MONGODB_URI=mongodb+srv://abhirajsinha356_db_user:<db_password>@cluster0.kbu2ibw.mongodb.net/MargusDB?retryWrites=true&w=majority`
  - `JWT_SECRET=<long-random-secret>`
  - `CLIENT_URL=https://<frontend-service>.onrender.com`

The Atlas URI uses the existing `cluster0.kbu2ibw.mongodb.net` cluster and
`MargusDB` database. Replace `<db_password>` with the actual database-user
password, then set the complete URI in the Render dashboard. Never commit the
actual password.

### Frontend service

- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Start Command: `npm start`
- Environment variable:
  - `NEXT_PUBLIC_API_URL=https://<backend-service>.onrender.com`

The frontend normalizes this value and appends `/api` when needed. Set
`CLIENT_URL` to the exact frontend URL, including `https://`.