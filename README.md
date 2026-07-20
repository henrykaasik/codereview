# Shopfront

Small internal tool for browsing and managing customer orders.

## Stack

- **Backend:** Node + Express (`/backend`)
- **Frontend:** React + Vite (`/frontend`)

## Getting started

```bash
# backend
cd backend
npm install
npm run dev

# frontend
cd frontend
npm install
npm run dev
```

The backend talks to a MySQL database (see `backend/lib/db.js`) and the payment
provider (`backend/lib/payment-gateway.js`). Auth is JWT-based
(`backend/lib/auth.js`).
