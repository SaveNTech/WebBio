import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parents[3] / ".env")

BOT_TOKEN: str = os.getenv("TOKEN", "")
BOT_USERNAME: str = os.getenv("BOT_USERNAME", "")
SECRET_KEY: str = os.getenv("SECRET_KEY", "change-me-in-production")
