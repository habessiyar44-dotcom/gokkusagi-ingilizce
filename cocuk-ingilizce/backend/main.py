import os
import re
import json
import time
import hmac
import base64
import hashlib
import secrets
import sqlite3
from typing import Optional
import httpx
from fastapi import FastAPI, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "gokkusagi.db")
SECRET_KEY = os.environ.get("APP_SECRET_KEY", "gokkusagi_6_rakam_guvenlik_2026_!@#")

# Firebase Web API Key (Firebase Console -> Project Settings -> Web API Key buraya girilirse gerçek token doğrulaması aktif olur)
FIREBASE_WEB_API_KEY = "BURAYA_API_KEY_YAPISTIR"

app = FastAPI(title="Gökkuşağı İngilizce Auth & Progress API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

OTP_STORE = {}

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE,
            phone TEXT UNIQUE,
            password_hash TEXT NOT NULL,
            salt TEXT NOT NULL,
            provider TEXT NOT NULL,
            provider_id TEXT,
            avatar TEXT DEFAULT '🦁',
            progress_json TEXT NOT NULL,
            created_at INTEGER NOT NULL
        )
    """)
    cols = [row[1] for row in cur.execute("PRAGMA table_info(users)").fetchall()]
    if "phone" not in cols:
        cur.execute("ALTER TABLE users ADD COLUMN phone TEXT"); cur.execute("CREATE UNIQUE INDEX IF NOT EXISTS idx_users_phone ON users(phone)")
    conn.commit()
    conn.close()

init_db()

# --- 6 RAKAM ŞİFRE KURALI VE GÜVENLİ HASH ---
def validate_6_digit_pin(pin: str):
    if not re.fullmatch(r"\d{6}", pin.strip()):
        raise HTTPException(status_code=400, detail="Şifre sadece 6 rakamdan oluşmalıdır! (Örn: 145320)")

def hash_pin(pin: str, salt: Optional[str] = None):
    if not salt:
        salt = secrets.token_hex(16)
    h = hashlib.pbkdf2_hmac("sha256", pin.strip().encode("utf-8"), salt.encode("utf-8"), 150000).hex()
    return h, salt

def verify_pin(pin: str, stored_hash: str, salt: str) -> bool:
    calc, _ = hash_pin(pin, salt)
    return hmac.compare_digest(calc, stored_hash)

def create_token(user_id: int, username: str) -> str:
    payload = json.dumps({"uid": user_id, "usr": username, "exp": int(time.time()) + 86400 * 30}).encode("utf-8")
    b64 = base64.urlsafe_b64encode(payload).decode("utf-8")
    sig = hmac.new(SECRET_KEY.encode("utf-8"), b64.encode("utf-8"), hashlib.sha256).hexdigest()
    return f"{b64}.{sig}"

def decode_token(token: str) -> dict:
    try:
        b64, sig = token.split(".")
        expected = hmac.new(SECRET_KEY.encode("utf-8"), b64.encode("utf-8"), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(sig, expected):
            raise ValueError("Geçersiz imza")
        data = json.loads(base64.urlsafe_b64decode(b64.encode("utf-8")).decode("utf-8"))
        if data["exp"] < int(time.time()):
            raise ValueError("Süresi dolmuş")
        return data
    except Exception:
        raise HTTPException(status_code=401, detail="Oturum geçersiz. Lütfen tekrar giriş yapın.")

def varsayilan_ilerleme():
    return {
        "A1": {"tamamlananGunler": [], "gunYildizlari": {}, "finalGecti": False},
        "A2": {"tamamlananGunler": [], "gunYildizlari": {}, "finalGecti": False},
        "B1": {"tamamlananGunler": [], "gunYildizlari": {}, "finalGecti": False},
        "B2": {"tamamlananGunler": [], "gunYildizlari": {}, "finalGecti": False},
        "C1": {"tamamlananGunler": [], "gunYildizlari": {}, "finalGecti": False},
        "sonKonum": {"seviye": "A1", "gun": 1}
    }

def normalize_phone(phone: str) -> str:
    digits = re.sub(r"\D", "", phone)
    if digits.startswith("90") and len(digits) == 12:
        digits = "0" + digits[2:]
    elif len(digits) == 10 and digits.startswith("5"):
        digits = "0" + digits
    return digits

# --- İSTEK MODELLERİ ---
class LoginReq(BaseModel):
    username: str
    password: str

class SocialAuthReq(BaseModel):
    provider: str           # "google" veya "facebook"
    firebase_id_token: Optional[str] = None
    email: str
    username: str
    password: str           # 6 rakamlı şifre (yeni hesap açılırken)
    avatar: str = "🦁"

class PhoneCodeReq(BaseModel):
    phone: str

class PhoneRegisterReq(BaseModel):
    phone: str
    code: str
    username: str
    password: str           # 6 rakamlı şifre
    avatar: str = "🦁"

class ProgressReq(BaseModel):
    progress: dict

# --- 1. ESKİ HESAP GİRİŞİ (SADECE AD + 6 RAKAMLI ŞİFRE) ---
@app.post("/api/auth/login")
def login(req: LoginReq):
    uname = req.username.strip()
    if not uname:
        raise HTTPException(status_code=400, detail="Lütfen adınızı girin.")
    validate_6_digit_pin(req.password)

    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE LOWER(username) = LOWER(?)", (uname,)).fetchone()
    conn.close()

    if not user:
        raise HTTPException(status_code=404, detail="Bu isimle kayıtlı bir hesap bulunamadı. Yeni hesap açmak için Google, Facebook veya Telefon ile kayıt olun.")
    if not verify_pin(req.password, user["password_hash"], user["salt"]):
        raise HTTPException(status_code=401, detail="6 rakamlı şifre hatalı! Lütfen tekrar deneyin.")

    token = create_token(user["id"], user["username"])
    return {
        "token": token,
        "user": {"id": user["id"], "username": user["username"], "avatar": user["avatar"], "provider": user["provider"]},
        "progress": json.loads(user["progress_json"])
    }

# --- 2. GOOGLE / FACEBOOK İLE KAYIT VE GİRİŞ ---
@app.post("/api/auth/social")
async def social_auth(req: SocialAuthReq):
    email = req.email.strip().lower()
    if not email or "@" not in email:
        raise HTTPException(status_code=400, detail="Geçerli bir e-posta adresi gerekli.")

    # Eğer Firebase Web API Key ayarlanmışsa ve id_token geldiyse Google sunucusundan doğrula
    if FIREBASE_WEB_API_KEY and req.firebase_id_token:
        async with httpx.AsyncClient() as client:
            resp = await client.post(
                f"https://identitytoolkit.googleapis.com/v1/accounts:lookup?key={FIREBASE_WEB_API_KEY}",
                json={"idToken": req.firebase_id_token}
            )
            if resp.status_code != 200:
                raise HTTPException(status_code=401, detail="Google/Facebook kimlik doğrulaması reddedildi.")
            fb_users = resp.json().get("users", [])
            if not fb_users:
                raise HTTPException(status_code=401, detail="Sosyal hesap bilgisi alınamadı.")
            email = fb_users[0].get("email", email).lower()

    conn = get_db()
    existing = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()

    # Hesap zaten varsa doğrudan oturum aç
    if existing:
        conn.close()
        token = create_token(existing["id"], existing["username"])
        return {
            "token": token,
            "user": {"id": existing["id"], "username": existing["username"], "avatar": existing["avatar"], "provider": existing["provider"]},
            "progress": json.loads(existing["progress_json"])
        }

    # Yeni hesap oluşturuluyorsa Ad + 6 rakamlı şifre zorunlu
    uname = req.username.strip()
    if len(uname) < 2:
        conn.close()
        raise HTTPException(status_code=400, detail="Girişte kullanacağınız ad en az 2 karakter olmalıdır.")
    validate_6_digit_pin(req.password)

    if conn.execute("SELECT id FROM users WHERE LOWER(username) = LOWER(?)", (uname,)).fetchone():
        conn.close()
        raise HTTPException(status_code=400, detail=f"'{uname}' adı zaten alınmış! Lütfen adınızın yanına soyadınızı veya bir ek yazın.")

    pwd_hash, salt = hash_pin(req.password)
    prog = varsayilan_ilerleme()
    cur = conn.execute(
        "INSERT INTO users (username, email, password_hash, salt, provider, avatar, progress_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        (uname, email, pwd_hash, salt, req.provider, req.avatar, json.dumps(prog), int(time.time()))
    )
    conn.commit()
    uid = cur.lastrowid
    conn.close()

    token = create_token(uid, uname)
    return {
        "token": token,
        "user": {"id": uid, "username": uname, "avatar": req.avatar, "provider": req.provider},
        "progress": prog
    }

# --- 3. TELEFON NUMARASI İLE KAYIT (SMS KODU + 6 RAKAMLI ŞİFRE) ---
@app.post("/api/auth/phone/send-code")
def send_phone_code(req: PhoneCodeReq):
    phone = normalize_phone(req.phone)
    if len(phone) < 10:
        raise HTTPException(status_code=400, detail="Lütfen geçerli bir telefon numarası girin (Örn: 05XX XXX XX XX).")

    conn = get_db()
    if conn.execute("SELECT id FROM users WHERE phone = ?", (phone,)).fetchone():
        conn.close()
        raise HTTPException(status_code=400, detail="Bu telefon numarası zaten kayıtlı! Giriş ekranından adınız ve 6 rakamlı şifrenizle giriş yapın.")
    conn.close()

    code = f"{secrets.randbelow(900000) + 100000}"
    OTP_STORE[phone] = {"code": code, "exp": time.time() + 300}
    print(f"[SMS KODU] Telefon: {phone} -> Kod: {code}")
    return {"status": "sent", "phone": phone, "demo_code": code}

@app.post("/api/auth/phone/register")
def register_phone(req: PhoneRegisterReq):
    phone = normalize_phone(req.phone)
    kayit = OTP_STORE.get(phone)
    if not kayit or kayit["exp"] < time.time():
        raise HTTPException(status_code=400, detail="Doğrulama kodunun süresi dolmuş. Lütfen tekrar kod gönderin.")
    if kayit["code"] != req.code.strip():
        raise HTTPException(status_code=400, detail="6 haneli SMS doğrulama kodu hatalı!")

    uname = req.username.strip()
    if len(uname) < 2:
        raise HTTPException(status_code=400, detail="Adınız en az 2 karakter olmalıdır.")
    validate_6_digit_pin(req.password)

    conn = get_db()
    if conn.execute("SELECT id FROM users WHERE LOWER(username) = LOWER(?)", (uname,)).fetchone():
        conn.close()
        raise HTTPException(status_code=400, detail=f"'{uname}' adı zaten kullanılıyor! Başka bir ad yazın.")

    pwd_hash, salt = hash_pin(req.password)
    prog = varsayilan_ilerleme()
    cur = conn.execute(
        "INSERT INTO users (username, phone, password_hash, salt, provider, avatar, progress_json, created_at) VALUES (?, ?, ?, ?, 'phone', ?, ?, ?)",
        (uname, phone, pwd_hash, salt, req.avatar, json.dumps(prog), int(time.time()))
    )
    conn.commit()
    uid = cur.lastrowid
    conn.close()
    OTP_STORE.pop(phone, None)

    token = create_token(uid, uname)
    return {
        "token": token,
        "user": {"id": uid, "username": uname, "avatar": req.avatar, "provider": "phone"},
        "progress": prog
    }

# --- OTURUM DOĞRULAMA VE İLERLEME KAYDI ---
@app.get("/api/me")
def get_me(authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Yetkisiz erişim")
    data = decode_token(authorization.split(" ")[1])
    conn = get_db()
    user = conn.execute("SELECT * FROM users WHERE id = ?", (data["uid"],)).fetchone()
    conn.close()
    if not user:
        raise HTTPException(status_code=404, detail="Kullanıcı bulunamadı")
    return {
        "user": {"id": user["id"], "username": user["username"], "avatar": user["avatar"], "provider": user["provider"]},
        "progress": json.loads(user["progress_json"])
    }

@app.post("/api/progress")
def save_progress(req: ProgressReq, authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Yetkisiz erişim")
    data = decode_token(authorization.split(" ")[1])
    conn = get_db()
    conn.execute("UPDATE users SET progress_json = ? WHERE id = ?", (json.dumps(req.progress), data["uid"]))
    conn.commit()
    conn.close()
    return {"status": "saved"}

app.mount("/css", StaticFiles(directory=os.path.join(BASE_DIR, "css")), name="css")
app.mount("/js", StaticFiles(directory=os.path.join(BASE_DIR, "js")), name="js")

@app.get("/")
def serve_index():
    return FileResponse(os.path.join(BASE_DIR, "index.html"))
