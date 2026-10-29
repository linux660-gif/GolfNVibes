from fastapi import APIRouter
from fastapi.requests import Request
from fastapi.responses import RedirectResponse
from starlette.templating import Jinja2Templates

from app.schemas.paypal_schema import CreateOrderPayload
from app.clients.paypal import PayPalClient

templates = Jinja2Templates(directory="app/templates")

router = APIRouter(prefix="/paypal", tags=["Paypal"])
paypal = PayPalClient()

payload = {
  "intent": "CAPTURE",
  "payment_source": {
    "paypal": {
      "experience_context": {
        "payment_method_preference": "IMMEDIATE_PAYMENT_REQUIRED",
        "landing_page": "LOGIN",
        "shipping_preference": "GET_FROM_FILE",
        "user_action": "PAY_NOW",
        "return_url": "http://127.0.0.1:8000/capture-order/",
        "cancel_url": "http://127.0.0.1:8000/cancel"
      }
    }
  },
  "purchase_units": [
    {
      "invoice_id": "90210",
      "amount": {
        "currency_code": "USD",
        "value": "230.00",
        "breakdown": {
          "item_total": {
            "currency_code": "USD",
            "value": "220.00"
          },
          "shipping": {
            "currency_code": "USD",
            "value": "10.00"
          }
        }
      },
      "items": [
        {
          "name": "T-Shirt",
          "description": "Super Fresh Shirt",
          "unit_amount": {
            "currency_code": "USD",
            "value": "20.00"
          },
          "quantity": "1",
          "category": "PHYSICAL_GOODS",
          "sku": "sku01",
          "image_url": "https://example.com/static/images/items/1/tshirt_green.jpg",
          "url": "https://example.com/url-to-the-item-being-purchased-1",
          "upc": {
            "type": "UPC-A",
            "code": "123456789012"
          }
        },
        {
          "name": "Shoes",
          "description": "Running, Size 10.5",
          "sku": "sku02",
          "unit_amount": {
            "currency_code": "USD",
            "value": "100.00"
          },
          "quantity": "2",
          "category": "PHYSICAL_GOODS",
          "image_url": "https://example.com/static/images/items/1/shoes_running.jpg",
          "url": "https://example.com/url-to-the-item-being-purchased-2",
          "upc": {
            "type": "UPC-A",
            "code": "987654321012"
          }
        }
      ]
    }
  ]
}



@router.get("/create-order")
async def create_order():

    result = await paypal.create_order(payload=payload)

    return RedirectResponse(result["links"][1]['href'])




@router.post("/capture-order/{order_id}")
async def capture_order(order_id: str):

    return await paypal.capture_order(order_id)




