# Dansowaa

Dansowaa is a full-stack authentication application with a React/Vite frontend and an Express, Prisma and PostgreSQL backend.

This project also includes an AWS deployment environment and a CI/CD pipeline built with GitHub Actions. The infrastructure is managed with Terraform, while the application is deployed using AWS Systems Manager, Amazon S3 and CloudFront.

## Architecture

The application is split into a frontend and backend.

- **Frontend:** React, TypeScript, Vite and GSAP.
- **Backend:** Node.js, Express, TypeScript and Prisma.
- **Database:** PostgreSQL.
- **Authentication:** JWT stored in an HttpOnly cookie, with CSRF protection.

### AWS infrastructure

The application uses the following AWS services:

| Service | Purpose |
| --- | --- |
| Amazon EC2 | Runs the backend application |
| Amazon S3 | Stores the production frontend build |
| Amazon CloudFront | Delivers the frontend and routes API requests to the backend |
| AWS Systems Manager | Manages the EC2 instance and executes deployment commands |
| IAM and OIDC | Gives GitHub Actions temporary AWS credentials |
| Terraform | Defines and manages the AWS infrastructure |

Nginx runs on the EC2 instance as a reverse proxy in front of the Express backend.

CloudFront uses separate origins:
- The S3 bucket serves the frontend.
- The EC2 backend origin handles requests under `/api/*`.

### Architecture diagram

```mermaid
flowchart TD
    U[User's Browser] --> CF[Amazon CloudFront]
    CF -->|Frontend requests| S3[Amazon S3]
    CF -->|/api/* requests| NG[Nginx on EC2]
    NG --> API[Express API]
    API --> PR[Prisma]
    PR --> DB[(PostgreSQL)]

    DEV[Developer] --> GH[GitHub Repository]
    GH --> GA[GitHub Actions]
    GA -->|OIDC temporary credentials| IAM[IAM Role]
    GA -->|Deployment commands| SSM[AWS Systems Manager]
    SSM --> EC2[Amazon EC2]
    GA -->|Upload frontend build| S3
    GA -->|Cache invalidation| CF
```

## CI/CD pipeline

GitHub Actions automates the deployment process when the configured workflow is triggered.

The workflow in `.github/workflows/deploy.yml` performs the following steps:

1. Checks out the commit being deployed.
2. Sets up Node.js.
3. Installs frontend dependencies.
4. Builds the frontend.
5. Authenticates with AWS using GitHub Actions OIDC and an IAM role.
6. Sends backend deployment commands to EC2 through AWS Systems Manager.
7. Waits for the backend deployment command to complete.
8. Checks the public backend health endpoint.
9. Uploads the frontend build to Amazon S3.
10. Invalidates the CloudFront cache.

The backend deployment and health check happen before the frontend is published.

### AWS authentication

GitHub Actions uses OpenID Connect (OIDC) to assume an IAM role and obtain temporary AWS credentials.

This avoids storing long-lived AWS access keys in GitHub repository secrets.

The IAM role's trust policy restricts which GitHub repository and branch can assume it.

### Infrastructure as code

Terraform is used to define the AWS resources required by the deployment.

This makes the infrastructure configuration version-controlled and repeatable rather than relying entirely on manual AWS Console configuration.

## Tech stack

- Frontend: React, TypeScript, Vite, GSAP
- Backend: Node.js, Express, TypeScript
- ORM: Prisma
- Database: PostgreSQL
- Authentication: JWT, HttpOnly cookies and CSRF protection
- Infrastructure: Terraform
- Cloud: AWS
- CI/CD: GitHub Actions

## Prerequisites

Install the following before starting:

- Node.js 20 or newer (`node --version`)
- npm 10 or newer (`npm --version`)
- PostgreSQL 14 or newer, running locally or available through a connection URL

## Local setup

Clone the repository and enter the project directory:

```bash
git clone https://github.com/dansowaaaa/devops-project-1.git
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
- GitHub Actions uses OIDC rather than long-lived AWS access keys.
- EC2 is managed through Systems Manager rather than relying on SSH access.

## Deployment verification

The deployment was verified through several checks:

- The backend health endpoint returned HTTP 200 and confirmed database connectivity.
- The API authentication endpoint was tested through CloudFront.
- GitHub Actions completed a deployment successfully.
- The workflow uploaded the frontend build to S3 and included CloudFront cache invalidation.

The successful deployment run used commit:

`951cf350c63f7a6944a8a76e27557ff2bc5002f0`

## What this project demonstrates

- Deploying a full-stack application to AWS.
- Hosting a backend application on EC2.
- Serving static frontend assets through S3 and CloudFront.
- Configuring reverse proxy routing with Nginx.
- Managing cloud infrastructure with Terraform.
- Automating deployments with GitHub Actions.
- Using OIDC and IAM roles for AWS authentication.
- Managing EC2 through AWS Systems Manager.
- Troubleshooting deployment, networking and application runtime issues.