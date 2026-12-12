import hmac
import httpx

from .config import settings


async def send_message(chat_id: int, text: str, button_text: str = "Mini app’ni ochish"):
    if not settings.bot_token:
        return
    url = f"https://api.telegram.org/bot{settings.bot_token}/sendMessage"
    payload = {
        "chat_id": chat_id,
        "text": text,
        "reply_markup": {
            "inline_keyboard": [[{
                "text": button_text,
                "web_app": {"url": settings.webapp_url},
            }]]
        },
    }
    async with httpx.AsyncClient(timeout=10) as client:
        await client.post(url, json=payload)


async def handle_update(update: dict):
    message = update.get("message") or {}
    text = message.get("text", "")
    chat_id = message.get("chat", {}).get("id")
    if chat_id and text.startswith("/start"):
        await send_message(
            chat_id,
            "Assalomu alaykum! GoKokand Mini App orqali sayohatingizni rejalashtiring.",
        )
