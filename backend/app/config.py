from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql://postgres:SFGsql94@localhost:5432/english_tutor"
    cors_origins: list[str] = ["http://localhost:5173"]
    secret_key: str = "dev-secret-key"

    class Config:
        env_file = ".env"


settings = Settings()
