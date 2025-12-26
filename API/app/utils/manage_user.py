import asyncpg.exceptions
import sqlalchemy.dialects.postgresql.asyncpg
from sqlalchemy.exc import IntegrityError
from app.db import AsyncSessionLocal, engine
from app.models import User, Base
from app.utils.security import hash_password, generate_fernet_key

async def create_user(tel: int, password: str):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    try:
        async with AsyncSessionLocal() as session:
            fernet_key = generate_fernet_key()
            new_user = User(
                tel=tel,
                password_hash=hash_password(password),
                fernet_key=fernet_key
            )
            session.add(new_user)
            await session.commit()
        return True
    except IntegrityError:
        await session.rollback()
        return False

async def get_user_by_id(user_id: int) -> User | None:
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as session:
        result = await session.get(User, user_id)
        return result
