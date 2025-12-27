from pydantic import BaseModel

class Settings(BaseModel):
    DATABASE_URL: str = "postgresql+asyncpg://postgres:1111@localhost/zenvpn"
    REDIS_URL: str = "redis://localhost:6379/0"

    XUI_BASE_URL: str = "https://192.109.206.253:14018/bQGpV1cIY93kT4kua8/"
    # XUI_BASE_URL: str = "panel/api/inbounds/list"
    XUI_USERNAME: str = "BayCIB6tgc"
    XUI_PASSWORD: str = "z2sNIUxtzI"

    SECRET_KEY: str = "0be08a0508204af2fe97b202ea2c9f669c703ddb55ff7a700c86e132440abc02ab24576ba48dc167630ca4ec5a377c55308b93f39c7804be"

    class Config:
        env_file = ".env"

settings = Settings()