from fastapi import APIRouter, Response, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi.responses import JSONResponse
from starlette import status
from app.cors.db.db import get_db
from app.schemas.auth import UserCreate, UserLogin, UserOut
from app.utils.manage_user import create_user, login_user
from app.utils.security import create_access_token

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register", tags=["auth"])
async def register_user(user: UserCreate, db: AsyncSession = Depends(get_db)):
    print(user, user.name, user.tel, user.password)
    if await create_user(user.name, user.tel, user.password, db):
        return JSONResponse(status_code=status.HTTP_201_CREATED,
                            headers={"Location": "/auth"},
                            content={"success": True})
    return JSONResponse(status_code=status.HTTP_302_FOUND, headers={"Location": "/auth"},
                        content={"success": False})

@router.post("/login", tags=["auth"])
async def login(data: UserLogin, db: AsyncSession = Depends(get_db)):
    user = await login_user(data.tel, data.password, db)
    if not user:
        return JSONResponse(status_code=status.HTTP_401_UNAUTHORIZED, headers={"Location": "/auth"},
                            content={"success": False})
    token = create_access_token({"sub": str(user.id)})
    print(f"Generated token: {token}")

    user_data = UserOut.model_validate(user)
    response = JSONResponse(content=user_data.model_dump())
    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        samesite="lax",
        secure=False,
        max_age=3600 * 24 * 7,
        path="/"
    )

    print("Cookie set successfully")
    return response