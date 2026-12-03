from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import router
from app.core.config import settings

app = FastAPI(
    title=settings.app_name,
    version="2.0.0",
    description="College faculty, academic operations and institutional administration API.",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
)
app.include_router(router, prefix=settings.api_v1_prefix)


@app.get("/", tags=["System"])
def root() -> dict[str, str]:
    return {"message": "SIA Faculty ERP API", "docs": "/docs", "health": f"{settings.api_v1_prefix}/health"}
