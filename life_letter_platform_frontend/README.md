# 四道人生書信生成平台｜純前端版

這是可以部署到 GitHub Pages 的純前端版本，不需要 Python、Flask 或 OpenAI API Key。

## 版本說明

- 使用 HTML / CSS / JavaScript 製作
- 使用 `data/language_database.json` 作為生命書信語言資料庫
- 在使用者瀏覽器中直接生成書信
- 不會把使用者填寫內容送到伺服器
- 適合期末 Demo、公開連結測試與 GitHub Pages 部署

## 檔案結構

```text
life_letter_platform_frontend/
├── index.html
├── style.css
├── script.js
├── data/
│   └── language_database.json
├── .nojekyll
└── README.md
```

## 本機預覽方式

### 最簡單方式

直接點開 `index.html` 可以使用。若瀏覽器阻擋資料讀取，平台仍有內建資料庫備援。

### 較推薦方式

在資料夾中開啟 Terminal：

```bash
python3 -m http.server 8000
```

然後打開：

```text
http://localhost:8000
```

## GitHub Pages 上架方式

1. 建立一個 GitHub repository，例如 `life-letter-platform`
2. 上傳本資料夾中的所有檔案
3. 到 GitHub repository 的 `Settings`
4. 左側點選 `Pages`
5. `Source` 選擇 `Deploy from a branch`
6. Branch 選擇 `main`，資料夾選擇 `/root`
7. 儲存後等待 1～3 分鐘
8. GitHub 會產生一個公開網址，例如：

```text
https://你的帳號.github.io/life-letter-platform/
```

## 注意事項

此版本不是 AI API 版，而是「語言資料庫＋模板」的前端 Demo 版。若之後要改成真正串接 AI，API Key 不能放在前端，必須改成後端伺服器版本。
