# SIA Faculty ERP 2.0 — Frontend

React + TypeScript + Vite frontend for SIA Faculty ERP 2.0. The current phase uses illustrative browser-local demo data; no backend API is connected.

## Current status

- Frontend modules and role-aware navigation are implemented for the current demo scope.
- Manual frontend QA has been completed for the current set of routes.
- The production build has completed successfully in the local development environment.
- Authentication and role permissions are still demo-only; backend integration is pending.

## Five workspaces

- Administrator
- Principal
- Chairman
- HOD
- Faculty

## Login routes

- Normal workspaces: `http://localhost:5173/`
- Administrator portal: `http://localhost:5173/admin`

Administrator is hidden from the normal role selector and has a separate sign-in screen at `/admin`.

**Important:** The current demo accepts any non-empty email and password. Separate URLs and frontend role checks do not provide secure authentication. Server-side authentication and authorization must be implemented before real use.

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). To view the Administrator sign-in screen, open `http://localhost:5173/admin`.

## Production build

```powershell
npm run build
```

## Main modules

- Faculty, department and academic structure management
- Workload allocation and timetable
- Leave, attendance, substitute management and approvals
- Teaching Register
- Faculty Development and Faculty Development Records
- Accreditation Criteria and Evidence Repository
- Quality Reports and Reports
- Institutional Overview and Department Performance
- System Settings
- My Documents
- ERP Assistant (read-only demo)
- Help & Support

The navigation and visible workspaces are role-aware in the frontend. This is not server-enforced access control.

## Demo data and limitations

- Data is stored in browser localStorage; it is not shared across users or devices.
- The ERP Assistant uses simple topic matching against local demo records, not an external language model.
- The assistant is read-only and does not approve, edit, delete, assign or submit records.
- Document attachments are stored in browser storage and are subject to browser storage limits.
- Do not use real institutional, employee or student data in this demo.

## Documentation

See [QA & Acceptance Checklist](../docs/QA_ACCEPTANCE_CHECKLIST.md), [Frontend Security Review](../docs/FRONTEND_SECURITY_REVIEW.md), [Implementation Roadmap](../docs/IMPLEMENTATION_ROADMAP.md) and the [project README](../README.md).
