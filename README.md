# SIA Faculty ERP 2.0

The active project is **SIA Faculty ERP 2.0**, located in `SIA_Faculty_ERP_2.0/`. It is a frontend-first college ERP for faculty administration, academic operations, workload and timetable management, leave and approvals, faculty development, accreditation evidence and institutional reporting.

> The original single-file dashboard prototype described in earlier versions of this README is a legacy prototype. The active 2.0 application is the React + TypeScript + Vite frontend in `SIA_Faculty_ERP_2.0/frontend/`.

## Current status

- Frontend modules and role-aware navigation are implemented for the current demo scope.
- Frontend manual QA and production build have been completed for the current phase.
- The Administrator sign-in screen is separated at the `/admin` URL.
- The FastAPI backend is currently a foundation scaffold; secure authentication, server-side permissions, database-backed modules and frontend integration are still pending.
- No deployment is configured.

## Roles and login routes

The application has five workspaces: Administrator, Principal, Chairman, HOD and Faculty.

When the frontend dev server is running:

- Normal ERP login: `http://localhost:5173/`
- Administrator portal: `http://localhost:5173/admin`

Administrator is hidden from the normal role selector.

## Run the frontend

```powershell
cd SIA_Faculty_ERP_2.0/frontend
npm install
npm run dev
```

Open the local URL printed by Vite. Use `http://localhost:5173/admin` for the separate Administrator sign-in screen.

## Build the frontend

```powershell
cd SIA_Faculty_ERP_2.0/frontend
npm run build
```

## Run the backend scaffold

```powershell
cd SIA_Faculty_ERP_2.0/backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload
```

API documentation: `http://127.0.0.1:8000/docs`  
Health check: `http://127.0.0.1:8000/api/v1/health`

The backend is not yet a complete production API. See the [2.0 project README](SIA_Faculty_ERP_2.0/README.md) for current architecture, setup and limitations.

## Important security notice

The current frontend uses demo login behavior and browser localStorage. The `/admin` route is a UI separation only, not a secure access boundary. Do not enter real student, employee, payroll or confidential institutional information. Production use requires real authentication, server-side role-based authorization, secure database and file storage, audit logging, backups and security testing.

## Project documentation

- [SIA Faculty ERP 2.0 README](SIA_Faculty_ERP_2.0/README.md)
- [Frontend README](SIA_Faculty_ERP_2.0/frontend/README.md)
- [Implementation roadmap](SIA_Faculty_ERP_2.0/docs/IMPLEMENTATION_ROADMAP.md)
- [QA acceptance checklist](SIA_Faculty_ERP_2.0/docs/QA_ACCEPTANCE_CHECKLIST.md)
- [Frontend security review](SIA_Faculty_ERP_2.0/docs/FRONTEND_SECURITY_REVIEW.md)
