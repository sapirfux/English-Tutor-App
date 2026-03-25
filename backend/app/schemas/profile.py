from pydantic import BaseModel
from datetime import datetime


class ProfileCreate(BaseModel):
    name: str
    avatar: str = "🧒"


class ProfileResponse(BaseModel):
    id: str
    name: str
    avatar: str
    created_at: datetime

    model_config = {"from_attributes": True}
