# Security

- Passwords are hashed with bcrypt (10 rounds) and never returned.
- Public registration always creates `patient`; client role fields are ignored.
- JWTs contain user ID and role and expire after one hour.
- Resource ownership is enforced for patient cancellation and doctor availability/status actions.
- Appointment input is validated before database queries; fees, patient identity and status are server-controlled.
- MongoDB uniqueness protects active appointment slots under concurrency.
- Secrets are loaded from environment variables and excluded by `.gitignore`.

Known limitations: localStorage is used for the development session, CORS is currently permissive for local development, there is no rate limiter, and the reminder is in-process. Production deployment should use secure cookies or a hardened token strategy, restricted CORS, managed secrets, rate limiting, structured logging, monitoring and a privacy/compliance review. Security issues should be reported privately to the repository owner rather than disclosed with patient data.
