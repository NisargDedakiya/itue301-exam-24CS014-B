# Architecture

The frontend is a Vite React single-page application. `AuthContext` owns the session, `ProtectedRoute` enforces access, and `services/api.js` provides one fetch wrapper. `DoctorPanel` is lazy-loaded with React.lazy/Suspense.

The backend is an Express API layered as routes → middleware → controllers → Mongoose models. The global logger runs before JSON parsing; authentication and role middleware guard protected resources; validation runs before appointment queries; the not-found and error handlers are registered last.

MongoDB stores User, Doctor and Appointment collections. A Doctor has an optional unique `userId` association, and Appointment references both the patient User and Doctor. Booking validates the request, checks availability, checks active conflicts, calculates the fee, writes the document, then emits a reminder event.

Doctor reads use `doctors:all` in node-cache. Availability updates invalidate the key. EventEmitter is used only for the local simulated reminder; a durable queue is recommended for multiple instances.
