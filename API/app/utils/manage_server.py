from typing import List, Sequence

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import selectinload

from app.cors.db.models import Server, VPNClient
from app.schemas.server import ServerCreate
from .transform import server_to_dict


async def get_servers_by_user_id(user_id: int, db: AsyncSession) -> List[VPNClient] | List[None]:
    result = await db.execute(
        select(VPNClient)
        .options(selectinload(VPNClient.server))
        .where(VPNClient.user_id == user_id))
    vpn_clients: list[VPNClient] = result.scalars().all()
    return vpn_clients

async def get_servers(db: AsyncSession):
    result = await db.execute(
        select(Server)
    )
    servers = result.scalars().all()
    return servers

async def add_server(data: ServerCreate, db: AsyncSession):
    server = Server(
        name=data.name,
        country=data.country,
        city=data.city,
        ip=data.ip,
        inbound_id=data.inbound_id,
        load=data.load,
        status=data.status
    )
    try:
        db.add(server)
        await db.commit()
        await db.refresh(server)
        return server
    except IntegrityError:
        await db.rollback()
        return False