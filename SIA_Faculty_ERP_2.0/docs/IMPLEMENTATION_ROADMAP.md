# SIA Faculty ERP 2.0 – Implementation Roadmap

## Product scope

Complete College ERP focused on faculty and academic administration. No AI automation or predictive analytics. A role-aware chatbot may explain modules and answer natural-language questions by retrieving only records the signed-in user is authorized to see. The chatbot must not approve leave, change timetables, assign workload, or mutate records.

## Roles

- Administrator: institution configuration, users, departments, academic structure and system-wide reporting.
- Principal: institution-wide academic oversight, approvals, accreditation evidence verification and management reports.
- Chairman: governance-level institutional oversight, strategic performance and institution-wide reports; read-only access to operational records.
- HOD: department faculty, workload, timetable, leave, development records and department-level evidence review.
- Faculty: own timetable, workload, leave, teaching register, development portfolio and evidence submissions.

## Delivery phases

1. Foundation and domain design: preserve the current prototype, create API project, define entities and role permissions.
2. Secure identity and database: PostgreSQL, migrations, password hashing, JWT sessions, server-side RBAC and audit events.
3. Core college setup: departments, faculty, designations, academic years, semesters, courses, subjects and rooms.
4. Academic operations: workload allocation, timetable, teaching register, attendance, substitutions and conflict checks.
5. Faculty services: leave, service records, documents and faculty development.
6. Accreditation and quality assurance: criteria, evidence, verification status and report exports.
7. Institutional analytics and reports: transparent role-scoped summaries, department/faculty filters, academic-year and semester reporting context, seven Excel-compatible CSV exports, bulk CSV export and browser-printable reports. Current frontend demo data is localStorage-backed; academic-year and semester are contextual until those fields are added to the data model.
8. ERP assistant chatbot: frontend demo delivered with role-scoped read-only retrieval over local workload, timetable, leave, attendance, development, research and accreditation records. Current responses use simple topic matching; secure server-side permission checks, record citations and real language-model integration remain for the backend phase.
9. QA and handover: Batch 8 source-level frontend security review and manual role-by-role acceptance checklist documented in `docs/FRONTEND_SECURITY_REVIEW.md` and `docs/QA_ACCEPTANCE_CHECKLIST.md`. The frontend currently has no automated test runner; manual acceptance remains pending. Backup/restore and production security are deferred to the backend phase. No deployment until explicitly requested.

## Initial domain entities

User, Role, Permission, Department, FacultyProfile, Designation, AcademicYear, Semester, Program, Course, Subject, Room, WorkloadAssignment, TimetableSlot, TeachingSession, FacultyAttendance, LeaveRequest, SubstituteAssignment, ExtraHourRequest, FacultyDevelopmentActivity, Publication, Document, AccreditationCriterion, EvidenceRecord, Notification and AuditEvent.

## Non-negotiable rules

- Enforce permissions on the server for every protected endpoint.
- Faculty users can access only their own records; HODs only their department; Principal and authorized administrators have institution scope.
- Chatbot is read-only and uses the same permission checks as normal API endpoints.
- All consequential changes require explicit user action and create audit events.
- Keep the current prototype until replacement modules pass acceptance tests.
- Local-first development; no deployment in this project phase.
