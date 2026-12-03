# Manual Test Checklist

Use the sample accounts in the README. Changes persist in the current browser through `localStorage`. Use the Administrator's **Reset sample data** control to restore the original sample state.

## Sign-in and role navigation

- [ ] Sign in as HOD and confirm the department-scoped dashboard appears.
- [ ] Sign in as Faculty and confirm only personal records are shown.
- [ ] Sign in as Principal and inspect college-level reports.
- [ ] Open the page with `#secure-admin-login` and sign in as Administrator.
- [ ] Confirm navigation changes when switching roles.

## Workload and credit conversion

- [ ] Open Workload and verify the standard threshold is 16 hours.
- [ ] Create or edit an assignment with theory, practical and tutorial credits.
- [ ] Confirm calculated hours equal the sum of each credit type multiplied by its configured conversion.
- [ ] Change conversion values in Administrator Settings and confirm assignment totals update.
- [ ] Compare planned hours with completed weekly teaching hours.

## Extra-hour approval and payment

- [ ] Record completed lectures that bring a faculty member above 16 hours.
- [ ] Submit an extra-hour request within the available completed excess hours.
- [ ] As HOD, approve the request at the first stage.
- [ ] Confirm HOD Approved hours are not yet payable.
- [ ] As Administrator, give final approval.
- [ ] Confirm payable hours are capped at completed excess hours and the amount uses the configured hourly rate.
- [ ] Reject a request and confirm it is excluded from payment.

## Absence adjustment and substitute credit

- [ ] Mark a scheduled lecture Absent.
- [ ] Assign a different faculty member as substitute.
- [ ] Mark the substituted lecture Completed.
- [ ] Confirm the original teacher has no completed credit for that lecture.
- [ ] Confirm the substitute receives the lecture credit.
- [ ] Confirm the adjustment register retains the original teacher and substitute teacher.

## Development, leave and reports

- [ ] Add an FDP activity.
- [ ] Add research, publication, workshop and conference activities.
- [ ] Attach a small PDF or image certificate and download it.
- [ ] Mark a development activity as reviewed using an authorized reviewer role.
- [ ] Submit a leave request and process it as HOD.
- [ ] Export CSV reports and use Print / Save PDF.
- [ ] Refresh the browser and confirm local sample changes persist.

## Prototype limitations to remember

- This checklist is a manual functional test plan, not evidence of automated test execution.
- The prototype has no server-side authentication, database, multi-user synchronization or production security controls.
- Use fictional data only.
