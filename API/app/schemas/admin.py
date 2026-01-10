from pydantic import BaseModel, EmailStr
from datetime import datetime

class AdminCreate(BaseModel):
	username: str
	email: EmailStr
	password: str

class AdminLogin(BaseModel):
	email: EmailStr
	password: str

class Admin2FAVerify(BaseModel):
	temp_token: str
	code: str

class AdminOut(BaseModel):
	id: int
	username: str
	email: str
	role: str
	is_active: bool
	totp_enabled: bool
	last_login: datetime | None
	
	class Config:
		from_attributes = True