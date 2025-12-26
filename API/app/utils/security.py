import hashlib
from passlib.context import CryptContext
from cryptography.fernet import Fernet

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str) -> str:
    sha_hex = hashlib.sha256(password.encode("utf-8")).hexdigest()
    return pwd_context.hash(sha_hex)

def verify_password(password: str, hashed: str) -> bool:
    sha_hex = hashlib.sha256(password.encode("utf-8")).hexdigest()
    return pwd_context.verify(sha_hex, hashed)

def generate_fernet_key() -> str:
    return Fernet.generate_key().decode()  # str