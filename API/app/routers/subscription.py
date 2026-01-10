from fastapi import APIRouter, HTTPException
from fastapi.responses import Response
from app.services.xui import XuiService

router = APIRouter(prefix="/subscription", tags=["Subscription"])

xui = XuiService

@router.get("/{uuid}")
def subscription(uuid: str):
	return xui.get_client_info(uuid, 1)
    # try:
    # data = xui.get_subscription(uuid)
    # return Response(content=data, media_type="text/plain")
    # except Exception:
    #     raise HTTPException(status_code=404)

@router.get("/connection/{sub_id}")
async def connection_url(sub_id: str):
    info = xui.get_connection_info(sub_id)
    return info