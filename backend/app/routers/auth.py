import hashlib
import hmac
import json
import time
from urllib.parse import parse_qsl, unquote

import jwt
from fastapi import APIRouter, HTTPException

from app.config import BOT_TOKEN, SECRET_KEY
from app.models.schemas import TelegramUser, WidgetAuthData, TMAAuthData, TokenResponse

router = APIRouter(prefix="/api/auth", tags=["auth"])


def _create_token(user: TelegramUser) -> str:
    return jwt.encode(user.model_dump(), SECRET_KEY, algorithm="HS256")


def _verify_widget(data: WidgetAuthData) -> bool:
    fields = {"id": str(data.id), "first_name": data.first_name, "auth_date": str(data.auth_date)}
    if data.last_name:
        fields["last_name"] = data.last_name
    if data.username:
        fields["username"] = data.username
    if data.photo_url:
        fields["photo_url"] = data.photo_url

    check_string = "\n".join(f"{k}={v}" for k, v in sorted(fields.items()))
    secret_key = hashlib.sha256(BOT_TOKEN.encode()).digest()
    expected = hmac.new(secret_key, check_string.encode(), hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, data.hash)


def _verify_init_data(init_data: str) -> dict:
    params = dict(parse_qsl(unquote(init_data), keep_blank_values=True))
    received_hash = params.pop("hash", "")
    check_string = "\n".join(f"{k}={v}" for k, v in sorted(params.items()))
    secret_key = hmac.new(b"WebAppData", BOT_TOKEN.encode(), hashlib.sha256).digest()
    expected = hmac.new(secret_key, check_string.encode(), hashlib.sha256).hexdigest()
    if not hmac.compare_digest(expected, received_hash):
        raise ValueError("Invalid hash")
    return json.loads(params.get("user", "{}"))


@router.post("/widget", response_model=TokenResponse)
async def auth_widget(data: WidgetAuthData):
    if time.time() - data.auth_date > 86400:
        raise HTTPException(400, "Auth data expired")
    if not _verify_widget(data):
        raise HTTPException(401, "Invalid auth data")
    user = TelegramUser(
        id=data.id,
        first_name=data.first_name,
        last_name=data.last_name,
        username=data.username,
    )
    return TokenResponse(token=_create_token(user), user=user)


@router.post("/tma", response_model=TokenResponse)
async def auth_tma(data: TMAAuthData):
    try:
        user_data = _verify_init_data(data.init_data)
    except ValueError:
        raise HTTPException(401, "Invalid initData")
    user = TelegramUser(
        id=user_data["id"],
        first_name=user_data.get("first_name", ""),
        last_name=user_data.get("last_name"),
        username=user_data.get("username"),
    )
    return TokenResponse(token=_create_token(user), user=user)
