# 重建廳堂

平常改文字、樣式或互動都用不到這裡。只有要動模型、燈光、材質或字型時才需要。

需要 Python 3.11、Node 20 以上。中間檔都放在 `tools/work/`（不進版本庫）。

```sh
python3.11 -m venv tools/venv && . tools/venv/bin/activate
pip install bpy==5.0.1 numpy pillow opencv-python-headless fonttools brotli

# 字型來源（皆為 OFL）
mkdir -p tools/work/fonts && cd tools/work/fonts
curl -O https://raw.githubusercontent.com/google/fonts/main/ofl/yujisyuku/YujiSyuku-Regular.ttf
curl -O https://raw.githubusercontent.com/google/fonts/main/ofl/lxgwwenkaitc/LXGWWenKaiTC-Regular.ttf
curl -o OFL-yujisyuku.txt https://raw.githubusercontent.com/google/fonts/main/ofl/yujisyuku/OFL.txt
curl -o OFL-lxgwwenkaitc.txt https://raw.githubusercontent.com/google/fonts/main/ofl/lxgwwenkaitc/OFL.txt
npm pack @fontsource/lxgw-wenkai-tc && mkdir -p lxgw-wenkai-tc && tar xzf fontsource-lxgw-wenkai-tc-*.tgz -C lxgw-wenkai-tc --strip-components=1
cd ../../..

python tools/textures.py    # 木紋、地磚、灰泥、布、紙
python tools/carve.py       # 門板雕花、桌裙刺繡
python tools/texpack.py     # 轉成網頁用的 webp
python tools/bake.py        # 算光：月光與燈籠、燭光、火盆三組，約一小時
python tools/env.py         # 銅爐上的倒影
python tools/export.py      # 打包模型與光影
python tools/fonts.py       # 文字有新增時重跑

# 跪在堂前的親友：身形、布料垂墜、頭髮與孝帶、把廳堂的光算到身上、打包
pip install scikit-image
python tools/kin/sdf.py && python tools/kin/drape.py && python tools/kin/figure.py
python tools/kin/bake.py && python tools/kin/export.py && python tools/kin/looks.py

npm install && npm run build
```

| 檔案 | 內容 |
| --- | --- |
| `hall.py` | 廳堂的每一件東西：尺寸、位置、燈火 |
| `lib.py`、`ice.py` | 建模用的小工具、冰裂紋窗格 |
| `bake.py` | 三組光各算一次，網頁再即時混合，燭火才會搖 |

`door-*.webp`（載入時先出現的大門）、`og.jpg`（分享預覽圖）和 `icon-*.png` 是從完成的網頁截下來的畫面，改了大門之後要重截。

想先看效果時，用低解析度試算：`RES=512 SPP=8 VSPP=16 python tools/bake.py`
