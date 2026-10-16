import pytest
from httpx import AsyncClient
from tests.conftest import auth_header,create_test_user,login_user

url = "/api/v1/trip/hotel/"
@pytest.mark.anyio
async def test_get_hotels_empty(client:AsyncClient):

    response = await client.get(url)

    assert response.status_code == 200, f"Failed to fetch Hotels {response.text}"


@pytest.mark.anyio
async def test_add_hotel_success(client:AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token=token)

    response = await client.post(url,json={'name':"test"},headers=headers)

    assert response.status_code == 201


@pytest.mark.anyio
async def test_add_hotel_failure(client: AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token=token)

    response = await client.post(url, json={'lame': "test"}, headers=headers)

    assert response.status_code == 422


@pytest.mark.anyio
async def test_add_hotel_unauthorized(client:AsyncClient):

    response = await client.post(url,json={'name':"test"})

    assert response.status_code == 401
