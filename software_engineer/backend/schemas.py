from pydantic import BaseModel, ConfigDict
from typing import Optional


class UserCreate(BaseModel):
    email: str
    password: str


class UserOut(BaseModel):
    id: int
    email: str

    model_config = ConfigDict(from_attributes=True)


class ResourceCreate(BaseModel):
    name: str
    description: Optional[str] = None


class ResourceOut(ResourceCreate):
    id: int

    model_config = ConfigDict(from_attributes=True)


class BookingCreate(BaseModel):
    resource_id: int


class BookingOut(BookingCreate):
    id: int
    user_id: int

    model_config = ConfigDict(from_attributes=True)
