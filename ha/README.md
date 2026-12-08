# 客韻・Hakka Melody

以 HTML5、CSS3 和原生 JavaScript 製作的靜態網站，介紹客家文化、示範客語詞彙資料格式，並提供歌曲靈感草稿與英文 AI 音樂 Prompt。網站不呼叫 API，也不會直接產生音樂。

## 本機執行

請在專案根目錄啟動 HTTP 靜態伺服器（不要直接用 `file://` 開啟，因為瀏覽器會限制載入 JSON）。

使用 Python：

```bash
python -m http.server 8000
```

接著在瀏覽器開啟 <http://localhost:8000>。如已安裝 Node.js，也可使用：

```bash
npx serve .
```

## 部署到 Render Static Site

1. 將整個專案推送到 GitHub、GitLab 或 Bitbucket 儲存庫。
2. 在 [Render Dashboard](https://dashboard.render.com/) 選擇 **New + → Static Site**，並連結該儲存庫。
3. 設定 **Root Directory** 為 `.`（或留空）、**Build Command** 留空、**Publish Directory** 設為 `.`。
4. 建立 Static Site。這個專案沒有建置步驟、後端服務或環境變數。
5. 部署完成後，使用 Render 提供的 `onrender.com` 網址檢視網站。

## 客語詞彙資料格式

`data/hakka-words.json` 含 15 筆格式示範。客語拼音值目前皆為 `null`、狀態為 `pending`，腔調與拼音系統也註明待核對，因此不應把示範欄位當成標準讀音。取得可信來源或專家核對後，更新資料中的 `hakkaPinyin.value`、`dialect`、`hakkaPinyin.system` 與 `source`，再將狀態改為 `verified`。

每筆資料格式：

```json
{
  "id": "example-word",
  "hanzi": "示範漢字",
  "category": "分類",
  "hakkaPinyin": {
    "value": null,
    "system": "臺灣客語拼音方案（待採用來源確認）",
    "status": "pending"
  },
  "dialect": "四縣腔（待核對）",
  "english": "English meaning",
  "mandarinPinyin": "示範漢語拼音",
  "zhuyin": "示範注音",
  "source": null
}
```

支援的拼音狀態為 `pending` 和 `verified`。若仍待核對，請保留 `pending`，並可將 `value` 設為 `null`；請勿只憑推測填入讀音。資料版本欄位為 `schemaVersion`，詞彙陣列放在 `words`。

## 檔案

- `index.html`：頁面結構與內容。
- `style.css`：響應式樣式與無外部圖片依賴的 CSS 主視覺。
- `script.js`：詞彙搜尋、歌曲靈感、Prompt 更新、複製及行動導覽。
- `data/hakka-words.json`：可替換的示範詞彙資料。
