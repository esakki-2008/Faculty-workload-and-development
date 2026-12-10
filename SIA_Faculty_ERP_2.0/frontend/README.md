# SIA Faculty ERP 2.0 — Frontend

React + TypeScript + Vite frontend foundation. This phase uses illustrative local demo data only; no API/backend is connected.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```

Dark mode is the default. Theme selection is saved in localStorage. The role selector previews exactly five workspaces: Administrator, Principal, Chairman, HOD and Faculty. Server-side permissions are not active in this frontend-only phase.
## Reports & analytics (Batch 6)

The Reports workspace provides role-scoped summaries for faculty, workload, leave, attendance, faculty development, research and accreditation evidence. Users can filter by department and faculty where permitted, select an academic-year/semester reporting context, export each dataset as Excel-compatible CSV, export all seven datasets, and open a print-friendly report using the browser print dialog. Academic year and semester are currently contextual labels because the existing local demo records are not consistently tagged with those fields. All data remains in browser localStorage; no backend or live institutional data is connected.

## ERP Assistant (Batch 7)

The ERP Assistant is a frontend-only, read-only demo. It answers supported questions about workload, timetable, leave, attendance, faculty development, research and accreditation evidence from local browser records. Its current scope is institution-wide for Administrator, Principal and Chairman, Information Technology department-only for HOD, and the demo faculty profile for Faculty. It uses simple topic matching, not an external language model. It cannot approve, edit, delete, assign or submit records. Real identity resolution, server-side permission enforcement and language-model integration are deferred to the backend phase.


## QA and security handover (Batch 8)

See [QA & Acceptance Checklist](../docs/QA_ACCEPTANCE_CHECKLIST.md) for the role-by-role manual test plan and [Frontend Security Review](../docs/FRONTEND_SECURITY_REVIEW.md) for the current demo's security limitations. The frontend is not production-authenticated: login and role scope are client-side demo behavior. Do not use real institutional or personal data.
