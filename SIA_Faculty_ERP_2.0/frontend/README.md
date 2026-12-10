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
