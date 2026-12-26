from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.routers import inquiries
from app.db.database import engine, Base


app = FastAPI()


app.include_router(inquiries.router)

@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield