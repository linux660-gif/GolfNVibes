from pydantic import BaseModel


class PaymentMethod(BaseModel):
    name: str

class PaymentMethodResponse(BaseModel):
    id:int
    method: str


    
