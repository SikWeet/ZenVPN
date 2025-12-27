from fastapi.responses import JSONResponse
from fastapi import status
from ping3 import ping


def get_ping(ip):
    try:
        response = ping("192.109.206.253", timeout=5)

        if response is not None:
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