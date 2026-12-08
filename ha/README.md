# 客韻・Hakka Melody

以原生 HTML、CSS、JavaScript 製作的客家文化互動靜態網站。網站提供客語詞語查詢、歌曲創作靈感、英文 AI 音樂 Prompt 與客家文化介紹；網站本身不會生成音樂。

## 本機執行

請在專案根目錄啟動任一靜態 HTTP 伺服器。因為詞語資料以 `fetch()` 從 JSON 載入，請勿直接以 `file://` 開啟 `index.html`。

### Python

```bash
python -m http.server 8000
```

然後前往 <http://localhost:8000>。

### Node.js（若已安裝 npx）

```bash
npx serve .
```

依終端機顯示的網址開啟網站。

## 部署至 Render Static Site

1. 將專案推送到 GitHub、GitLab 或 Bitbucket 儲存庫。
2. 登入 [Render Dashboard](https://dashboard.render.com/)，選擇 **New + → Static Site**，並連結該儲存庫。
3. 設定 **Root Directory** 為 `.`（或留空）、**Build Command** 留空、**Publish Directory** 設為 `.`。
4. 選擇 **Create Static Site**。本專案不需要建置指令、環境變數、後端服務或 API 金鑰。
5. 部署完成後，使用 Render 提供的 `onrender.com` 網址瀏覽網站。

Render Static Site 會直接提供根目錄中的 HTML、CSS、JavaScript 與 JSON 檔案。如需使用自己的網域，可在 Render 網站設定中新增。

## 詞語資料格式與核對

`data/hakka-words.json` 有 15 筆**介面示範詞條**，讀音刻意留空，避免將未經核對的拼音誤當成正確資料。畫面會顯示「待核對示範」、待指定腔調與待選定系統。正式使用時，請先由熟悉該腔調的母語者或可信教材逐筆確認，並更新 `hakkaPinyin.value`、`hakkaPinyin.system`、`dialect` 與 `source`。已核實的詞條可將 `hakkaPinyin.status` 設為 `verified`。

```json
{
  "id": "example-word",
  "hanzi": "示例漢字",
  "category": "分類",
  "hakkaPinyin": {
    "value": "核對後的客語拼音",
    "system": "所採用的拼音系統",
    "status": "pending"
  },
  "dialect": "已核對的腔調",
  "english": "English meaning",
  "mandarinPinyin": "漢語拼音",
  "zhuyin": "注音",
  "source": "核對來源或教材資訊"
}
```

`status` 使用 `pending` 或 `verified`。新增詞條時保留上述欄位；若讀音尚未核對，請讓 `value` 為 `null`、狀態維持 `pending`，並勿推測拼音。

## 專案檔案

- `index.html`：網站內容與無障礙語意標籤。
- `style.css`：響應式版面與插畫式主視覺。
- `script.js`：詞語搜尋、歌曲靈感、Prompt 複製及行動版選單。
- `data/hakka-words.json`：可替換的客語詞語示範資料。
