# Deployment guide

For a future deployment, build the frontend with `npm run build --prefix frontend` and host the static `frontend/dist` output on Vercel, Netlify or equivalent. Run the backend on Node.js-compatible hosting and use MongoDB Atlas for the database.

Production variables must include a strong managed `JWT_SECRET`, a TLS MongoDB URI, `PORT`, and a frontend `VITE_API_URL`. Configure HTTPS, a restricted CORS allow-list, health monitoring, centralized logs, backups and alerting. Do not deploy with seed credentials or the local simulated reminder as a real notification system.
