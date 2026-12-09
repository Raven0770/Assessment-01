
# * Load .env variables (DB_URL, JWT_SECRET, EXPIRE_MINS)

from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    database_url: str

    model_config = SettingsConfigDict(
        env_file='.env',
        env_file_encoding='utf-8',
        env_file_depth=10,
        extra='ignore'
    )

settings = Settings()

