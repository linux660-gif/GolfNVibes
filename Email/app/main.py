from fastapi import FastAPI

from app.routers import email

app = FastAPI()


app.include_router(email.router)


@app.get("/health")
def health_check():
    return {"status": "ok"}