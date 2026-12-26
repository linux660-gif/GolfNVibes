

from pydantic import BaseModel

class ClubCreate(BaseModel):
    name:str
class ClubResponse(ClubCreate):
    id:int


