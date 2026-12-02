"""
把 App 自己的圖示（icon/app/_src/ 裡的 640px 原圖）處理成網頁用的小圖示。

做的事：顏色校正成品牌咖啡色 #492c13、裁掉周圍空白、統一視覺大小、縮成 160px，
輸出到 icon/app/*.png。重複跑不會壞（來源檔不會被改動）。

    pip install pillow
    python3 icon/app/build.py
"""
from pathlib import Path

from PIL import Image

BROWN = (73, 44, 19)  # --brand-brown #492c13
SIZE = 160            # 輸出畫布
CONTENT = 140         # 圖案在畫布裡佔的最大邊長，讓每個圖示看起來一樣大

src_dir = Path(__file__).resolve().parent / "_src"
out_dir = Path(__file__).resolve().parent

for src in sorted(src_dir.glob("*.png")):
    im = Image.open(src).convert("RGBA")
    # 顏色換成品牌咖啡色，透明度保留（圖案中間的鏤空會透出底下的紙色）
    alpha = im.getchannel("A")
    im = Image.new("RGBA", im.size, BROWN + (0,))
    im.putalpha(alpha)

    box = alpha.point(lambda a: 255 if a > 8 else 0).getbbox()
    im = im.crop(box)
    w, h = im.size
    k = CONTENT / max(w, h)
    im = im.resize((max(1, round(w * k)), max(1, round(h * k))), Image.LANCZOS)

    canvas = Image.new("RGBA", (SIZE, SIZE), BROWN + (0,))
    canvas.alpha_composite(im, ((SIZE - im.width) // 2, (SIZE - im.height) // 2))
    canvas.save(out_dir / src.name, optimize=True)
    print(f"{src.name} 完成")
