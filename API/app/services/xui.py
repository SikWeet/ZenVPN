import json
import httpx
import base64
import qrcode
import io
import requests
from urllib.parse import quote
from app.config import settings

class XUIService:
    def __init__(self):
        self.client = httpx.Client(base_url=settings.XUI_BASE_URL,
                                verify=False,
                                timeout=10)
        self._login()
    
    def _login(self):
        r = self.client.post(
            "/login",
            json={
                "username": settings.XUI_USERNAME,
                "password": settings.XUI_PASSWORD
            }
        )
        r.raise_for_status()
    
    def server_status(self):
        r = self.client.get("/panel/api/server/status")
        r.raise_for_status()
        print(r)
        print(r.json())
        print(r.json()["obj"])
        return r.json()["obj"]

    def list_inbounds(self):
        r = self.client.get("/panel/api/inbounds/list")
        r.raise_for_status()
        return r.json()["obj"]
    
    def add_client(self, inbound_id: int, client_uuid: str, email: str):
        payload = {
            "id": inbound_id,
            "settings": json.dumps({
                "clients": [{
                    "id": client_uuid,
                    "email": email,
                    "limitIp": 1,
                    "totalGB": 50,
                    "expiryTime": 0
                }]
            })
        }
    
        r = self.client.post("/panel/api/inbounds/addClient", data=payload)
        r.raise_for_status()
    
    def get_subscription(self, client_uuid: str) -> bytes:
        r = self.client.get(f"/sub/{client_uuid}")
        print(r)
        r.raise_for_status()
        return r.content
    
    def get_connection_info(self, sub_id: str) -> str:
        link = requests.get(f"http://192.109.206.253:2096/sub/{sub_id}")
        link = base64.b64decode(link.text).decode()

        qr_code_base64 = self._generate_qr_code(link)

        return {
            "connection_url": link,
            "qr_code": qr_code_base64
        }

    def get_inbound(self, inbound_id: int):
        """Получить конкретный inbound по ID"""
        r = self.client.get(f"/panel/api/inbounds/get/{inbound_id}")
        r.raise_for_status()
        return r.json()["obj"]
    
    def get_client_info(self, email: str, inbound_id: int):
        """
        Получить полную информацию о клиенте
        Возвращает: subscription info, config URL, QR code
        """
        try:
            # Получаем inbound
            inbound = self.get_inbound(inbound_id)
            _settings = json.loads(inbound["settings"])
            stream_settings = json.loads(inbound["streamSettings"])
            
            # Находим клиента по email
            client = None
            for c in _settings["clients"]:
                if c["email"] == email:
                    client = c
                    break
            
            if not client:
                raise ValueError(f"Client with email {email} not found")
            
            # Получаем статистику
            try:
                stats = self.get_client_stats(email)
            except:
                stats = None
            
            # Генерируем конфиг
            config_url = self._generate_vless_reality_url(
                uuid=client["id"],
                server=self._extract_domain(settings.XUI_BASE_URL),
                port=inbound["port"],
                stream_settings=stream_settings,
                remark=email
            )
            
            # Генерируем QR код
            qr_code_base64 = self._generate_qr_code(config_url)
            
            return {
                "client": {
                    "uuid": client["id"],
                    "email": client["email"],
                    "enable": client.get("enable", True),
                    "total_gb": client.get("totalGB", 0),
                    "expiry_time": client.get("expiryTime", 0),
                    "limit_ip": client.get("limitIp", 0)
                },
                "stats": stats,
                "config": {
                    "url": config_url,
                    "qr_code": qr_code_base64,
                    "protocol": "vless",
                    "network": "xhttp",
                    "security": "reality"
                },
                "server": {
                    "address":self._extract_domain(settings.XUI_BASE_URL),
                    "port": inbound["port"],
                    "remark": inbound.get("remark", "")
                }
            }
        
        except Exception as e:
            raise Exception(f"Error getting client info: {str(e)}")
    
    def _generate_vless_reality_url(self, uuid: str, server: str, port: int, stream_settings: dict, remark: str) -> str:
        """
        Генерирует VLESS URL для xHTTP + Reality
        Формат: vless://uuid@server:port?params#remark
        """
        # Получаем настройки Reality
        reality_settings = stream_settings.get("realitySettings", {})
        
        # Базовый URL
        url = f"vless://{uuid}@{server}:{port}"
        
        # Параметры
        params = []
        
        # Encryption (для VLESS всегда none)
        params.append("encryption=none")
        
        # Flow (для Reality обычно xtls-rprx-vision)
        flow = stream_settings.get("flow", "xtls-rprx-vision")
        if flow:
            params.append(f"flow={flow}")
        
        # Security
        params.append("security=reality")
        
        # Server Name Indication (SNI)
        server_names = reality_settings.get("serverNames", [])
        if server_names:
            sni = server_names[0] if isinstance(server_names, list) else server_names
            params.append(f"sni={quote(sni)}")
        
        # Fingerprint
        fingerprint = reality_settings.get("fingerprint", "chrome")
        params.append(f"fp={fingerprint}")
        
        # Public Key
        public_key = reality_settings.get("publicKey", "")
        if public_key:
            params.append(f"pbk={quote(public_key)}")
        
        # Short ID
        short_ids = reality_settings.get("shortIds", [])
        if short_ids:
            sid = short_ids[0] if isinstance(short_ids, list) else short_ids
            if sid:
                params.append(f"sid={sid}")
        
        # Spider X (путь для маскировки)
        spider_x = reality_settings.get("spiderX", "/")
        if spider_x:
            params.append(f"spx={quote(spider_x)}")
        
        # Network type
        network = stream_settings.get("network", "tcp")
        params.append(f"type={network}")
        
        # xHTTP настройки (если используется)
        if network == "xhttp":
            xhttp_settings = stream_settings.get("xhttpSettings", {})
            
            # Path
            path = xhttp_settings.get("path", "/")
            params.append(f"path={quote(path)}")
            
            # Host
            host = xhttp_settings.get("host", "")
            if host:
                params.append(f"host={quote(host)}")
            
            # Mode (stream/packet)
            mode = xhttp_settings.get("mode", "stream")
            params.append(f"mode={mode}")
        
        # Собираем URL
        url += "?" + "&".join(params)
        
        # Добавляем remark (имя конфигурации)
        url += f"#{quote(remark)}"
        
        return url
    
    def _generate_qr_code(self, data: str) -> str:
        """
        Генерирует QR код и возвращает его в base64
        """
        qr = qrcode.QRCode(
            version=1,
            error_correction=qrcode.constants.ERROR_CORRECT_L,
            box_size=10,
            border=4,
        )
        qr.add_data(data)
        qr.make(fit=True)
        
        img = qr.make_image(fill_color="black", back_color="white")
        
        # Конвертируем в base64
        buffer = io.BytesIO()
        img.save(buffer, format="PNG")
        img_str = base64.b64encode(buffer.getvalue()).decode()
        
        return f"data:image/png;base64,{img_str}"
    
    def _extract_domain(self, url: str) -> str:
        """Извлекает домен из URL"""
        return url.replace("https://", "").replace("http://", "").split("/")[0].split(":")[0]

XuiService = XUIService()