# Frontend Security Review — Batch 8

## Review boundary
Reviewed the current frontend source and project documentation on the `main` branch. This is a source-level review of a browser-only demo, not a penetration test or a production security certification.

## Findings

### Critical — demo login is not authentication
The login handler accepts any non-empty email and password and stores a role/email object in browser storage. There is no credential verification, password hashing, server session, or identity provider. Anyone with browser access can create or alter the stored demo session.

**Required before production:** replace demo login with a trusted identity/authentication flow; never store passwords; issue and validate secure server-managed sessions.

### Critical — role checks are client-side only
Role navigation and data filtering are implemented in React. Browser storage and client code are under the user's control. Hiding a page or filtering a list does not prevent a user from reading or changing underlying data.

**Required before production:** enforce authorization on every backend endpoint and data query. Derive user identity, role, department and faculty ownership from the authenticated server session, never from client-supplied role values.

### High — personal data is stored in localStorage
Faculty, leave, attendance, workload, research, development and evidence records are persisted in browser localStorage. These records are accessible to scripts running on the same origin and to anyone using the browser profile. Browser storage is not an appropriate store for confidential institutional records.

**Required before production:** move authoritative records and file metadata to a secured backend/database; define retention, access, backup and deletion policies. Avoid storing sensitive documents or personal data in localStorage.

### High — uploaded evidence is browser-local
The current upload workflow stores file content in browser-side data (data URL) and is limited by client-side constraints. It is not a secure document-management service and has no server-side malware scanning, authorization, audit trail or durable backup.

**Required before production:** implement authenticated upload/download endpoints, file type and size validation on the server, malware scanning, private object storage, access checks and audit events.

### Medium — localStorage parsing and writes need resilience testing
The shared `readDemo` helper falls back on parse failure, while several modules write JSON directly to localStorage. Storage can be unavailable, full, malformed or manually edited.

**Recommended:** centralize storage access, validate parsed records against schemas, handle quota/security exceptions and provide a safe recovery/export path.

### Medium — demo assistant responses are not a secure AI boundary
The assistant reads browser-local records and applies simple topic matching. Its role filters are client-side and its output is not a verified institutional answer.

**Required before production:** retrieve only server-authorized records, apply the same access policy as normal endpoints, cite record identifiers/timestamps, log access appropriately and keep the assistant read-only.

## Positive observations
- The UI explicitly labels the assistant and analytics as demo/local-data functionality.
- Chairman has a read-only governance workspace in the intended UI.
- The ERP Assistant is described and implemented as read-only; no record mutation action is exposed in its chat flow.
- The roadmap already identifies server-side RBAC, audit events, secure identity and database work as backend requirements.

## Release decision
**Not approved for production or real institutional data.** The frontend is suitable for local demonstration and controlled prototype evaluation only. Complete secure identity, server-side RBAC, database persistence, document controls, audit logging, backups and backend tests before production use.
