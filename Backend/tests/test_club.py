import pytest
from httpx import AsyncClient
from tests.conftest import auth_header,create_test_user,login_user


url = "/api/v1/member/club/"

@pytest.mark.anyio
async def test_add_club_success(client:AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    response = await client.post(url=url,json={"name":"test_club"},headers=headers)

    assert response.status_code == 201

@pytest.mark.anyio
async def test_add_club_unauthorized(client: AsyncClient):

    response = await client.post(url=url, json={"name": "test_club"})

    assert response.status_code == 401

@pytest.mark.anyio
async def test_add_club_failure(client:AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    response = await client.post(url=url,json={"lame":"test_club"},headers=headers)

    assert response.status_code == 422


@pytest.mark.anyio
async def test_get_clubs_empty(client:AsyncClient):

    await client.get(url=url)

    response = await client.get(url=url)

    assert response.status_code == 200

    assert response.json() == []


@pytest.mark.anyio
async def test_get_clubs_success(client:AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    await client.post(url=url, json={"name": "test_club"}, headers=headers)

    response = await client.get(url=url)

    assert response.status_code == 200

    assert response.json()[0]["name"] == "test_club"

    assert response.json()[0]["id"] == 1






