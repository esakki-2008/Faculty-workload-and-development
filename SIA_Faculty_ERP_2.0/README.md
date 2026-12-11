# SIA Faculty ERP 2.0

A frontend-first college ERP project for The S.I.A. College of Higher Education. It is designed to support faculty administration, academic operations, workload and timetable management, leave and approvals, faculty development, accreditation evidence and institutional reporting.

## Project status

**Frontend implementation and manual QA: complete for the current demo phase.** The frontend build succeeds and the main role-based workspaces and module routes have been manually checked.

**Backend: foundation only; implementation is the next phase.** The FastAPI scaffold exists, but production authentication, database-backed APIs, server-side authorization and frontend integration are not complete.

No deployment is configured.

## User roles

The application has exactly five workspaces:

1. Administrator
2. Principal
3. Chairman
4. HOD (Head of Department)
5. Faculty

## Login routes

Run the frontend locally and open the appropriate route:

- Normal ERP login: `http://localhost:5173/`
- Separate Administrator portal: `http://localhost:5173/admin`

Administrator is intentionally hidden from the normal login role selector. The administrator portal has its own sign-in screen.

> **Demo limitation:** Login currently accepts any non-empty email and password. The route separation and role checks are frontend behavior only; they are not a security boundary. Real authentication and server-side role enforcement are planned for the backend phase.

## Frontend modules

The current frontend includes:

- Faculty directory, departments and academic structure
- Workload allocation and timetable management
- Leave, attendance, substitute management and approvals
- Teaching Register
- Faculty Development and Faculty Development Records
- Accreditation Criteria and Evidence Repository
- Quality Reports and general Reports
- Institutional Overview and Department Performance
- System Settings
- My Documents
- Read-only ERP Assistant
- Help & Support

Module visibility and navigation are role-aware in the frontend demo. Server-side permissions are not yet active.

## Run the frontend locally

Requirements: Node.js and npm.

```powershell
cd SIA_Faculty_ERP_2.0/frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). To open the Administrator portal, visit `http://localhost:5173/admin`.

## Build the frontend

```powershell
cd SIA_Faculty_ERP_2.0/frontend
npm run build
```

## Backend foundation

The backend directory contains an initial FastAPI scaffold, configuration, database session setup, API router and health endpoint.

To run the API scaffold locally:

```powershell
cd SIA_Faculty_ERP_2.0/backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload
```

When running, API documentation is normally available at `http://127.0.0.1:8000/docs` and the health endpoint at `http://127.0.0.1:8000/api/v1/health`. Database configuration is controlled through the backend environment file; PostgreSQL is the intended target for the full application.

## Technology

- Frontend: React, TypeScript, Vite, Tailwind CSS and lucide-react
- Backend foundation: Python and FastAPI
- Planned persistence: PostgreSQL with SQLAlchemy/Alembic
- Current demo persistence: browser localStorage

## Data, privacy and security

This is still a frontend demo, not a production-ready institutional ERP.

- Demo login is not real authentication.
- Role checks run in the browser and can be bypassed; the backend does not yet enforce role permissions.
- Demo records are stored in browser localStorage and are not shared between users or devices.
- Do not enter real student, employee, payroll, confidential or sensitive institutional information.
- Uploaded demo documents are stored locally in the browser and are not managed by secure server-side file storage.
- Do not commit real college records, personal data, credentials, API keys or secrets to the repository.

Before real institutional use, the project needs secure authentication, password hashing, server-side RBAC, database migrations, validation, audit logging, secure document storage, backups, recovery procedures, security testing and an approved deployment process.

## Project documentation

- [Implementation roadmap](docs/IMPLEMENTATION_ROADMAP.md)
- [QA acceptance checklist](docs/QA_ACCEPTANCE_CHECKLIST.md)
- [Frontend security review](docs/FRONTEND_SECURITY_REVIEW.md)
- [Real data collection plan](docs/REAL_DATA_COLLECTION_PLAN.md)
- [Frontend README](frontend/README.md)
