from fastapi import APIRouter
from fastapi.responses import JSONResponse
from starlette import status

from app.py_models import UserCreate
from app.utils.manage_user import create_user, get_user_by_id

router = APIRouter(prefix="/users", tags=["users"])

@router.post("/register", tags=["users"])
async def register_user(user: UserCreate):
    if await create_user(user.tel, user.password):
        return JSONResponse(status_code=status.HTTP_201_CREATED,
                            headers={"Location": "/users"},
                            content={"success": True})
    return JSONResponse(status_code=status.HTTP_302_FOUND, headers={"Location": "/users"},
                        content={"success": False})

@router.get("/get", tags=["users"])
async def get_user(user_id: int):
    if user := await get_user_by_id(user_id):
        return JSONResponse(status_code=status.HTTP_200_OK,
                            headers={"Location": "/users"},
                            content={
                                    "id": user.id,
                                    "tel": getattr(user, "tel", None),
                                    "fernet_key": user.fernet_key,
                                    "created_at": user.created_at.isoformat()
                                })
    return JSONResponse(status_code=status.HTTP_404_NOT_FOUND,
                        headers={"Location": "/users"},
                        content={"success": False})
