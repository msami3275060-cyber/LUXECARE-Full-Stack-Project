# LUXECARE — Premium Fashion Care

A full-stack starter project for a luxury garment-care business. Includes a React + Vite frontend and an Express + MongoDB backend.

## Requirements
- Node.js 18+
- npm
- MongoDB running locally or a MongoDB Atlas connection

## Setup
1. Extract the ZIP and open the `LUXECARE` folder in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and update `MONGODB_URI` and `JWT_SECRET`.
4. Start MongoDB.
5. Start both frontend and backend:
   ```bash
   npm run dev
   ```
6. Open `http://localhost:5173`. API runs at `http://localhost:5000`.

## Admin account
The server seeds an admin account from `ADMIN_EMAIL` and `ADMIN_PASSWORD` when the database is empty. Change these credentials in `.env` before deployment. Sign in at `/admin`.

## Main features
- Responsive luxury landing page and service catalogue
- Appointment booking form connected to the API
- Order tracking by order code
- Contact form
- Admin login and dashboard with booking/order status updates
- MongoDB models for users, bookings, orders and messages
- JWT authentication and password hashing

## Important production checklist
- Set a strong unique `JWT_SECRET`.
- Change the seeded admin password.
- Use HTTPS and a managed MongoDB database.
- Add rate limiting, email/SMS provider, payment gateway and server-side validation appropriate to your deployment.
- Configure `CLIENT_URL` to your deployed frontend origin.
- This starter does not collect or process real payments.

## API overview
- `GET /api/health`
- `GET /api/services`
- `POST /api/bookings`
- `GET /api/orders/track/:code`
- `POST /api/contact`
- `POST /api/auth/login`
- `GET /api/admin/stats` (admin token required)
- `GET /api/admin/bookings` (admin token required)
- `PATCH /api/admin/bookings/:id` (admin token required)
- `GET /api/admin/orders` (admin token required)
- `PATCH /api/admin/orders/:id` (admin token required)
