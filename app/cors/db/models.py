from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship
from sqlalchemy import String, Integer, DateTime, Boolean, ForeignKey
from datetime import datetime
import uuid

class Base(DeclarativeBase):
    pass

class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(128), nullable=False)
    tel: Mapped[str] = mapped_column(String, unique=True)
    password_hash: Mapped[str]
    fernet_key: Mapped[str] = mapped_column(String, nullable=False)
    created_at: Mapped[datetime] = mapped_column(default=datetime.utcnow)

    vpn_clients: Mapped[list["VPNClient"]] = relationship(back_populates="user")


class Server(Base):
    __tablename__ = "servers"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(128), nullable=False)  # "NL • Amsterdam"
    country: Mapped[str] = mapped_column(String(64), nullable=False)  # "Netherlands"
    city: Mapped[str] = mapped_column(String(64), nullable=False)  # "Amsterdam"
    ip: Mapped[str] = mapped_column(String(45), nullable=False)  # IPv4/IPv6
    inbound_id: Mapped[int] = mapped_column(Integer, nullable=False)

    load: Mapped[int] = mapped_column(Integer, default=0)  # %
    status: Mapped[str] = mapped_column(String(16), default="online")  # online/offline/maintenance

    created_at: Mapped[datetime] = mapped_column(default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationship
    vpn_clients: Mapped[list["VPNClient"]] = relationship(back_populates="server")

class VPNClient(Base):
    __tablename__ = "vpn_clients"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False)
    server_id: Mapped[int] = mapped_column(ForeignKey("servers.id"), nullable=False)
    uuid: Mapped[str] = mapped_column(default=lambda: str(uuid.uuid4()), unique=True)
    inbound_id: Mapped[int] = mapped_column(Integer, nullable=False)
    enabled: Mapped[bool] = mapped_column(Boolean, default=True)
    expires_at: Mapped[datetime | None] = mapped_column(nullable=True)
    created_at: Mapped[datetime] = mapped_column(default=datetime.utcnow)

    # Relationships
    user: Mapped["User"] = relationship(back_populates="vpn_clients")
    server: Mapped["Server"] = relationship(back_populates="vpn_clients")