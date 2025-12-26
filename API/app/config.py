from pydantic import BaseModel

class Settings(BaseModel):
    DATABASE_URL: str = "postgresql+asyncpg://postgres:1111@localhost/zenvpn"
    REDIS_URL: str = "redis://localhost:6379/0"

    XUI_BASE_URL: str = "https://192.109.206.253:14018/bQGpV1cIY93kT4kua8/"
    # XUI_BASE_URL: str = "panel/api/inbounds/list"
    XUI_USERNAME: str = "BayCIB6tgc"
    XUI_PASSWORD: str = "z2sNIUxtzI"

    class Config:
        env_file = ".env"

settings = Settings()