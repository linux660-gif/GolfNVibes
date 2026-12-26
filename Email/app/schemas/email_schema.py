from datetime import date

from pydantic import BaseModel, EmailStr


class EmailBase(BaseModel):
    email: EmailStr
    name: str

class TripEmailConfirmation(BaseModel):
    email_to: EmailStr
    destination: str
    first_name: str
    second_name: str
    reference: str
    start_date: date
    end_date: date

class MembershipEmailConfirmation(BaseModel):
    email_to: EmailStr
    club: str
    full_name: str

class HostEmailConfirmation(BaseModel):
    email_to: EmailStr
    company: str
    full_name: str


class InquiryEmailConfirmation(BaseModel):
    email_to: EmailStr
    topic: str
    full_name: str

class PartnerEmailConfirmation(BaseModel):
    email_to: EmailStr
    partner: str
    partner_type: str

