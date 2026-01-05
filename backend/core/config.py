import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    GOOGLE_CREDENTIALS_PATH: str = "credentials.json"
    SHEET_ID: str
    SHEET_NAME: str = "Main_Data"

    class Config:
        env_file = ".env"

settings = Settings()
