from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from starlette import status
from ping3 import ping

from app.cors import engine
from app.cors.db.init_db import init_db
from app.routers import admin, admin_auth, vpn, subscription, users, auth
from app.utils.utils import get_ping

app = FastAPI(title="ZenVPN API")
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000",
    "http://192.168.0.26:5173"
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
app.include_router(admin_auth.router)
app.include_router(admin.router)

@app.on_event("startup")
async def on_startup():
    await init_db(engine)

@app.get("/")
async def index():
    return {"status": "success", "message": "Welcome to ZenVPN API"}


@app.get("/ping")
async def ping_server(ip: str = "192.109.206.253"):
    return get_ping(ip)