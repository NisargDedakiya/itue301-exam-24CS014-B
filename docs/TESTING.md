# Testing status

Verified locally:

- Frontend production build succeeds and emits a separate DoctorPanel chunk.
- Backend JavaScript syntax checks pass.
- MongoDB startup, seeding, patient login, doctor listing and video booking were executed.
- A fake client fee was ignored; a ₹500 consultation produced a server fee of ₹400 for video.
- Reminder logs showed start, HTTP 201 completion, then reminder completion.

The genuine smoke record is in `docs/testing/api-smoke-test.txt`. Environment-dependent checks still to automate include concurrent booking races, ownership matrices, token expiry, cache TTL expiry, and React component tests. These are intentionally documented as unverified rather than marked passed.
