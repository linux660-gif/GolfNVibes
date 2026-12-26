from contextlib import asynccontextmanager

from fastapi import FastAPI
import httpx

from app.db.database import Base,engine
from app.routers import newsletter

@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    
app = FastAPI(title="Newsletter API", version="1.0.0", lifespan=lifespan)

app.include_router(newsletter.router)

