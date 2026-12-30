# 賽博靈堂

推開一扇老木門，走進燭光裡的靈堂。上香、獻花、奉茶、化紙、鳴磬，或寫一封信燒給祂。

網站：https://xieyaozhong.github.io/Linton-/

## 可以做什麼

- **佈置**：填姓名、生卒、遺照，牌位文字會依傳統字數自動排好，也能換匾額、輓聯和門口的示喪。
- **分享**：佈置裝在連結裡，親友點開就是同一座靈堂。
- **留下的東西**：香會照真實時間燃燒四十五分鐘，白菊留七天。這些只記在每個人自己的裝置裡，網站沒有後台，也不收集任何資料。
- **信**：不會儲存，也不會傳送，燒完就沒有了。

## 檔案

| 位置 | 內容 |
| --- | --- |
| `index.html`、`style.css`、`app.js`、`assets/` | 網站本體，GitHub Pages 直接使用 |
| `src/` | `app.js` 的原始碼，文字與預設內容在 `src/content.js` |
| `tools/` | 建模、算光影、材質與字型的程式 |

改了 `src/` 之後重新打包：

```sh
cd tools && npm install && npm run build
```

改了文字、出現新的字時，再跑一次 `tools/fonts.py`。要改廳堂的模型或燈光，步驟寫在 `tools/README.md`。

## 授權

程式依 `LICENSE`（MIT）。字型為 Yuji Syuku 與 LXGW WenKai TC，皆採 SIL Open Font License，授權全文在 `assets/fonts/`。模型、材質與聲音都是用程式產生的。
