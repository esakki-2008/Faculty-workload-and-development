# Real Data Collection Plan — SIA Faculty ERP 2.0

## Objective
Replace prototype/demo records only after the college has supplied or approved verified institutional data. This repository contains blank templates only; it does not contain real college records.

## Collection workflow (administration + department-wise verification)

1. **Obtain authorization:** Ask the college administration for written approval to collect and process the minimum data required for the ERP. Identify an authorized data owner for each module.
2. **Administration baseline:** Request the official department list, programmes/courses, academic year and semester structure, faculty master list, and approved role assignments.
3. **Department verification:** Ask each HOD to verify faculty-to-department mapping, subjects, teaching assignments, timetable, leave/attendance summaries, and development/research entries relevant to their department.
4. **Reconcile:** Compare department submissions with administration's master records. Resolve duplicate IDs, inconsistent spellings, missing approvals, and conflicting assignments with the responsible data owner.
5. **Approve before import:** Record who verified each file and when. Do not import unverified submissions.
6. **Import into a separate staging database:** Validate file format, required fields, duplicate keys, references, date ranges, and allowed values. Preview rejected and accepted rows.
7. **Production cutover:** Back up the existing database, import approved records, verify record counts and sample records with data owners, then switch the application to the production database.
8. **Retain auditability:** Record import batch, source filename, approver, timestamp, row counts, and corrections. Keep the demo environment separate.

## Templates
- `templates/faculty_master.csv`
- `templates/departments.csv`
- `templates/academic_structure.csv`
- `templates/teaching_assignments.csv`
- `templates/timetable.csv`
- `templates/leave_attendance.csv`
- `templates/faculty_development_research.csv`
- `templates/accreditation_evidence.csv`

## Data protection rules
- Collect only information necessary for the stated ERP purpose.
- Use official institutional identifiers and institutional contact details where possible.
- Do not put passwords, authentication secrets, government ID numbers, bank details, personal home addresses, or unrelated sensitive information in these templates.
- Leave unknown values blank; never fabricate data.
- Restrict access to authorized staff. Do not commit completed files containing personal or confidential college data to a public GitHub repository.
- Obtain the college's approval and follow its retention, access, and privacy policies before processing real records.

## Current status
- Templates: blank structure only.
- Official data: not yet supplied.
- Import: not started.
- Demo records: must remain clearly labelled as demo until verified data is approved.
