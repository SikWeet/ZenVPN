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
    server_id: Mapped[int] = mapped_column(ForeignKey("servers.id", ondelete="RESTRICT"), nullable=False)
    uuid: Mapped[str] = mapped_column(default=lambda: str(uuid.uuid4()), unique=True)
    inbound_id: Mapped[int] = mapped_column(Integer, nullable=False)
    enabled: Mapped[bool] = mapped_column(Boolean, default=True)
    expires_at: Mapped[datetime | None] = mapped_column(nullable=True)
    created_at: Mapped[datetime] = mapped_column(default=datetime.utcnow)

    # Relationships
    user: Mapped["User"] = relationship(back_populates="vpn_clients")
    server: Mapped["Server"] = relationship(back_populates="vpn_clients")

#*** ADMIN ***

class Admin(Base):
    """Администраторы системы"""
    __tablename__ = "admins"
    
    id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(String(64), unique=True, nullable=False)
    email: Mapped[str] = mapped_column(String(128), unique=True, nullable=False)
    password_hash: Mapped[str] = mapped_column(String, nullable=False)
    
    # Google 2FA
    totp_secret: Mapped[str] = mapped_column(String(32), nullable=False)  # Обязательно для всех админов
    totp_enabled: Mapped[bool] = mapped_column(Boolean, default=True)
    backup_codes: Mapped[str | None] = mapped_column(String, nullable=True)  # JSON с резервными кодами
    
    # Роли и права
    role: Mapped[str] = mapped_column(String(32), default="admin")  # admin/superadmin
    permissions: Mapped[str | None] = mapped_column(String, nullable=True)  # JSON со списком разрешений
    
    # Безопасность
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    last_login: Mapped[datetime | None] = mapped_column(nullable=True)
    last_login_ip: Mapped[str | None] = mapped_column(String(45), nullable=True)
    failed_login_attempts: Mapped[int] = mapped_column(Integer, default=0)
    locked_until: Mapped[datetime | None] = mapped_column(nullable=True)
    
    # Метаданные
    created_at: Mapped[datetime] = mapped_column(default=datetime.utcnow)
    created_by: Mapped[int | None] = mapped_column(nullable=True)  # ID админа, который создал
    updated_at: Mapped[datetime] = mapped_column(default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    logs: Mapped[list["AdminLog"]] = relationship(back_populates="admin")


class AdminLog(Base):
    """Логи всех действий администраторов"""
    __tablename__ = "admin_logs"
    
    id: Mapped[int] = mapped_column(primary_key=True)
    admin_id: Mapped[int] = mapped_column(
        ForeignKey("admins.id", ondelete="CASCADE"),
        nullable=False
    )
    action: Mapped[str] = mapped_column(String(128), nullable=False)
    resource: Mapped[str | None] = mapped_column(String(128), nullable=True)  # users/servers/admins
    resource_id: Mapped[int | None] = mapped_column(nullable=True)
    ip_address: Mapped[str] = mapped_column(String(45), nullable=False)
    user_agent: Mapped[str | None] = mapped_column(String, nullable=True)
    details: Mapped[str | None] = mapped_column(String, nullable=True)  # JSON
    timestamp: Mapped[datetime] = mapped_column(default=datetime.utcnow)
    
    admin: Mapped["Admin"] = relationship(back_populates="logs")