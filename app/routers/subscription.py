from fastapi import APIRouter, HTTPException
from fastapi.responses import Response
from app.services.xui import XUIService

router = APIRouter(prefix="/subscription", tags=["Subscription"])

xui = XUIService()

@router.get("/{uuid}")
def subscription(uuid: str):
    try:
        data = xui.get_subscription(uuid)
        return Response(content=data, media_type="text/plain")
    except Exception:
        raise HTTPException(status_code=404)