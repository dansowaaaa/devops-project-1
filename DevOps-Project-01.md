# DevOps Practical Project 01
## AWS deployment and CI/CD for a full-stack authentication application

### 1. Project overview

You have joined a small engineering team as a DevOps engineer. The development team has built a simple authentication application and needs you to make it available to users on AWS, automate its delivery, and establish basic security and operational practices.

The application consists of a React frontend, a Node.js/Express REST API, and a PostgreSQL database. The application source code will be provided. Your responsibility is to manage infrastructure, deployment, automation, security and documentation.

**Starter repository:** [Insert GitHub repository URL]

**Suggested duration:** 7 days

### 2. Learning objectives

- Deploy a static React application to Amazon S3.
- Configure and operate an Express API on an Amazon EC2 Linux instance.
- Provision and connect a PostgreSQL database.
- Configure AWS networking, IAM and environment variables securely.
- Build GitHub Actions workflows for continuous integration and continuous deployment.
- Implement automated tests, basic security checks, monitoring and rollback.
- Document and explain the deployed architecture.

### 3. Project requirements

#### Task 1 — Repository and local environment

- Fork the provided GitHub repository into your own account and clone your fork locally.
- Review the application structure, dependencies, configuration and authentication flow.
- Run the frontend, backend and PostgreSQL locally. Verify registration, login and access to a protected resource.
- Create a development branch and use pull requests to merge changes into `main`.
- Keep an example environment configuration file without real credentials.

#### Task 2 — AWS infrastructure and networking

- Select an AWS region and create the resources required for the application.
- Configure EC2 networking and security groups to allow only necessary inbound traffic.
- Configure least-privilege IAM permissions for deployment and AWS service access.
- Establish a budget alert before provisioning resources and document the estimated monthly cost.
- Use consistent resource names and tags.

#### Task 3 — PostgreSQL database

- Provision PostgreSQL, either on Amazon RDS (preferred for managed database practice) or on the backend EC2 instance for a low-cost lab.
- Create the application database and a dedicated database user with appropriate permissions.
- Configure backend database connectivity and apply the application's schema or migrations.
- Ensure PostgreSQL cannot be accessed directly from the public internet.
- Verify that user records persist across application restarts and document backup and recovery procedures.

#### Task 4 — Backend deployment on EC2

- Launch and configure a Linux EC2 instance.
- Install the required runtime and deploy the Express API.
- Configure production environment variables securely outside Git.
- Use a process manager or system service to keep the API running and restart it automatically after a reboot.
- Configure a reverse proxy (such as Nginx) and HTTPS for the public API endpoint.
- Verify API health, authentication, database connectivity and application logs.
- Restrict administrative access and avoid unnecessarily exposing application ports.

#### Task 5 — Frontend deployment on S3

- Build the React application for production.
- Configure its production API URL and deploy the build output to Amazon S3.
- Serve the frontend using HTTPS. Prefer CloudFront with a private S3 origin; S3 remains the frontend hosting/storage service.
- Configure single-page application routing so that refreshing a client-side route works.
- Configure the API's CORS policy to allow the deployed frontend origin.
- Verify that the complete authentication workflow works from the deployed frontend.

#### Task 6 — Continuous integration (GitHub Actions)

Create a CI workflow that runs on pull requests targeting `main` and pushes to `main`.

| Check | Required outcome |
| --- | --- |
| Dependency installation | Reproducible installation using lockfiles |
| Code quality | Linting or equivalent static checks |
| Frontend build | Production build completes successfully |
| Backend tests | Automated tests pass, including at least registration/login success and invalid input or invalid credentials |
| Database integration | Run relevant backend tests against an isolated test database |
| Dependency security | Scan frontend and backend dependencies and fail on high/critical findings according to a documented policy |
| Secret detection | Check committed changes for exposed credentials |

The CI workflow must fail when a required check fails. Use required status checks and branch protection where the repository plan supports them; otherwise document the limitation and demonstrate that deployment is blocked by failed CI.

#### Task 7 — Continuous deployment (GitHub Actions)

Create automated deployment workflows for the frontend and backend.

- Deploy only from the `main` branch after successful CI checks.
- Frontend: build the application, publish the build to S3 and refresh cached content if using CloudFront.
- Backend: deploy the approved application version to EC2, apply required migrations safely, and restart the application service.
- Perform post-deployment health checks and verify that the service is available.
- Use GitHub OIDC and scoped AWS roles where possible; do not commit credentials or private keys.
- Ensure failed checks prevent deployment, and document how to restore a previously working release.
- Demonstrate the pipeline by making a small change, opening a pull request, merging it and verifying the change on the live application.

#### Task 8 — Monitoring, security and operations

- Configure access to API logs and basic EC2 resource monitoring using CloudWatch or an equivalent AWS-supported approach.
- Demonstrate how to inspect a failed workflow, application error and service health status.
- Ensure database credentials, signing secrets and AWS credentials are not exposed in source code, build artifacts or workflow logs.
- Confirm that protected API routes reject unauthenticated requests and that normal authentication works over HTTPS.
- Document the backup, recovery, restart, rollback and infrastructure cleanup procedures.

### 4. Documentation and architecture diagram

Write a professional `README.md` in your fork. It should contain enough information for another engineer to understand, deploy and maintain the system.

Include:

1. Project overview, technology stack and prerequisites.
2. Live frontend URL and API health endpoint.
3. Architecture diagram created with [draw.io](https://app.diagrams.net/), embedded directly in the README as an image.
4. AWS resources, their purpose, network configuration and estimated monthly cost.
5. Local setup and environment variable requirements (examples only; no secrets).
6. Infrastructure provisioning and application deployment instructions.
7. CI/CD workflow triggers, stages, checks and deployment strategy.
8. Security controls, monitoring, troubleshooting, backup and rollback procedures.
9. Challenges encountered, solutions applied and lessons learned.
10. Resource cleanup instructions.

The architecture diagram must show the user/browser, S3 frontend hosting, EC2 API, PostgreSQL, GitHub repository, GitHub Actions, AWS network boundaries, relevant IAM roles, security groups, and traffic/deployment directions. Include CloudFront, DNS, TLS and CloudWatch if used. Label protocols and distinguish application traffic from deployment traffic.

Commit both the editable `docs/architecture.drawio` source and an exported `docs/architecture.svg` or PNG. Embed the exported diagram in the README and verify it renders on GitHub.

### 5. Submission deliverables

- URL of your forked GitHub repository.
- Live frontend URL and API health endpoint.
- Working GitHub Actions CI and CD workflows under `.github/workflows/`.
- README with the embedded draw.io architecture diagram and editable source file.
- Evidence of successful and failed CI runs, a successful deployment and end-to-end authentication (screenshots or workflow links, with secrets redacted).
- A short walkthrough explaining the architecture, security decisions, deployment process and one troubleshooting experience.

### 6. Acceptance criteria

- [ ] The React frontend is served from S3 through an HTTPS endpoint.
- [ ] The Node.js API runs on EC2 and recovers after a restart.
- [ ] PostgreSQL stores user data and is not publicly accessible.
- [ ] A user can register, log in and access a protected resource from the deployed frontend.
- [ ] Pull requests trigger CI; failed required tests or security checks block deployment.
- [ ] Merging approved changes to `main` triggers successful deployment without manual server edits.
- [ ] No real credentials are present in the repository or logs.
- [ ] The README includes a rendered draw.io diagram, deployment instructions and operations guidance.
- [ ] The learner can explain and demonstrate the system and its rollback procedure.

### 7. Assessment rubric

| Area | Marks |
| --- | ---: |
| AWS infrastructure and networking | 15 |
| Frontend, backend and database deployment | 25 |
| Continuous integration and testing | 15 |
| Continuous deployment and recovery | 20 |
| Security and monitoring | 15 |
| Documentation and architecture explanation | 10 |
| **Total** | **100** |

### 8. Optional stretch objectives

- Provision infrastructure using Terraform or AWS CloudFormation.
- Containerize the backend using Docker.
- Separate staging and production environments.
- Configure CloudWatch alarms for service availability and resource utilization.
- Implement automatic rollback following a failed deployment health check.

### Final note

This project is primarily about DevOps, not application development. You may make small changes necessary for deployment, automated testing or operational readiness. You are expected to research the services, justify your decisions, troubleshoot issues and be able to explain every component you configure. Use only test user data and AWS resources you are authorized to manage.
