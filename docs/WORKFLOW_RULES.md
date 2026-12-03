# SIA Faculty ERP — Workflow Rules

This document records the business rules represented by the current HTML prototype.

## 1. Weekly workload

- The standard workload threshold is 16 completed teaching hours per faculty member per week.
- Teaching assignment plans are calculated independently from completed teaching-register hours.
- The workload summary shows planned hours, completed hours, remaining hours to the 16-hour threshold and completed excess hours.

## 2. Credit conversion

Assignment hours are calculated automatically:

`Calculated hours = (Theory credits × Theory conversion) + (Practical credits × Practical conversion) + (Tutorial credits × Tutorial conversion)`

Sample defaults:

| Credit type | Default conversion |
|---|---:|
| Theory | 1 hour |
| Practical | 2 hours |
| Tutorial | 1 hour |

The conversion values can be changed by the Administrator in Settings. These are prototype defaults and should be confirmed against the college's formally approved workload policy before operational use.

## 3. Extra teaching and payment

- Completed teaching hours up to 16 count toward the standard weekly workload.
- Completed teaching hours above 16 count as excess hours.
- Extra-hour requests move through HOD approval and final Administrator approval.
- Only requests with final status **Approved** count toward payment.
- Payable hours are capped at actual completed excess hours.
- Payment amount = payable hours × configured extra-hour rate.

A request cannot become payable merely because it was submitted or marked HOD Approved.

## 4. Absence and substitution

- The original teacher's missed lecture is retained in the register as an adjusted absence.
- A substitute is assigned to that lecture.
- When the substituted lecture is completed, the substitute receives the lecture hours.
- The original teacher receives no completed teaching credit for the missed lecture.
- The adjustment register identifies the original teacher, substitute teacher, date, class and lecture hours.

## 5. Professional development

Faculty can record activities under these categories:

- Faculty Development Programme (FDP)
- Research
- Publications
- Workshops
- Conferences

Each record includes a title, date, description and optional certificate attachment. The prototype provides a review status for the submitted activity.

## 6. Role boundaries in the prototype

| Role | Main scope |
|---|---|
| Administrator | College-wide setup, catalogues, settings and final extra-hour approval |
| HOD | Department workload, timetable, leave and first-stage extra-hour approval, development review |
| Faculty | Own workload, teaching register, leave requests, extra-hour requests and development records |
| Principal / Management | College-level overview and reports |

These role checks are implemented in the browser for demonstration only. Production authorization must be enforced by the backend on every protected operation.
