# MediSlot — Clinic Appointment Booking System

MediSlot is a full-stack healthcare appointment management platform. Patients can create accounts, book and track visits, filter their history and cancel eligible bookings. Doctors can manage availability and progress appointments through their clinical workflow.

## Features

- Public clinic website with homepage, departments, services, doctor directory and contact routes.
- Admin Command Center with protected clinic operations APIs and responsive management shell.
- React and Vite single-page frontend with protected role-aware routes.
- JWT authentication with bcrypt password hashing and patient-only public registration.
- MongoDB persistence with validation, timestamps, indexes and active-slot uniqueness.
- Server-authoritative consultation fees: video visits cost 80% of the in-person fee.
- Doctor availability cache with HIT/MISS headers and invalidation.
- Non-blocking appointment reminder event using Node.js EventEmitter.
- Functional doctor dashboard with availability toggle, search, filters and status actions.

## Technology stack

React, Vite, React Router, Context API, JavaScript, CSS, Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, node-cache and dotenv.

## Local setup

Prerequisites: Node.js 20+, MongoDB Community Server or MongoDB Atlas.

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
npm run install:all
npm run seed --prefix backend
npm start --prefix backend
npm run dev --prefix frontend
```

Frontend runs at `http://localhost:5173` and the API at `http://localhost:5000`.

Set `MONGO_URI`, `JWT_SECRET`, and optionally `SEED_PASSWORD` in `backend/.env`. Set `VITE_API_URL` in `frontend/.env`. Never commit real `.env` files.

## Development accounts

The idempotent seed command creates two patient accounts and one doctor account using example.com addresses. The default local password is `MediSlot123!`; set `SEED_PASSWORD` before seeding to use another password. The doctor account is associated with the seeded Dr. Aditi Shah profile. Existing appointments are preserved.

## API summary

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/v1/auth/register` | Public |
| POST | `/api/v1/auth/login` | Public |
| GET | `/api/v1/doctors` | Public |
| GET | `/api/v1/doctors/me` | Doctor |
| PATCH | `/api/v1/doctors/me` | Doctor |
| PATCH | `/api/v1/doctors/:id` | Owning doctor |
| POST | `/api/v1/appointments` | Patient |
| GET | `/api/v1/appointments/my` | Patient |
| GET | `/api/v1/appointments/doctor` | Doctor |
| PATCH | `/api/v1/appointments/:id/cancel` | Owning patient |
| PATCH | `/api/v1/appointments/:id/status` | Assigned doctor |

Public routes include `/`, `/about`, `/services`, `/departments`, `/doctors`, `/contact` and `/login`. Authenticated routes include `/dashboard`, `/book`, `/my-appointments`, `/doctor` and `/profile`.

Admin routes include `/admin`, `/admin/appointments`, `/admin/doctors`, `/admin/patients`, `/admin/departments`, `/admin/schedule`, `/admin/analytics`, `/admin/reports`, `/admin/audit-logs`, `/admin/settings` and `/admin/profile`. Provision the first administrator with `npm run create-admin --prefix backend`; public registration can never create an admin.

## V4 Admin Command Center

MediSlot V4 adds a protected clinic operations portal for real MongoDB-backed summaries, appointments, doctors, patients, departments, clinic settings and append-oriented audit logs. Admin access is provisioned out of band with `backend/scripts/createAdmin.js`; credentials are never stored in source control or public registration flows. See `docs/V4_ADMIN_IMPLEMENTATION_REPORT.md` for verified scope and remaining hardening work.

## Architecture and security

The frontend calls a reusable API service and stores only safe authentication metadata in localStorage for this development application. The backend verifies a one-hour JWT on protected routes, applies role authorization, validates request data before database queries and returns safe error messages. Doctor records now have a `userId` association; availability and appointment status operations are restricted to the owning/assigned doctor.

Appointment dates are normalized to UTC midnight while preserving the Indian clinic calendar date. A normal clash query provides a fast user-facing conflict response, while the MongoDB partial unique index on active statuses is the concurrency safeguard. Cancelled records remain stored and release their slot.

## Performance and background work

Doctor lists use the `doctors:all` node-cache key with a 60-second TTL. Updating a doctor invalidates this key. `React.lazy` keeps the doctor dashboard in a separate chunk. Appointment creation emits `appointment-booked`; the listener logs a simulated two-second reminder without delaying the HTTP response.

Genuine historical build/smoke evidence is retained in `docs/performance/` and `docs/testing/`. No unexecuted measurements are presented as passed.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [API](docs/API.md)
- [Database](docs/DATABASE.md)
- [Security](docs/SECURITY.md)
- [Performance](docs/PERFORMANCE.md)
- [Testing](docs/TESTING.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Final audit report](docs/FINAL_AUDIT_REPORT.md)

## Testing and build

```powershell
npm run build --prefix frontend
node --check backend/server.js
```

There is genuine smoke evidence from local MongoDB in `docs/testing/api-smoke-test.txt`. Full automated test coverage remains a roadmap item; see `docs/TESTING.md` for the verified checks and environment-dependent checks.

Doctor login and lazy-loading verification is documented in [docs/DOCTOR_LOGIN_AND_LAZY_LOADING_VERIFICATION.md](docs/DOCTOR_LOGIN_AND_LAZY_LOADING_VERIFICATION.md).

## Readiness and limitations

MediSlot is development- and portfolio-ready. It is not represented as production-ready for real healthcare use: deployment needs HTTPS, managed secrets, audited privacy controls, centralized logs, monitoring, backups, rate limiting and applicable healthcare compliance review. The reminder system is intentionally an in-process simulation and does not send SMS.

### Admin navigation reliability

Admin nested routes are keyed by pathname so Doctors, Departments and other command-center sections remount and refetch their data correctly during client-side navigation. A production build verification is part of the release workflow.

