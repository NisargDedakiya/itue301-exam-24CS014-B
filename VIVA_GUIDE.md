# MediSlot viva guide

- React components are reusable UI functions; props pass data, state stores changing data, and conditional rendering shows UI only when a condition is true.
- `useState` manages local values; `useEffect` runs data loading after render; Context shares authentication without prop drilling.
- `ProtectedRoute` redirects missing tokens and blocks non-doctors from `/doctor`.
- `React.lazy` and `Suspense` split DoctorPanel into a separate chunk loaded only when needed.
- The API is RESTful: resources use HTTP methods and status codes. Express middleware runs in a pipeline.
- JWT authenticates identity; `authorize` handles role authorization. bcrypt hashes passwords with a salt.
- Mongoose schemas validate documents; compound and partial unique indexes protect active doctor/time slots. `populate()` joins doctor display fields.
- Payable fee is derived during rendering so it cannot become stale state.
- UTC-midnight normalization makes a calendar date stable across server time zones.
- A `findOne` clash check alone can race; the database unique index is the final guard.
- Cache TTL expires doctor data; updates invalidate the key. EventEmitter is in-process and asynchronous listener delay does not block the response.
- For multiple instances, Redis and BullMQ provide shared cache and durable jobs. Level 2 Richardson maturity means resources, methods, and status codes without HATEOAS.

