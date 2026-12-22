# Tronixe

Tronixe is a full-stack commerce project organized as a single repository.

## Project structure

- `client/` — React 19 storefront built with Vite, Redux Toolkit, React Router, Tailwind CSS, and Stripe.
- `dashboard/` — React 19 administration dashboard built with Vite, Redux Toolkit, Recharts, and Tailwind CSS.
- `server/` — Node.js/Express API using PostgreSQL, Cloudinary, Stripe, JWT, and Nodemailer.

Each app has its own `package.json` and dependencies.

## Requirements

- Node.js and npm
- A PostgreSQL database
- Credentials/configuration for the integrations you plan to use (Cloudinary, Stripe, and SMTP)

## Setup

1. Install dependencies in each app directory: `cd client && npm install`, `cd ../dashboard && npm install`, and `cd ../server && npm install`.
2. Create `server/config/config.env` locally and configure the required environment variables: `PORT`, `FRONTEND_URL`, `DASHBOARD_URL`, `JWT_EXPIRES_IN`, `COOKIE_EXPIRES_IN`, `JWT_SECRET_KEY`, `SMTP_SERVICE`, `SMTP_MAIL`, `SMTP_PASSWORD`, `SMTP_HOST`, `SMTP_PORT`, `GEMINI_API_KEY`, `CLOUDINARY_CLIENT_NAME`, `CLOUDINARY_CLIENT_API`, `CLOUDINARY_CLIENT_SECRET`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_FRONTEND_KEY`, `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`.
3. Start the API with `cd server && npm run dev`.
4. In separate terminals, start the storefront with `cd client && npm run dev` and the dashboard with `cd dashboard && npm run dev`.

Environment files, dependency directories, build output, and temporary server uploads are excluded from Git. Never commit credentials or API keys.
