from pydantic import BaseModel
from typing import Optional


class TelegramUser(BaseModel):
    id: int
    first_name: str
    last_name: Optional[str] = None
    username: Optional[str] = None


class WidgetAuthData(BaseModel):
    id: int
    first_name: str
    last_name: Optional[str] = None
    username: Optional[str] = None
    photo_url: Optional[str] = None
    auth_date: int
    hash: str


class TMAAuthData(BaseModel):
    init_data: str


class TokenResponse(BaseModel):
    token: str
    user: TelegramUser


class ContactForm(BaseModel):
    message: str
