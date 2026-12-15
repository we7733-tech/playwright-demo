# Playwright E2E 自動化測試專案（Data-Driven Testing）

本專案使用 **Playwright (TypeScript)** 針對公開測試網站 [SauceDemo](https://www.saucedemo.com) 建立端對端（E2E）自動化測試架構。透過外部 CSV 測試案例表與環境變數隔離設計，模擬真實團隊中測試資料與腳本分離的維護模式。

---

## ✨ 專案核心特色

* **資料驅動測試（Data-Driven Testing）**：使用 `csv-parse` 讀取 `test-data/Test_auto.csv`，單一腳本即可自動執行多組正向、逆向與邊界測試案例（如正常登入、帳密錯誤、空白輸入、邊界字元）。
* **測試機密隔離（Environment Security）**：透過 `dotenv` 管理敏感測試帳號密碼（`.env`），並設定 `.gitignore` 排除上傳，符合資安與版本控制規範。
* **多瀏覽器相容性驗證**：支援 Chromium、Firefox、WebKit 跨瀏覽器執行，並產出視覺化 HTML 測試報告以利問題追蹤。
* **AI 輔助開發流程**：結合 VS Code、Cursor AI 與 PowerShell 進行腳本開發、Locator 定位除錯與測試案例結構化整理。

---

## 📁 專案目錄結構

```text
playwright-demo/
├── test-data/
│   └── Test_auto.csv          # 標準化測試案例與測試資料表（正向 / 逆向 / 邊界案例）
├── tests/
│   ├── login-from-csv.spec.ts # 讀取 CSV 與 .env 的資料驅動登入測試腳本
│   └── login-and-cart.spec.ts # 登入與購物車核心主流程（Smoke Test）腳本
├── .env                       # 本地端環境變數（儲存測試帳密，已加入 .gitignore）
├── .env.example               # 環境變數範本檔（供團隊成員參考設定）
├── .gitignore                 # Git 版控忽略清單
├── playwright.config.ts       # Playwright 全域設定檔（baseURL、瀏覽器與報告設定）
└── README.md                  # 專案說明文件