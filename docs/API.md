# API reference

`GET /health` returns a lightweight service health response. All `/api/v1` endpoints return `{ success, message?, data? }` JSON.

Authentication: `POST /auth/register`, `POST /auth/login`.

Doctors: `GET /doctors` is public and returns `X-Cache: HIT|MISS`; `GET /doctors/me` and `PATCH /doctors/me` require the owning doctor; `PATCH /doctors/:id` is ownership-checked.

Appointments: patients use `POST /appointments`, `GET /appointments/my`, `GET /appointments/availability?doctorId=&date=` and `PATCH /appointments/:id/cancel`; doctors use `GET /appointments/doctor` and `PATCH /appointments/:id/status`.

Admin APIs are rooted at `/api/v1/admin` and require a JWT whose role is `admin`: dashboard summary, paginated appointments, appointment details/cancel/reschedule, doctor list/create/detail/update/deactivate, patient list/detail, department list/create/update, audit logs, and clinic settings read/update.

Errors use 400 for invalid input/transitions, 401 for missing or invalid JWTs, 403 for role/ownership failures, 404 for missing records, 409 for duplicate emails or active slots, and 500 for unexpected failures.
