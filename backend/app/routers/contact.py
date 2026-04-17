from fastapi import APIRouter, Depends

from app.dependencies import get_user
from app.models.schemas import ContactForm, TelegramUser

router = APIRouter(prefix="/api/contact", tags=["contact"])


@router.post("")
async def submit_contact(form: ContactForm, user: TelegramUser = Depends(get_user)):
    # TODO: отправить уведомление через бота
    print(f"[contact] from {user.username or user.id}: {form.message}")
    return {"status": "ok"}
