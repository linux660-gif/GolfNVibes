from datetime import date

from pydantic import BaseModel, EmailStr



class TournamentBase(BaseModel):
    pass


class TournamentCreate(TournamentBase):
    name: str
    date: date
    location:str
    description: str
    stripe_product_id: str | None
    amount: float
    spots: int


class TournamentUpdate(TournamentBase):
    pass


class TournamentResponse(TournamentBase):
    name: str
    date: date
    location: str
    description: str
    amount: float
    spots: int
    tournament_reference: str


class TournamentHost(BaseModel):
    full_name:str
    email: EmailStr
    company:str
    classification_id:int
    guest_id:int
    vision:str

class TournamentBook(BaseModel):
    full_name:str
    email:EmailStr
    phone_number:str
    checkout_id:str
    amount:float
    payment_method_id:int
    status:str
    tournament_reference:str




