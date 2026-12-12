import hashlib
import hmac
import json
import time
from urllib.parse import parse_qs

from fastapi import Header, HTTPException

from .config import settings


def verify_telegram_init_data(init_data: str) -> dict:
    if not init_data:
        raise HTTPException(status_code=401, detail="Telegram auth data is missing")
    if not settings.bot_token:
        raise HTTPException(status_code=503, detail="BOT_TOKEN is not configured")

    values = parse_qs(init_data, keep_blank_values=True)
    received_hash = values.pop("hash", [None])[0]
    if not received_hash:
        raise HTTPException(status_code=401, detail="Invalid Telegram auth data")

    data_check_string = "\n".join(
        f"{key}={values[key][0]}" for key in sorted(values)
    )
    secret_key = hmac.new(
        b"WebAppData", settings.bot_token.encode(), hashlib.sha256
    ).digest()
    calculated_hash = hmac.new(
        secret_key, data_check_string.encode(), hashlib.sha256
    ).hexdigest()

    if not hmac.compare_digest(calculated_hash, received_hash):
        raise HTTPException(status_code=401, detail="Invalid Telegram signature")

    try:
        user = json.loads(values["user"][0])
    except (KeyError, json.JSONDecodeError):
        raise HTTPException(status_code=401, detail="Invalid Telegram user")

    auth_date = int(values.get("auth_date", ["0"])[0])
    if not auth_date or time.time() - auth_date > 24 * 60 * 60:
        raise HTTPException(status_code=401, detail="Telegram auth data expired")

    return user


def get_authenticated_user(x_telegram_init_data: str = Header(alias="X-Telegram-Init-Data")) -> dict:
    return verify_telegram_init_data(x_telegram_init_data)


def require_admin(user: dict) -> dict:
    telegram_id = int(user["id"])
    if telegram_id not in settings.admin_ids:
        raise HTTPException(status_code=403, detail="Administrator access required")
    return user

