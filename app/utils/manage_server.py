from typing import List, Sequence

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.cors.db.models import VPNClient
from .transform import server_to_dict


async def get_servers_by_user_id(user_id: int, db: AsyncSession) -> List[VPNClient] | List[None]:
    result = await db.execute(
        select(VPNClient)
        .options(selectinload(VPNClient.server))
        .where(VPNClient.user_id == user_id))
    vpn_clients: Sequence[VPNClient] = result.scalars().all()
    servers = []
    for vpn_client in vpn_clients:
        servers.append(server_to_dict(vpn_client.server))
    return servers