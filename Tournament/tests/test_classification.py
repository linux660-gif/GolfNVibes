import pytest
from httpx import AsyncClient
from tests.conftest import create_test_user, auth_header, login_user

url = "/api/v1/tournament/classification/"


@pytest.mark.anyio
async def test_add_classification_success(client: AsyncClient):
    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    response = await client.post(url=url,
                                 json={"name": "test_classification"},
                                 headers=headers
                                 )

    assert response.status_code == 201

    return response.json()


@pytest.mark.anyio
async def test_add_classification_unauthorized(client: AsyncClient):
    response = await client.post(url=url, json={"name": "test_classification"})

    assert response.status_code == 401


@pytest.mark.anyio
async def test_add_classification_failure(client: AsyncClient):
    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    response = await client.post(url=url, json={"ame": "test_classification"}, headers=headers)

    assert response.status_code == 422


@pytest.mark.anyio
async def test_get_classification_success(client: AsyncClient):
    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    await client.post(url=url, json={"name": "test_classification"}, headers=headers)

    response = await client.get(url=url)

    assert response.json()[0]["name"] == "test_classification"

    assert response.json()[0]["id"] == 1

    assert response.status_code == 200


@pytest.mark.anyio
async def test_get_classification_empty(client: AsyncClient):
    response = await client.get(url=url)

    assert response.status_code == 200, f"Error Fetching Classifications {response.text}"





