from app.cors import Server
from app.utils.utils import get_ping


def server_to_dict(server: Server) -> dict:
    return {
        "id": server.id,
        "name": server.name,
        "country": server.country,
        "city": server.city,
        "ip": server.ip,
        "ping": get_ping(server.ip),
        "status": server.status,
        "load": server.load,
    }