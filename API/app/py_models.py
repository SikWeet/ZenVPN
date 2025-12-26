from pydantic import BaseModel

class UserCreate(BaseModel):
    tel: int
    password: str