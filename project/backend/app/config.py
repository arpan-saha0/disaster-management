from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "AI Disaster Management System"
    debug: bool = True
    database_url: str = "sqlite:///./disaster.db"
    ollama_base_url: str = "http://localhost:11434"
    cors_origins: str = "http://localhost:5173"

    class Config:
        env_file = ".env"


settings = Settings()
