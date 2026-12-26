from sqlalchemy import Integer
from sqlalchemy.orm import Mapped, mapped_column

from app.db.database import Base

class Mpesa(Base):
    __tablename__ = "mpesapayments"
    id:Mapped[int] = mapped_column(Integer, primary_key=True)