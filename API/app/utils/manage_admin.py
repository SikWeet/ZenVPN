import json
from fastapi import HTTPException
from app.cors.db.models import Admin
from sqlalchemy import select
from app.cors.db.db import get_db
from app.utils.security import hash_password

async def exists_admin(data, db):
	result = await db.execute(
		select(Admin).where(
			(Admin.username == data.username) | (Admin.email == data.email)
		)
	)
	if result.scalar_one_or_none():
		raise HTTPException(status_code=400, detail="Пользователь уже существует")
	
async def add_admin(data, totp_secret, backup_codes, db):
	admin = Admin(
		username=data.username,
		email=data.email,
		password_hash=hash_password(data.password),
		totp_secret=totp_secret,
		totp_enabled=True,
		backup_codes=json.dumps(backup_codes)
	)
	
	db.add(admin)
	await db.commit()
	await db.refresh(admin)
	return admin