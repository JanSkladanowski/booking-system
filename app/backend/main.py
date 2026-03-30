"""Booking System — FastAPI application entry point."""

from contextlib import asynccontextmanager
from typing import AsyncGenerator

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from core.config import settings
from core.database import init_db


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    """Application lifespan — startup and shutdown events."""
    await init_db()
    yield
    # Cleanup on shutdown (close DB pool, etc.)


app = FastAPI(
    title="Booking System API",
    description="QA Automation Portfolio — Booking System",
    version="0.1.0",
    lifespan=lifespan,
    docs_url="/api/docs" if settings.DEBUG else None,
    redoc_url="/api/redoc" if settings.DEBUG else None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Routers (registered as features are implemented) ──────────────────────────
# from api.v1.routes import auth, services, bookings, availability, admin
# app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
# app.include_router(services.router, prefix="/api/v1/services", tags=["services"])
# app.include_router(bookings.router, prefix="/api/v1/bookings", tags=["bookings"])
# app.include_router(availability.router, prefix="/api/v1/availability", tags=["availability"])
# app.include_router(admin.router, prefix="/api/v1/admin", tags=["admin"])


@app.get("/health", tags=["health"])
async def health_check() -> dict[str, str]:
    """Health check endpoint — used by smoke tests on all environments."""
    return {"status": "ok", "env": settings.ENV}
