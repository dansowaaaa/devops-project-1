# Dansowaa Authentication Platform

Dansowaa is a full-stack authentication application with a React/Vite frontend and an Express, Prisma, PostgreSQL backend. It uses HttpOnly JWT cookies, CSRF protection, rate limiting, and a responsive animated authentication experience.

## Tech stack

- Frontend: React, TypeScript, Vite, GSAP
- Backend: Express, TypeScript, Prisma
- Database: PostgreSQL
- Authentication: JWT stored in an HttpOnly cookie

## Prerequisites

Install the following before starting:

- Node.js 20 or newer (`node --version`)
- npm 10 or newer (`npm --version`)
- PostgreSQL 14 or newer, running locally or available through a connection URL

## Local setup

Clone the repository and enter the project directory:

```bash
git clone https://github.com/richardvidvidzrakou98/devops-project-1.git
cd devops-project-1
```

### 1. Create the database

Create a local PostgreSQL database named `dansowaa` (or use an existing PostgreSQL database):

```bash
createdb dansowaa
```

If your PostgreSQL setup requires a username or password, use those values in the backend connection string in the next step.

### 2. Configure and start the backend

```bash
cd backend
cp .env.example .env
npm install
```

Open `backend/.env` and set `DATABASE_URL` to your PostgreSQL connection URL. For example:

```env
NODE_ENV=development
PORT=4000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/dansowaa?schema=public
JWT_SECRET=replace-this-with-a-long-random-secret-of-at-least-32-characters
JWT_EXPIRES_IN=1d
FRONTEND_URL=http://localhost:5173
CSRF_COOKIE_NAME=akwaaba_csrf
```

Generate Prisma's client, apply the migration, and start the API:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

The API will run at `http://localhost:4000`. Confirm the service and database connection at `http://localhost:4000/health`.

### 3. Configure and start the frontend

In a separate terminal, from the repository root:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The default frontend environment file is:

```env
VITE_API_BASE_URL=http://localhost:4000/api/v1
```

Open the local URL printed by Vite (normally `http://localhost:5173`) and register an account.

## Available scripts

### Frontend

```bash
cd frontend
npm run dev      # Start the Vite development server
npm run build    # Type-check and create a production build
npm run preview  # Preview the production build
```

### Backend

```bash
cd backend
npm run dev              # Start the API with file watching
npm run build            # Type-check and compile TypeScript
npm test                 # Run backend tests
npm run prisma:generate  # Generate the Prisma client
npm run prisma:migrate   # Create and apply development migrations
```

## API endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/health` | Service and database health check |
| `POST` | `/api/v1/auth/register` | Create an account and start a session |
| `POST` | `/api/v1/auth/login` | Sign in and start a session |
| `POST` | `/api/v1/auth/logout` | End the current session |
| `GET` | `/api/v1/users/me` | Get the authenticated user's profile |
| `PATCH` | `/api/v1/users/me` | Update the authenticated user's profile |

## Security and deployment notes

- The browser never stores the JWT in local storage; the API uses an HttpOnly cookie.
- Authenticated state-changing requests require the readable CSRF cookie to be sent as `X-CSRF-Token`.
- Keep `.env` files out of version control. Use `.env.example` as the template.
- For separate production deployments, set `FRONTEND_URL` to the exact frontend origin. Cross-origin cookies require HTTPS, `SameSite=None`, and CORS configured with credentials.
