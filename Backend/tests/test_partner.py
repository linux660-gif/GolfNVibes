import pytest
from httpx import AsyncClient
from tests.conftest import auth_header,create_test_user,login_user


url = "/api/v1/partner/category/"

@pytest.mark.anyio
async def test_add_partner_categories_success(client:AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    response = await client.post(url=url,json={"name":"test_partner_category"},headers=headers)

    assert response.status_code == 201


@pytest.mark.anyio
async def test_add_partner_categories_failure(client:AsyncClient):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    response = await client.post(url=url,json={"lame":"test_partner_category"},headers=headers)

    assert response.status_code == 422


@pytest.mark.anyio
async def test_add_partner_categories_unauthorized(client:AsyncClient):

    response = await client.post(url=url,json={"name":"test_partner_category"})

    assert response.status_code == 401

@pytest.mark.anyio
async def test_get_partner_categories_success(client:AsyncClient):
    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    await client.post(url=url, json={"name": "test_partner_category"}, headers=headers)

    response = await client.get(url=url)

    assert response.status_code == 200, f"Error Fetching Hotels {response.text}"


@pytest.mark.anyio
async def test_get_partner_categories_empty(client:AsyncClient):

    response = await client.get(url=url)

    assert response.status_code == 200, f"Error Fetching Hotels {response.text}"


