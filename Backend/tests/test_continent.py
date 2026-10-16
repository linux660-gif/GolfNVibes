import pytest
from httpx import AsyncClient
from tests.conftest import auth_header,create_test_user,login_user


url = "/api/v1/trip/destination/continent/"

@pytest.mark.anyio
async def test_add_continent_success(client:AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    response = await client.post(url=url, json={"name":"test_continent"},headers=headers)

    assert response.status_code == 201

    return response.json()


@pytest.mark.anyio
async def test_get_continents_empty(client:AsyncClient):

    response = await client.get(url=url)

    print(response.text)

    assert response.json() == []

    assert response.status_code == 200, f"Error Fetching Continents {response.text}"


@pytest.mark.anyio
async def test_get_continent_success(client:AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    await client.post(url=url, json={"name": "test_continent"}, headers=headers)

    response = await client.get(url=url)

    assert response.status_code == 200

    assert response.json()[0]["id"] == 1

    assert response.json()[0]["name"] == "test_continent"


@pytest.mark.anyio
async def test_add_continents_unauthorized(client:AsyncClient):

    response = await client.post(url=url, json={"name": "test_continent"})

    assert  response.status_code == 401


@pytest.mark.anyio
async def test_add_continents_failure(client:AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    response = await client.post(url=url, json={"kame": "test_continent"}, headers=headers)

    assert response.status_code == 422

