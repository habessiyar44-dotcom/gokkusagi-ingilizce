import os
from fastapi import FastAPI
from fastapi.responses import FileResponse, HTMLResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI()
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

@app.get("/")
def ana_sayfa():
    for dosya in os.listdir(BASE_DIR):
        if dosya.endswith(".html"):
            return FileResponse(os.path.join(BASE_DIR, dosya))
    return HTMLResponse("<h1>Gokkusagi Ingilizce Aktif!</h1>")
