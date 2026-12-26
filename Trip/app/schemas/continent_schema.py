from typing import List

from pydantic import BaseModel, ConfigDict


class Continent(BaseModel):
    name:str

    model_config = ConfigDict(from_attributes=True)

class ContinentResponse(Continent):
    id:int

