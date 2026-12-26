import pytest
from httpx import AsyncClient



url = "/api/v1/inquiry/"

@pytest.mark.anyio
async def test_add_inquiry_success(client:AsyncClient):

    response = await client.post(url=url, json={
        "name": "test_club",
        "email": "test@test.com",
        "topic": "general",
        "message": "Sample test message",
    })
    assert response.status_code == 201


@pytest.mark.anyio
async def test_add_inquiry_failure(client:AsyncClient):
    response = await client.post(url=url,json={
        "name": "test_club",
        "mail": "test@test.com",
        "topic": "general",
        "essage": "Sample test message",
    })

    assert response.status_code == 422








