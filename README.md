# 四道人生書信生成平台｜純前端版 v0.4

這是可部署到 GitHub Pages 的純前端 Demo 版本。

## 特色

- 溫暖安心的視覺設計
- 不需要 Python、Flask、OpenAI API Key
- 不登入、不儲存、不上傳內容
- 使用 `data/language_database.json` 與前端模板生成生命書信
- 支援複製文字與下載 TXT

## 部署方式

將以下檔案上傳到 GitHub Pages 對應資料夾：

- `index.html`
- `style.css`
- `script.js`
- `data/language_database.json`
- `.nojekyll`
- `README.md`

更新後等待 GitHub Pages 約 1 至 3 分鐘重新部署。


## v0.6 更新

新增進入平台前的使用提醒彈窗。使用者必須勾選閱讀確認並點選同意後，才能進入書寫頁面。


## v0.6.1 更新

使用提醒彈窗改為每次進入網頁都會顯示，不再使用 sessionStorage 記住同意狀態。


## 資料庫版本

此版本使用 `language_database_final_v1.json` 對應內容，已整合最終新增的伴侶／夫妻告別文本語言標註與安全規則。
