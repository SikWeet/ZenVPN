from fastapi import APIRouter, Depends, HTTPException, status, Response, Request
from fastapi.encoders import jsonable_encoder
from fastapi.responses import JSONResponse
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from datetime import datetime, timedelta
import json

from app.schemas import AdminLogin, Admin2FAVerify, AdminOut, AdminCreate
from app.cors.db.models import Admin
from app.cors.db.db import get_db
from app.utils.admin_security import (
	generate_totp_secret,
	generate_qr_code,
	generate_backup_codes,
	verify_totp,
	create_temp_2fa_token,
	verify_temp_2fa_token,
	log_admin_action
)
from app.utils.manage_admin import add_admin, exists_admin
from app.utils.security import verify_password, hash_password, create_access_token

router = APIRouter(prefix="/admin/auth", tags=["admin-auth"])

@router.post("/register")
async def register_admin(
	data: AdminCreate,
	db: AsyncSession = Depends(get_db)
):
	"""Регистрация нового администратора (только для суперадмина)"""
	await exists_admin(data, db)
	
	# Генерация TOTP секрета
	totp_secret = generate_totp_secret()
	backup_codes = generate_backup_codes()
	
	admin = await add_admin(data, totp_secret, backup_codes, db)
	
	# Генерация QR кода
	qr_code = generate_qr_code(data.email, totp_secret)
	
	return {
		"admin": AdminOut.model_validate(admin).model_dump(),
		"qr_code": qr_code,
		"secret": totp_secret,
		"backup_codes": backup_codes,
		"message": "Сохраните QR код и резервные коды в безопасном месте!"
	}

@router.post("/login")
async def admin_login(
	data: AdminLogin,
	request: Request,
	db: AsyncSession = Depends(get_db)
):
	"""Первый шаг логина - проверка пароля"""
	
	# Получаем админа
	result = await db.execute(
		select(Admin).where(Admin.email == data.email)
	)
	admin = result.scalar_one_or_none()
	
	if not admin:
		raise HTTPException(status_code=401, detail="Неверные данные")
	
	# Проверка блокировки
	if admin.locked_until and admin.locked_until > datetime.utcnow():
		raise HTTPException(
			status_code=429,
			detail=f"Аккаунт заблокирован до {admin.locked_until}"
		)
	
	# Проверка пароля
	if not verify_password(data.password, admin.password_hash):
		admin.failed_login_attempts += 1
		
		# Блокировка после 5 попыток
		if admin.failed_login_attempts >= 5:
			admin.locked_until = datetime.utcnow() + timedelta(minutes=30)
		
		await db.commit()
		raise HTTPException(status_code=401, detail="Неверные данные")
	
	# Проверка активности
	if not admin.is_active:
		raise HTTPException(status_code=403, detail="Аккаунт деактивирован")
	
	# Требуем 2FA
	temp_token = create_temp_2fa_token(admin.id)
	
	return {
		"require_2fa": True,
		"temp_token": temp_token,
		"message": "Введите код из Google Authenticator"
	}

@router.post("/verify-2fa", response_model=AdminOut)
async def verify_2fa(
	data: Admin2FAVerify,
	response: Response,
	request: Request,
	db: AsyncSession = Depends(get_db)
):
	"""Второй шаг логина - проверка 2FA кода"""
	
	# Проверяем временный токен
	admin_id = verify_temp_2fa_token(data.temp_token)
	
	result = await db.execute(
		select(Admin).where(Admin.id == admin_id)
	)
	admin = result.scalar_one_or_none()
	
	if not admin:
		raise HTTPException(status_code=404, detail="Администратор не найден")
	
	# Проверяем TOTP код
	if not verify_totp(admin.totp_secret, data.code):
		# Можно проверить резервные коды
		backup_codes = json.loads(admin.backup_codes) if admin.backup_codes else []
		if data.code in backup_codes:
			# Удаляем использованный код
			backup_codes.remove(data.code)
			admin.backup_codes = json.dumps(backup_codes)
			await db.commit()
		else:
			raise HTTPException(status_code=401, detail="Неверный код")
	
	# Успешный вход
	admin.failed_login_attempts = 0
	admin.locked_until = None
	admin.last_login = datetime.utcnow()
	admin.last_login_ip = request.client.host
	await db.commit()
	
	# Логируем вход
	await log_admin_action(admin.id, "login", request, db)
	
	# Создаём полноценный токен
	token = create_access_token({"sub": str(admin.id)})
	
	response.set_cookie(
		key="admin_token",
		value=token,
		httponly=True,
		samesite="lax",
		secure=False,  # True в продакшене
		max_age=3600 * 8  # 8 часов
	)
	
	return jsonable_encoder(admin)

@router.post("/logout")
async def admin_logout(response: Response):
	response.delete_cookie("admin_token")
	return {"message": "Вы вышли из системы"}