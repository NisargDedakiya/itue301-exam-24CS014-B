# Database

Collections are explicitly named `User`, `Doctor` and `Appointment`. All schemas use timestamps.

`User` stores name, normalized email, bcrypt hash, phone and role. `Doctor` stores the public profile plus `userId` for secure ownership. `Appointment` references patient and doctor, stores a UTC-midnight date, time slot, visit type, authoritative fee and lifecycle status.

Indexes include doctor/date/slot lookup, patient/date history, appointment number uniqueness and a partial unique active-slot index for `booked`, `checked-in`, `in-consultation` and `completed`. Cancelled appointments are excluded from the partial unique constraint and therefore release their slot.
