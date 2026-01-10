import pyotp
import qrcode
import io
import base64
import json
from fastapi import Cookie, Depends, HTTPException, status, Request
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import datetime, timedelta
from app.cors.db.models import Admin, AdminLog
from app.cors.db.db import get_db
from app.utils.security import verify_password, hash_password, create_access_token, decode_token

# Генерация секрета для Google Authenticator
def generate_totp_secret() -> str:
	return pyotp.random_base32()

# Генерация QR кода для Google Authenticator
def generate_qr_code(email: str, secret: str, issuer: str = "ZenVPN") -> str:
	"""Возвращает base64 QR код"""
	totp = pyotp.TOTP(secret)
	uri = totp.provisioning_uri(name=email, issuer_name=issuer)
	
	qr = qrcode.QRCode(version=1, box_size=10, border=5)
	qr.add_data(uri)
	qr.make(fit=True)
	
	img = qr.make_image(fill_color="black", back_color="white")
	
	buffer = io.BytesIO()
	img.save(buffer, format="PNG")
	img_str = base64.b64encode(buffer.getvalue()).decode()
	
	return f"data:image/png;base64,{img_str}"

# Генерация резервных кодов
def generate_backup_codes(count: int = 10) -> list[str]:
	"""Генерирует резервные коды для восстановления доступа"""
	import secrets
	codes = []
	for _ in range(count):
		code = '-'.join([''.join(secrets.choice('0123456789') for _ in range(4)) for _ in range(2)])
		codes.append(code)
	return codes

# Проверка TOTP кода
def verify_totp(secret: str, code: str) -> bool:
	totp = pyotp.TOTP(secret)
	return totp.verify(code, valid_window=1)  # valid_window=1 дает +/-30 секунд

# Создание временного токена для 2FA
def create_temp_2fa_token(admin_id: int) -> str:
	return create_access_token(
		{"sub": str(admin_id), "type": "2fa_temp"},
		expires_minutes=5
	)

# Проверка временного токена
def verify_temp_2fa_token(token: str) -> int:
	try:
		payload = decode_token(token)
		if payload.get("type") != "2fa_temp":
			raise HTTPException(status_code=401, detail="Неверный тип токена")
		return int(payload.get("sub"))
	except Exception as e:
		print("e ", e)
		raise HTTPException(status_code=401, detail="Недействительный токен")

# Dependency для проверки админа
async def get_current_admin(
	admin_token: str | None = Cookie(default=None),
	db: AsyncSession = Depends(get_db)
) -> Admin:
	if not admin_token:
		raise HTTPException(
			status_code=status.HTTP_401_UNAUTHORIZED,
			detail="Не авторизован"
		)
	
	try:
		payload = decode_token(admin_token)
		print(int(payload.get("sub")))
		admin_id = int(payload.get("sub"))
	except:
		raise HTTPException(
			status_code=status.HTTP_401_UNAUTHORIZED,
			detail="Недействительный токен"
		)
	
	result = await db.execute(
		select(Admin).where(Admin.id == admin_id)
	)
	admin = result.scalar_one_or_none()
	
	if not admin or not admin.is_active:
		raise HTTPException(
			status_code=status.HTTP_403_FORBIDDEN,
			detail="Доступ запрещён"
		)
	
	return admin

# Логирование действий админа
async def log_admin_action(
	admin_id: int,
	action: str,
	request: Request,
	db: AsyncSession,
	resource: str = None,
	resource_id: int = None,
	details: dict = None
):
	log = AdminLog(
		admin_id=admin_id,
		action=action,
		resource=resource,
		resource_id=resource_id,
		ip_address=request.client.host,
		user_agent=request.headers.get("user-agent"),
		details=json.dumps(details) if details else None
	)
	db.add(log)
	await db.commit()