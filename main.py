import os
from fastapi import FastAPI
from fastapi.responses import FileResponse, HTMLResponse

app = FastAPI()
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

JS_SIRASI = [
    "data.js",
    "data_a2.js",
    "data_b1.js",
    "data_b2.js",
    "data_c1.js",
    "data_part1.js",
    "data_part2.js",
    "final_data.js",
    "auth_client.js",
    "app.js",
]

@app.get("/")
def ana_sayfa():
    index_yolu = os.path.join(BASE_DIR, "index.html")
    with open(index_yolu, "r", encoding="utf-8") as f:
        html = f.read()

    gomulu_js = ""
    for dosya in JS_SIRASI:
        js_yolu = os.path.join(BASE_DIR, dosya)
        if os.path.isfile(js_yolu):
            with open(js_yolu, "r", encoding="utf-8") as jf:
                gomulu_js += f"\n<script>\n{jf.read()}\n</script>\n"

    if "</body>" in html:
        html = html.replace("</body>", f"{gomulu_js}</body>")
    else:
        html += gomulu_js

    return HTMLResponse(content=html)

@app.get("/{dosya_adi:path}")
def statik_dosya(dosya_adi: str):
    tam_yol = os.path.join(BASE_DIR, dosya_adi)
    if os.path.isfile(tam_yol):
        return FileResponse(tam_yol)
    return HTMLResponse("Bulunamadi", status_code=404)
