from pydantic import BaseModel

class UserCreate(BaseModel):
    name: str
    tel: str
    password: str

class UserLogin(BaseModel):
    tel: str
    password: str

class UserOut(BaseModel):
    id: int
    tel: str

    class Config:
        from_attributes = True