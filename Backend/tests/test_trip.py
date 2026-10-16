import datetime
from unittest.mock import AsyncMock

import pytest
from httpx import AsyncClient
from tests.conftest import auth_header,create_test_user,login_user


url = "api/v1/trip/"

data = {
        "first_name" : "John",
        "last_name" : "Doe",
        "email" : "johndoe@email.com",
        "phone_number" : "+1234586869504",
        "golfers" : 1,
        "non_golfers" : 1,
        "budget" : "1500-2500",
        "rounds" : 3,
        "experiences" :["experience 1"],
        "additional_specifications" : "test",
        "airport_transfers" : True,
        "start_date" : str(datetime.date.today()),
        "end_date" : str(datetime.date.today()),
        "hotel_id" : 1,
        "flights" : True,
        "destination_id" : 1,
        "other_destination" : "",
        "continent_id" : 1,
        "flexible_dates" : True,
        "reference_number" : "reference_number",

}

@pytest.mark.anyio
async def test_add_custom_trip(client: AsyncClient,mock_send_custom_trip_confirmation:AsyncMock):

    await create_test_user(client)

    token = await login_user(client)

    headers = auth_header(token)

    await client.post(url= "/api/v1/trip/destination/continent/",json={"name": "test_continent"},headers=headers)

    await client.post(url= "/api/v1/trip/destination/",json={"name": "test_destination", 'continent_id': 1},headers=headers)

    await client.post("/api/v1/trip/hotel/", json={'name': "test"},headers=headers)

    response = await client.post(url,json=data)

    mock_send_custom_trip_confirmation.assert_awaited_once()

    print(response.text)

    assert response.status_code == 201
