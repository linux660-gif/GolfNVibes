from contextlib import asynccontextmanager

from .routers.mpesa import router as mpesa_router
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

from redis import Redis
from fastapi.templating import Jinja2Templates
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from starlette.staticfiles import StaticFiles

limiter = Limiter(key_func=get_remote_address)
from app.core.logging_config import setup_logging
from .routers.paypal import router as paypal_router

setup_logging()

app = FastAPI()
app.state.limiter = limiter
app.add_exception_handler(
    exc_class_or_status_code=RateLimitExceeded, handler=_rate_limit_exceeded_handler
)

templates = Jinja2Templates(directory="app/templates")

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

app.include_router(paypal_router)
app.include_router(mpesa_router)


@app.get('/')
def main(request: Request):
    return templates.TemplateResponse(request, name='button.html')


@app.get('/success')
async def success(request: Request):
    return templates.TemplateResponse(request, name='success.html')
