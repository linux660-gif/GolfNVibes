from sqlalchemy import Integer, String, Boolean
from sqlalchemy.orm import Mapped, mapped_column

from app.db.database import Base

class User(Base):
    __tablename__ = "user"
    id:Mapped[int] = mapped_column(Integer,primary_key=True, index=True, autoincrement=True)
    name:Mapped[str] = mapped_column(String, index=True)
    role:Mapped[str] = mapped_column(String, index=True)
    is_active:Mapped[bool] = mapped_column(Boolean, index=True)
