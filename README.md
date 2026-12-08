# MediSlot — Clinic Appointment Booking System

CHARUSAT · CSPIT / DEPSTAR · ITUE301 · Open-Book Practical Examination · Set B

Student: **[Name]** · Roll number: **[ROLL-NUMBER]** · Batch: **[BATCH]**

MediSlot is a beginner-friendly MERN appointment booking system with JWT authentication, role-aware routing, MongoDB persistence, doctor caching, appointment conflict protection, and an asynchronous reminder event.

## Run locally

1. Install MongoDB Community Server and start it.
2. Copy `backend/.env.example` to `backend/.env` and set a long `JWT_SECRET`.
3. Run `npm run install:all` from the root.
4. Seed data: `npm run seed --prefix backend`.
5. Start API: `npm run dev --prefix backend`.
6. Start frontend: `npm run dev --prefix frontend`.

Development accounts are printed by the seed script. Default seed password is `MediSlot123!` unless `SEED_PASSWORD` is set.

## API

`POST /api/v1/auth/register`, `POST /api/v1/auth/login`, `GET /api/v1/doctors`, `PATCH /api/v1/doctors/:id`, `POST /api/v1/appointments`, `GET /api/v1/appointments/my`, `PATCH /api/v1/appointments/:id/cancel`, and `PATCH /api/v1/appointments/:id/status`.

The API is Richardson Maturity Model Level 2: resource-oriented endpoints, HTTP methods, and meaningful status codes. It does not reach Level 3 because it has no HATEOAS controls.

## Architecture and business rules

Patients can book, view, filter, cancel booked appointments, and rebook released slots. Doctors are seeded accounts and can advance status through booked → checked-in → in-consultation → completed. Server-side fee calculation ignores client fees. Appointment dates are normalized to UTC midnight, with an application clash check and partial unique active-slot index.

`node-cache` uses `doctors:all` with a 60-second TTL and X-Cache HIT/MISS headers. Availability updates invalidate the cache. An EventEmitter emits `appointment-booked`; the listener simulates a two-second reminder without delaying the HTTP response.

## Build evidence

| Build configuration | Main JS | Gzip | Evidence |
|---|---:|---:|---|
| Before lazy loading | Not run | Not run | `evidence/build-before-lazy.txt` |
| After lazy loading | 269.43 kB | 85.61 kB | `evidence/build-after-lazy.txt` |

The lazy build also emits a separate `DoctorPanel-bmqAF4rx.js` chunk (1.05 kB, 0.41 kB gzip). Initial main-bundle size is different from total application JavaScript because the lazy chunk is downloaded only when the doctor route is opened.

## Evidence and testing

MongoDB is required for genuine API evidence. The `evidence/` folder is reserved for measured build, cache, event, and browser artifacts; no fabricated measurements are included. Run `npm run build --prefix frontend` to create the production build and verify the lazy DoctorPanel chunk. Browser evidence can be captured in Chrome DevTools with Slow 3G and disabled cache.

Scaling: local node-cache becomes inconsistent across three backend instances, so use shared Redis and coordinated invalidation. In-process EventEmitter is neither durable nor shared, so use BullMQ with Redis. MongoDB active-slot uniqueness prevents races across instances. Keep API instances stateless with shared persistence, cache, job infrastructure, and JWT configuration.

## Known limitations

MongoDB and screenshot evidence require a local environment. Doctor status updates are intentionally a compact examination panel; a production system would associate a doctor user with a Doctor document and restrict appointments by ownership.

# itue301-exam-24CS014-B

