import os
from fastapi import FastAPI
from fastapi.responses import FileResponse, HTMLResponse

app = FastAPI()
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

@app.get("/")
def ana_sayfa():
    return FileResponse(os.path.join(BASE_DIR, "index.html"))

@app.get("/{dosya_adi:path}")
def statik_dosya(dosya_adi: str):
    tam_yol = os.path.join(BASE_DIR, dosya_adi)
    if os.path.isfile(tam_yol):
        return FileResponse(tam_yol)
    return HTMLResponse("Bulunamadi", status_code=404)
