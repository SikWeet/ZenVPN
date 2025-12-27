from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from starlette import status
from ping3 import ping

from app.cors import engine
from app.cors.db.init_db import init_db
from app.routers import vpn, subscription, users, auth

app = FastAPI(title="ZenVPN API")
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(vpn.router)
app.include_router(subscription.router)
app.include_router(users.router)
app.include_router(auth.router)

@app.on_event("startup")
async def on_startup():
    await init_db(engine)

@app.get("/")
def index():
    return {"status": "success", "message": "Welcome to ZenVPN API"}


@app.get("/ping")
def ping_server():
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