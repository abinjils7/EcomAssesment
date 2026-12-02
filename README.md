# Morrow Market

Role based marketplace split into two independently deployable Next.js apps:

- `frontend/` — storefront and dashboards (Next.js, RTK Query, shadcn-style UI).
- `backend/` — API routes, MongoDB models, authentication, uploads, payments, and database seed scripts.

## Run locally

Create `backend/.env.local` with the backend secrets (`MONGODB_URI`, `JWT_SECRET`, Cloudinary keys, Razorpay keys, and optional seed credentials). Create `frontend/.env.local` containing:

```env
API_BACKEND_URL=http://localhost:4000
```

Start two terminals from the repository root:

```powershell
cd backend
npm install
npm run dev
```

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`. The frontend rewrites `/api/*` to the backend at port 4000, which keeps browser requests and the HTTP-only login cookie on the frontend origin.

For first database setup, run the relevant commands from `backend/` after adding its environment file: `npm run init-db`, `npm run seed-admin`, and optionally `npm run seed-demo`, `npm run seed-catalog`, and `npm run seed-images`.

## Deploy independently

### Render API

Create a Render **Web Service** from this GitHub repository:

- Root Directory: `backend`
- Build Command: `npm install && npm run build`
- Start Command: `npm start`
- Add backend environment variables in Render: `MONGODB_URI`, `JWT_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `RAZORPAY_KEY_ID`, and `RAZORPAY_KEY_SECRET`.

Render provides the service port. After deploy, note the service URL, for example `https://your-api.onrender.com`.

### Vercel storefront

Import the same repository as a Vercel project:

- Root Directory: `frontend`
- Framework: Next.js
- Build Command: `npm run build` (or use the Next.js default).
- Add `API_BACKEND_URL` for Production and Preview, set to the Render service URL with `https://` and no `/api` suffix.

Redeploy Vercel after changing the variable. The Next.js rewrite in `frontend/next.config.mjs` forwards `/api/*` to Render. Keep MongoDB, JWT, Cloudinary, and Razorpay secrets only in Render. Atlas Network Access must permit connections from Render.

## Roles and features

- **Admin:** product management, orders, and user role management.
- **Sales:** manage owned products and view relevant orders.
- **User:** browse, cart, wishlist, and orders.
- Passwords use bcrypt; signed sessions use HTTP-only cookies. Razorpay payment signatures are verified server-side.
- Cloudinary stores product images; MongoDB stores their secure URLs.

## Security

Never commit environment files or real credentials. Secrets previously shared during setup should be rotated before production deployment. Use a strong database user password and restrict Atlas network access to trusted sources where possible.
