from typing import Optional
from fastapi.responses import JSONResponse
from fastapi import status
from ping3 import ping


def get_ping(ip, is_dict: bool = False):
    try:
        response = ping(str(ip), timeout=4)
        if response is not None:
            if is_dict:
                return {
                    "ping": round(response * 1000, 2),
                    "status": "success"
                }
            return JSONResponse(status_code=status.HTTP_200_OK,
                            headers={"Location": "/"},
                            content={
                                "status": "success",
                                "ping": round(response * 1000, 2),
                                })
        return {
            "ping": None,
            "status": "failed"
        }
    except Exception as e:
        return {
            "ping": None,
            "status": "error",
            "error": str(e)
        }

def get_ping_ms(ip) -> Optional[float]:
    try:
        response = ping(str(ip), timeout=4)
        if response is not None:
            return round(response * 1000, 2)
        return None
    except:
        return None