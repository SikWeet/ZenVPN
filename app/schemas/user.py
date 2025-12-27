from pydantic import BaseModel
from typing import List

class ServerOut(BaseModel):
    id: int
    name: str
    country: str
    city: str
    ip: str
    ping: int
    status: str
    load: int
    protocol: str
    port: int

    class Config:
        from_attributes = True

class UserOut(BaseModel):
    id: int
    name: str
    tel: str

    class Config:
        from_attributes = True

class UserMeResponse(BaseModel):
    user: UserOut
    servers: List[ServerOut]