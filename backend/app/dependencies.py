import jwt
from fastapi import Header, HTTPException
from app.models.schemas import TelegramUser
from app.config import SECRET_KEY


async def get_user(authorization: str = Header(None)) -> TelegramUser:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = authorization.removeprefix("Bearer ")
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        return TelegramUser(**payload)
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")
