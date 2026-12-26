from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from app.routers import members, club
from app.db.database import Base, engine
from app.core.config import settings
from app.core.logging_config import setup_logging
from dependencies import limiter

setup_logging()


@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield

SHOW_DOCS = settings.app_env != "production"

app = FastAPI(
    lifespan=lifespan,
    docs_url="/docs" if SHOW_DOCS else None,
    redoc_url="/redoc" if SHOW_DOCS else None,
    openapi_url="/openapi.json" if SHOW_DOCS else None
    )
app.state.limiter = limiter
app.add_exception_handler(
    exc_class_or_status_code=RateLimitExceeded, handler=_rate_limit_exceeded_handler
)


allow_origins = [
    "https://golfnvibes.com",
    "https://www.golfnvibes.com",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allow_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(club.router)
app.include_router(members.router)

@app.get("/")
async def root(request: Request):
    return {"status":"OK"}


