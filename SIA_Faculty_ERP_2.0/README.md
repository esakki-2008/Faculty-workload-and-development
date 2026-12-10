# SIA Faculty ERP 2.0

A local-first college ERP for faculty administration, academic operations, workload management, accreditation evidence and institutional reporting. The five roles are Administrator, Principal, Chairman, HOD and Faculty. An optional role-aware ERP assistant chatbot will answer questions and retrieve authorized records; it will not perform autonomous approvals or operational changes.

## Current status

- The existing repository prototype remains available at the repository root (`index.html`).
- `backend/` contains the FastAPI foundation with environment-based configuration, database session management, CORS configuration and a health endpoint.
- `docs/IMPLEMENTATION_ROADMAP.md` defines the phased implementation plan.
- Frontend migration and domain modules are planned next; no deployment is configured.

## Run the API locally

```bash
cd SIA_Faculty_ERP_2.0/backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
copy .env.example .env  # Windows (or cp .env.example .env on macOS/Linux)
uvicorn app.main:app --reload
```

Open `http://127.0.0.1:8000/docs` for API documentation and `http://127.0.0.1:8000/api/v1/health` for the health check.

SQLite is used by default for initial local development unless `DATABASE_URL` is configured. PostgreSQL is the target database.

## Security note

The existing prototype uses browser localStorage and demo credentials. It is for demonstration only and must not store real faculty or institutional records. The 2.0 backend is a foundation, not yet production-secure; authentication, authorization, migrations, audit logging and data validation must be implemented and tested before real data is used.