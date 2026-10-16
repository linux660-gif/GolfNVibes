import pytest
from httpx import AsyncClient
from tests.conftest import auth_header,create_test_user,login_user


url = "/api/v1/trip/destination/"

@pytest.mark.anyio
async def test_add_destination_success(client:AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    await client.post(url="/api/v1/trip/destination/continent/", json={"name": "test_continent"}, headers=headers)

    response = await client.post(url=url,json={"name":"test_destination", 'continent_id':1},headers=headers)

    assert response.status_code == 201

    return response.json()


@pytest.mark.anyio
async def test_add_destination_failure(client:AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    await client.post(url="/api/v1/trip/destination/continent/", json={"name": "test_continent"}, headers=headers)

    response = await client.post(url=url,json={"lame": "test_destination", 'continent_id':1}, headers=headers)

    assert response.status_code == 422

@pytest.mark.anyio
async def test_add_destination_invalid_continent(client:AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    response = await client.post(url=url,json={"name": "test_destination", 'continent_id':1},headers=headers)

    assert response.status_code == 404

    assert response.json() == {"detail": "Continent not found"}

@pytest.mark.anyio
async def test_add_destination_unauthorized(client:AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    await client.post("/api/v1/trip/destination/continent/", json={"name": "test_continent"}, headers=headers)

    response = await client.post(url=url,json={"name": "test_destination", 'continent_id':1})

    assert response.status_code == 401


@pytest.mark.anyio
async def test_get_destination_empty(client:AsyncClient):
    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    await client.post(url="/api/v1/trip/destination/continent/", json={"name": "test_continent"}, headers=headers)

    response = await client.get(url="/api/v1/trip/destination/", params={"continent_id": 1})

    assert response.json() == []

    assert response.status_code == 200


@pytest.mark.anyio
async def test_get_destination_success(client:AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    await client.post(url="/api/v1/trip/destination/continent/", json={"name": "test_continent"}, headers=headers)

    await client.post(url=url, json={"name": "test_destination", 'continent_id': 1}, headers=headers)

    response = await client.get(url="/api/v1/trip/destination/",params={"continent_id":1})

    assert response.status_code == 200


