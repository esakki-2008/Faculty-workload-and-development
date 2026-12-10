# Batch 8 — QA & Acceptance Checklist

## Scope
This checklist covers the frontend-only SIA Faculty ERP 2.0 demo. It does not certify production security, institutional data accuracy, backend behavior, or deployment readiness.

## Build gate
Run from `SIA_Faculty_ERP_2.0/frontend`:

```powershell
npm install
npm run build
npm run dev
```

Expected production build: TypeScript compilation completes, then Vite reports a successful build. Record the actual output and date; do not mark a test passed until it has been run.

## Role-by-role acceptance matrix

| Test | Administrator | Principal | Chairman | HOD | Faculty |
|---|---|---|---|---|---|
| Sign in with selected demo role | ☐ | ☐ | ☐ | ☐ | ☐ |
| Sidebar contains only the approved role workspace | ☐ | ☐ | ☐ | ☐ | ☐ |
| Overview loads without console/runtime errors | ☐ | ☐ | ☐ | ☐ | ☐ |
| Reports page opens and filters are usable | ☐ | ☐ | ☐ | ☐ | ☐ |
| CSV export downloads a file with expected headers | ☐ | ☐ | ☐ | ☐ | ☐ |
| ERP Assistant answers a supported topic | ☐ | ☐ | ☐ | ☐ | ☐ |
| ERP Assistant is read-only | ☐ | ☐ | ☐ | ☐ | ☐ |
| Theme preference survives refresh | ☐ | ☐ | ☐ | ☐ | ☐ |
| Remember-device/session behavior is as labelled | ☐ | ☐ | ☐ | ☐ | ☐ |
| Sign out returns to login and clears demo session | ☐ | ☐ | ☐ | ☐ | ☐ |

## Role-scope checks

- **Administrator:** institution-wide demo records and administrative modules are visible.
- **Principal:** institutional oversight and approval/reporting workspaces are visible.
- **Chairman:** governance/reporting workspaces only; no operational edit or approval controls.
- **HOD:** verify that displayed operational records are limited to Information Technology in the current demo dataset.
- **Faculty:** verify that personal records are limited to the demo identity Dr. Meera Shah.

## Functional checks by module

1. **Faculty and academic structure:** add/edit a faculty record; add a department and subject; refresh and verify browser-local persistence.
2. **Workload and timetable:** create or update a workload/timetable record; check overlapping faculty and room slots are rejected; mark a session complete and verify credit assignment.
3. **Leave and attendance:** submit a leave request; review it using an authorized demo role; mark attendance; test substitute assignment and completed-hour credit.
4. **Development and accreditation:** add a development/research record; upload a small PDF/image; verify the filename and open action; check evidence status workflow.
5. **Reports:** test each of the seven CSV exports and Export all; inspect filters and print preview. Academic year/semester are contextual labels, not reliable record-level filters until metadata is added.
6. **ERP Assistant:** try workload, timetable, leave, attendance, development, research and accreditation questions; confirm unsupported prompts do not mutate records.

## Known QA follow-ups

- Verify whether the **Approvals** workspace exposes extra-hour approvals as well as leave approvals; this was identified as a possible workflow gap.
- Confirm role-scoped filtering in every module, not only the sidebar. Frontend filtering is a demo convenience, not an authorization boundary.
- Test malformed or stale localStorage data and storage quota failures.
- Check browser console, responsive layouts, keyboard navigation, labels and focus visibility.
- No automated test runner is currently configured in the frontend package. This checklist is manual acceptance testing, not automated test coverage.

## Completion record

| Gate | Status |
|---|---|
| Batch 7 TypeScript + Vite production build | Passed by user on 10 Dec 2026 |
| Batch 8 role-by-role manual acceptance | Pending user execution |
| Browser console and responsive checks | Pending |
| Production security review / backend authorization | Not started; blocked on backend phase |
| Backup/restore procedure | Pending backend/data architecture |

## Sign-off
Do not treat the demo as production-ready or load real faculty/student personal data. Complete the pending acceptance checks and the backend security requirements before institutional use.
