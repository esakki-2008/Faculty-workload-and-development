# SIA Faculty ERP — College Dashboard Prototype

A standalone, browser-based prototype for faculty workload planning, weekly teaching records, absence adjustments, extra-hour approvals, leave management and professional development tracking.

## Run locally

No build tools or package installation are required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser (Chrome or Edge recommended).
3. Sign in with one of the sample accounts below.

## Demo accounts

| Role | Username | Password |
|---|---|---|
| Head of Department (HOD) | `hod` | `Hod@123` |
| Faculty | `faculty` | `Faculty@123` |
| Principal / Management | `principal` | `Principal@123` |
| Administrator | `admin` | `Admin@123` |

For the administrator login, append `#secure-admin-login` to the page URL before opening the login screen.

These are demonstration credentials only. They are visible in the client-side source and must never be used for real accounts.

## Main capabilities

- Four role-specific dashboards: Administrator, HOD, Faculty and Principal / Management.
- Faculty, department and subject catalogues.
- Teaching assignments with automatic theory, practical and tutorial credit-to-hour conversion.
- Weekly teaching register and timetable with faculty/class overlap checks.
- Absence adjustments and substitute-teacher credit attribution.
- Extra teaching-hour requests with HOD and administrator approval stages.
- Leave requests and approval workflow.
- Faculty development records for FDPs, research, publications, workshops and conferences.
- Certificate attachment and download in the local prototype.
- Workload, teaching, adjustment, payment and development reports with CSV export and print support.
- Configurable credit conversion and extra-hour rate.

## Workload and payment rules

- Standard teaching workload: **16 completed teaching hours per faculty member per week**.
- Assignment hours are calculated from theory, practical and tutorial credits using the configurable conversion values in Settings.
- Only completed hours above 16 are treated as excess.
- Extra payment is limited to the lesser of the completed excess hours and extra hours with final **Approved** status.
- A request marked **HOD Approved** is not payable until it reaches final **Approved** status.
- The substitute receives credit for a completed substituted lecture. The original teacher's missed lecture remains marked as adjusted and is not credited to the original teacher.

Default conversion values in the sample data are 1 hour per theory credit, 2 hours per practical credit and 1 hour per tutorial credit. The administrator can change these values in the prototype.

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage` for prototype persistence

The dashboard is intentionally packaged as a single self-contained HTML file. Styling, scripts and the sample brand image are embedded in `index.html`; there are no separate runtime assets or npm dependencies.

## Data and security limitations

This is a **prototype**, not a production-ready institutional ERP.

- Demo credentials and role checks run in client-side JavaScript and are not secure authentication or authorization.
- Data is stored in the current browser's `localStorage`; it is not shared across users or devices.
- Do not enter real student, employee, payroll or confidential institutional data.
- Certificate attachments are stored in browser storage and are subject to browser storage limits.
- Production deployment requires a backend API, database, server-side authentication and role-based authorization, input validation, audit controls, secure file storage, backups and deployment hardening.

See [Project workflow rules](docs/WORKFLOW_RULES.md) and the [manual test checklist](docs/TESTING_CHECKLIST.md).
