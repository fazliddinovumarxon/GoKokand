from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    bot_token: str = ""
    bot_webhook_secret: str = "change-this-long-random-secret"
    admin_telegram_ids: str = ""
    webapp_url: str = "http://localhost:5173"
    cors_origins: str = "http://localhost:5173"
    database_url: str = "sqlite:///./gokokand.db"

    @property
    def admin_ids(self) -> set[int]:
        return {
            int(value.strip())
            for value in self.admin_telegram_ids.split(",")
            if value.strip()
        }


settings = Settings()

