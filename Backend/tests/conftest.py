import os
from collections.abc import AsyncGenerator

os.environ["APP_ENV"] = "testing"
os.environ["DEBUG"] ="false"
os.environ["POSTGRES_USER"] = "golfnvibes_test"
os.environ["POSTGRES_PASSWORD"] = "golftest123"
os.environ["POSTGRES_DB"] = "golfnvibestest_db"
os.environ["DATABASE_URL"] = "postgresql+asyncpg://golfnvibes_test:golftest123@localhost:5430/golfnvibestest_db"
os.environ["MAIL_USERNAME"] = "test@test.com"
os.environ["MAIL_PASSWORD"]="testpass"
os.environ["MAIL_FROM"]="test@test.com"
os.environ["MAIL_PORT"]="345"
os.environ["MAIL_SERVER"]="mail.test.com"
os.environ["MAIL_STARTTLS"]="false"
os.environ["MAIL_SSL_TLS"]="True"
os.environ["USE_CREDENTIALS"]="true"
os.environ["VALIDATE_CERTS"]="true"
os.environ["PAYPAL_BASE_URL"]="https://m.test.test.com"
os.environ["MPESA_BASE_URL"]="https://test.test.com"
os.environ["MPESA_CONSUMER_KEY"]="test_mpesa_key"
os.environ["MPESA_CONSUMER_SECRET"]="test_mpesa_secret"
os.environ["MPESA_SHORT_CODE"]="12234"
os.environ["PAYPAL_CLIENT_ID"]="paypal_test_is"
os.environ["PAYPAL_CLIENT_SECRET"]="paypal_test_key"
os.environ["STRIPE_ENDPOINT_SECRET"]="stripe_endpoint_secret"
os.environ["STRIPE_SECRET_KEY"]="test_stripe_key"
os.environ["ACCESS_TOKEN_SECRET_KEY"]="test_token_123"



import pytest
from httpx import  ASGITransport, AsyncClient
from sqlalchemy.ext.asyncio import (
    AsyncConnection,
    AsyncEngine,
    AsyncSession,
    AsyncTransaction,
    async_sessionmaker,
    create_async_engine,
)
from sqlalchemy import text
from sqlalchemy.pool import NullPool

from app.db.database import Base, get_db
from app.main import app
#from app.clients.email_client.email_service import EmailService.EmailService.send_plan_trip_confirmation()

from unittest.mock import AsyncMock








pytest_plugin = ["anyio"]

@pytest.fixture(scope="session")
def anyio_backend():
    return "asyncio"


@pytest.fixture(scope="session")
def test_engine() -> AsyncEngine:
    engine = create_async_engine(os.environ["DATABASE_URL"], poolclass =NullPool)
    return engine

@pytest.fixture(scope="session")
async def setup_database(test_engine: AsyncEngine):
    async with test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    async with test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
    await test_engine.dispose()



@pytest.fixture(autouse=True)
async def clean_database(test_engine: AsyncEngine, setup_database):
    yield
    async with test_engine.begin() as conn:
        for table in reversed(Base.metadata.sorted_tables):
            await conn.execute(text(f'TRUNCATE TABLE "{table.name}" RESTART IDENTITY CASCADE;'))


@pytest.fixture
async def db_session(
    test_engine,
    setup_database,
) -> AsyncGenerator[AsyncSession]:
    conn = await test_engine.connect()
    trans = await conn.begin()

    test_async_session = async_sessionmaker(
        bind=conn,
        class_=AsyncSession,
        expire_on_commit=False,
        join_transaction_mode="create_savepoint",
    )

    async with test_async_session() as session:
        try:
            yield session
        finally:
            await session.close()
            await trans.rollback()
            await conn.close()

@pytest.fixture
async def client(db_session:AsyncSession)->AsyncGenerator[AsyncClient]:

    async def override_get_db():
        yield db_session

    app.dependency_overrides[get_db] = override_get_db
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as ac:
        yield ac
    app.dependency_overrides.clear()




async def create_test_user(
        client:AsyncClient,
        email:str = "test@test.com",
        password:str = "testpassword123",
        is_active:bool= True,
        role:str = "admin"
        ):
    response = await client.post(
        url='/api/v1/users/',
        json= {
            "email":email,
            "password":password,
            "is_active":is_active,
            "role":role
        })
    assert response.status_code == 201, f"Failed to create test user {response.text}"
    return response.json()

async def login_user(
        client:AsyncClient,
        email:str = "test@test.com",
        password:str = "testpassword123"
)->str:
    response = await client.post(
        url="/api/v1/users/token",
        data= {
            "username":email,
            "password":password
        })
    assert response.status_code == 200, f"Failed to login {response.text}"
    return response.json()['access_token']
    

def auth_header(token:str) -> dict[str,str]:
    return {"Authorization": f"Bearer {token}"}



@pytest.fixture
def mock_send_welcome_email(monkeypatch: pytest.MonkeyPatch) -> AsyncMock:
    mock = AsyncMock(return_value=True)
    monkeypatch.setattr(
        "app.clients.email_client.email_service.EmailService.send_welcome_email",
        mock,
    )
    return mock

@pytest.fixture
def mock_send_custom_trip_confirmation(monkeypatch: pytest.MonkeyPatch) -> AsyncMock:

    mock = AsyncMock(return_value=True)

    monkeypatch.setattr(
        "app.clients.email_client.email_service.EmailService.send_plan_trip_confirmation",
        mock,
    )

    return mock


    

