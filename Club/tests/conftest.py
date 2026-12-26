import os
from collections.abc import AsyncGenerator

from starlette.testclient import TestClient

os.environ["APP_ENV"] = "testing"
os.environ["DEBUG"] = "false"
os.environ["POSTGRES_DB"] = "golfnvibestest_db"
os.environ["POSTGRES_USER"] = "golfnvibes_test"
os.environ["POSTGRES_PASSWORD"] = "golftest123"
os.environ["DATABASE_URL"]= "postgresql+asyncpg://golfnvibes_test:golftest123@localhost:5430/golfnvibestest_db"


import pytest
from httpx import ASGITransport, AsyncClient
from sqlalchemy.ext.asyncio import(AsyncConnection, AsyncEngine, AsyncSession, AsyncTransaction, async_sessionmaker,create_async_engine)
from sqlalchemy import text
from sqlalchemy.pool import NullPool

from app.db.database import get_db, Base
from app.main import app

pytest_plugins = ['anyio']

@pytest.fixture(scope="session")
def anyio_client():
    return "asycio"

@pytest.fixture(scope="session")
def test_engine()->AsyncEngine:
    engine = create_async_engine(os.environ["DATABASE_URL"], poolclass=NullPool)
    return engine

@pytest.fixture(scope="session")
async def setup_database(test_engine:AsyncEngine):
    async with test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    async with test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
    await test_engine.dispose()

@pytest.fixture(autouse=True)
async def clean_database(test_engine:AsyncEngine, setup_database):
    yield
    async with test_engine.begin() as conn:
        for table in reversed(Base.metadata.sorted_tables):
            await conn.execute(text(f'TRUNCATE "{table.name}" RESTART IDENTITY CASCADE'))

@pytest.fixture
async def db_session(
        test_engine,
        setup_database,
) -> AsyncGenerator[AsyncSession]:
    conn = await test_engine.connect()
    trans = await conn.begin()
    test_async_session = async_sessionmaker(bind=conn, class_=AsyncSession, expire_on_commit=False, join_transaction_mode="create_savepoint")

    async with test_async_session() as session:
        try:
            yield session
        finally:
            await session.close()
            await trans.rollback()
            await conn.close()

@pytest.fixture
async def client(db_session:AsyncSession) -> AsyncGenerator[AsyncClient]:
    async def override_get_db():
        yield db_session
    app.dependency_overrides[get_db] = override_get_db
    async with AsyncClient(transport=ASGITransport(app=app),base_url="http://test") as ac:
        yield ac
    app.dependency_overrides.clear()



