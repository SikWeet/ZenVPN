from datetime import datetime
from pydantic import BaseModel, Field
from typing import List, Optional

class ServerCreate(BaseModel):
	name: str
	country: str
	city: str
	ip: str
	inbound_id: int
	load: int
	status: str

class ServerOut(BaseModel):
	id: int
	name: str
	country: str
	city: str
	ip: str
	inbound_id: int
	load: int
	ping: Optional[int | float] = None
	status: str
	created_at: datetime
	updated_at: datetime

	class Config:
		from_attributes = True