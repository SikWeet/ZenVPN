from fastapi import APIRouter, Depends, HTTPException, Cookie
from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas import UserOut
from app.schemas.user import UserOut as SUserOut
from app.cors.db.db import get_db
from app.schemas.user import UserWithVpnOut, VpnClientOut
from app.utils.manage_server import get_servers_by_user_id
from app.utils.manage_user import get_user_by_id
from app.utils.security import get_current_user
from app.utils.utils import get_ping, get_ping_ms

router = APIRouter(prefix="/users", tags=["users"])

@router.get("/check_token", tags=["users"])
async def check_token_user(current_user = Depends(get_current_user)):
    return {"status": "success"}

@router.get("/me", response_model=UserWithVpnOut, tags=["users"])
async def get_current_user_endpoint(current_user = Depends(get_current_user), db: AsyncSession = Depends(get_db)):
    user = await get_user_by_id(current_user.get('user_id'), db)
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    servers = await get_servers_by_user_id(int(user.id), db)

    vpn_out_list = []
    for vc in servers:
        ping_value = get_ping_ms(vc.server.ip)
        obj = VpnClientOut.model_validate(vc)
        obj.server.ping = ping_value 
        vpn_out_list.append(obj)

    return {
    "user": SUserOut.model_validate(user),
    "vpn_clients": vpn_out_list
}