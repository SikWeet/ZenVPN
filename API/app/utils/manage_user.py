from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession
from app.cors.db.db import AsyncSessionLocal, engine
from app.cors.db.models import User, Base
from app.utils.security import hash_password, generate_fernet_key, verify_password


async def create_user(name: str, tel: str, password: str, db: AsyncSession):
    result = await db.execute(
        select(User).where(User.tel == tel)
    )
    existing_user = result.scalar_one_or_none()
    if existing_user:
        raise HTTPException(status_code=400, detail="User exists")
    user = User(
        name=name,
        tel=tel,
        password_hash=hash_password(password),
        fernet_key=generate_fernet_key()
    )
    try:
        db.add(user)
        await db.commit()
        await db.refresh(user)
        return user
    except IntegrityError:
        await db.rollback()
        return False

async def login_user(tel: str, password: str, db: AsyncSession):
    result = await db.execute(
        select(User).where(User.tel == tel)
    )
    existing_user = result.scalar_one_or_none()
    print(existing_user)
    if not existing_user or not verify_password(password, str(existing_user.password_hash)):
        raise HTTPException(401, "Invalid credentials")
    return existing_user

async def get_user_by_id(user_id: int, db: AsyncSession) -> User | None:
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user

async def get_users(db: AsyncSession):
    result = await db.execute(
        select(User).options(selectinload(User.vpn_clients))
    )
    users = result.scalars().all()
    return users