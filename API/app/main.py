from fastapi import FastAPI
from app.routers import vpn, subscription, users

app = FastAPI(title="ZenVPN API")

app.include_router(vpn.router)
app.include_router(subscription.router)
app.include_router(users.router)

@app.get("/")
def index():
    return {"status": "success", "message": "Welcome to ZenVPN API"}