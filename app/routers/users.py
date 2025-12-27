from fastapi import APIRouter, Depends, HTTPException, Cookie
from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas import UserOut
from app.cors.db.db import get_db
from app.utils.manage_server import get_servers_by_user_id
from app.utils.manage_user import get_user_by_id
from app.utils.security import get_current_user

router = APIRouter(prefix="/users", tags=["users"])

# @router.get("/me", response_model=UserOut, tags=["users"])
# async def get_current_user_endpoint(
#     current_user = Depends(get_current_user)
# ):
#     print(current_user)
#     return current_user
#     return UserOut.model_validate(current_user)

@router.get("/me", response_model=UserOut, tags=["users"])
async def get_current_user_endpoint(access_token: str | None = Cookie(default=None), db: AsyncSession = Depends(get_db)):
    if access_token is None:
        raise HTTPException(status_code=401, detail="Not authenticated")

    payload = await get_current_user(access_token)
    user_id = int(payload.get("user_id"))

    user = await get_user_by_id(user_id, db)
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    servers = await get_servers_by_user_id(int(user.id), db)

    return {
        "user": UserOut.model_validate(user).model_dump(),
        "servers": servers
    }