from fastapi import APIRouter, Depends, HTTPException, Cookie, Request, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas import UserOut
from app.schemas.server import ServerCreate, ServerOut
from app.schemas.user import UserOut as SUserOut, UserWithVpnOut
from app.cors.db.db import get_db
from app.services.xui import XuiService
from app.utils.admin_security import get_current_admin
from app.utils.manage_server import get_servers, get_servers_by_user_id, add_server
from app.utils.manage_user import get_user_by_id, get_users
from app.utils.security import get_current_user

router = APIRouter(prefix="/admin", tags=["admin"])

@router.get("/check_token")
async def check_token_admin(admin = Depends(get_current_admin)):
	return {"status": "success"}

@router.get("/users")
async def get_all_users(admin = Depends(get_current_admin), db: AsyncSession = Depends(get_db)):
	users = await get_users(db)
	response = []
	for user in users:
		response.append(
			UserWithVpnOut(
					user=user,
					vpn_clients=user.vpn_clients  # relationship
			)
		)

	return response

@router.get("/servers")
async def get_all_servers(admin = Depends(get_current_admin), db: AsyncSession = Depends(get_db)):
	servers = await get_servers(db)
	response = []
	for server in servers:
		response.append(
			ServerOut.model_validate(server)
		)
	return response

@router.post("/servers/add")
async def add_servers(data: ServerCreate, admin = Depends(get_current_admin), db: AsyncSession = Depends(get_db)):
	response = await add_server(data, db)
	if response:
		return ServerOut.model_validate(response)
	return {"success": False}

@router.get("/server/status")
async def status_server():
	return {"success": True, "status": XuiService.server_status()}