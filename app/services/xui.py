import json
import httpx
from app.config import settings

class XUIService:
    pass
    # def __init__(self):
    #     self.client = httpx.Client(base_url=settings.XUI_BASE_URL,
    #                                verify=False,
    #                                timeout=10)
    #     self._login()
    #
    # def _login(self):
    #     r = self.client.post(
    #         "/login",
    #         json={
    #             "username": settings.XUI_USERNAME,
    #             "password": settings.XUI_PASSWORD
    #         }
    #     )
    #     r.raise_for_status()
    #
    # def list_inbounds(self):
    #     r = self.client.get("/panel/api/inbounds/list")
    #     r.raise_for_status()
    #     return r.json()["obj"]
    #
    # def add_client(self, inbound_id: int, client_uuid: str, email: str):
    #     payload = {
    #         "id": inbound_id,
    #         "settings": json.dumps({
    #             "clients": [{
    #                 "id": client_uuid,
    #                 "email": email,
    #                 "limitIp": 1,
    #                 "totalGB": 50,
    #                 "expiryTime": 0
    #             }]
    #         })
    #     }
    #
    #     r = self.client.post("/panel/api/inbounds/addClient", data=payload)
    #     r.raise_for_status()
    #
    # def get_subscription(self, client_uuid: str) -> bytes:
    #     r = self.client.get(f"/sub/{client_uuid}")
    #     r.raise_for_status()
    #     return r.content
