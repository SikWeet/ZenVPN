from fastapi import APIRouter, Depends
from app.services.xui import XUIService

router = APIRouter(prefix="/vpn", tags=["VPN"])

xui = XUIService()

@router.post("/create")
def create_vpn_client(user_id: int):
    inbound_id = 1  # основной inbound
    client_uuid = xui.add_client(
        inbound_id=inbound_id,
        client_uuid=None,
        email=f"user_{user_id}"
    )
    return {"status": "ok"}