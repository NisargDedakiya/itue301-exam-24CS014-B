# Doctor login and lazy-loading verification

## Diagnosis

The repository already had a secure doctor account and ownership association. `doctor@example.com` is a seeded `User` with role `doctor`, linked to the `Dr. Aditi Shah` `Doctor` record through `Doctor.userId`. The login controller accepts the account, signs a one-hour JWT containing the doctor role, and the frontend redirects doctors to `/doctor`. DoctorPanel is imported only with `lazy(() => import('./pages/DoctorPanel'))` and rendered inside Suspense.

## Verification results

- Doctor login with the seeded development password: HTTP 200.
- Returned role: `doctor`.
- `/api/v1/doctors/me`: returns `Dr. Aditi Shah`.
- `/api/v1/appointments/doctor`: returns only appointments assigned to that Doctor document.
- Wrong doctor password: HTTP 401.
- Patient token calling `/api/v1/appointments/doctor`: HTTP 403.
- Production build: successful.
- Lazy chunk: `dist/assets/DoctorPanel-DX-JeWQU.js`, 3.53 kB (1.26 kB gzip).
- Initial bundle: `dist/assets/index-BBKZmQdx.js`, 311.63 kB (94.39 kB gzip).

The separate chunk is evidence of route-level code splitting. Chrome DevTools Network throttling still requires manual browser capture because the automation surface cannot control the DevTools Network panel itself.

## Local login instructions

1. Start MongoDB.
2. Start the backend with `npm start --prefix backend` after setting `MONGO_URI` and `JWT_SECRET` in `backend/.env`.
3. Ensure seed data exists with `npm run seed --prefix backend`.
4. Start the frontend with `npm run dev --prefix frontend`.
5. Open `http://localhost:5173/login`.
6. Use the seeded doctor account shown by the seed output: `doctor@example.com`.
7. Use the local `SEED_PASSWORD` value, or the default development value documented by the seed script when no override is configured.
8. Successful login redirects to `http://localhost:5173/doctor`.

No password, JWT or password hash is stored in this report or source control.

## Slow 3G screenshot steps

1. Run `npm run build --prefix frontend` and `npm run preview --prefix frontend`.
2. Open the preview URL in Chrome and sign in as the doctor.
3. Visit a non-doctor authenticated page such as `/dashboard`.
4. Open DevTools → Network, enable Disable cache, choose Slow 3G, filter to JS, then reload.
5. Confirm the `DoctorPanel-*.js` request is absent.
6. Navigate to `/doctor` through the app navigation.
7. Confirm the separate `DoctorPanel-*.js` request appears and finishes successfully.
8. Capture the Network panel with the request name, status and timing visible.
