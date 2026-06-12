# Accounts Payable Automation Platform

Enterprise-grade Accounts Payable automation scaffold with React, Tailwind, Material UI, Node.js, Express, PostgreSQL, OCR, AI, and RBAC.

## Structure

- `frontend/` - React + Vite UI
- `backend/` - Express API + Prisma + PostgreSQL

## Setup

1. Install dependencies
   ```bash
   npm install
   npm --workspace backend install
   npm --workspace frontend install
   ```

2. Configure backend environment
   - Copy `backend/.env.example` to `backend/.env`
   - Update `DATABASE_URL`, `JWT_SECRET`, and AI / storage keys

3. Generate Prisma client
   ```bash
   cd backend
   npx prisma generate
   ```

4. Run backend and frontend separately
   ```bash
   npm --workspace backend run dev
   npm --workspace frontend run dev
   ```

## Notes

- Backend implements core APIs for auth, invoices, vendors, approvals, payments, OCR, and reports.
- Frontend includes a dashboard, invoice upload page, vendor management, approvals, payments, and reporting views.
- This skeleton is ready for production-ready feature expansion and integrations.
