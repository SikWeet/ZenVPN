from datetime import datetime
from pydantic import BaseModel, Field
from typing import List

from app.schemas.server import ServerOut

class VpnClientOut(BaseModel):
    id: int
    user_id: int
    server_id: int
    uuid: str
    inbound_id: int
    enabled: bool
    expires_at: datetime
    created_at: datetime
    server: ServerOut

    class Config:
        from_attributes = True

class UserOut(BaseModel):
    id: int
    name: str
    tel: str
    created_at: datetime

    class Config:
        from_attributes = True

class UserWithVpnOut(BaseModel):
    user: UserOut
    vpn_clients: List[VpnClientOut] = Field(default_factory=list)