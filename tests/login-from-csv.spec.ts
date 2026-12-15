import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

// 1. 載入 .env 裡的帳號密碼
dotenv.config();

// 2. 讀取 test-data/Test_auto.csv
const records = parse(
  fs.readFileSync(path.join(__dirname, '../test-data/Test_auto.csv')),
  { columns: true, skip_empty_lines: true }
) as Record<string, string>[];

for (const tc of records) {
  // 只挑選有設定帳號密碼測試的案例（例如 TC-008 ~ TC-010）
  if (!['TC-003','TC-008', 'TC-009', 'TC-010'].includes(tc['Case ID'])) continue;

  test(`${tc['Case ID']} - ${tc['測試項目']}`, async ({ page }) => {
    // 3. 自動使用 playwright.config.ts 設定的 baseURL
    await page.goto('/');

    // 4. 若 CSV 寫 ENV_USER，就自動帶入 .env 裡的真實帳密；否則帶入 CSV 裡的逆向測試值
    const username = tc['測試帳號'] === 'ENV_USER' ? process.env.TEST_USERNAME! : tc['測試帳號'];
    const password = tc['測試密碼'] === 'ENV_PASS' ? process.env.TEST_PASSWORD! : tc['測試密碼'];

    // 5. 填入網頁的帳號、密碼並點擊登入（locator 請換成你實際網站錄製到的定位）
    await page.locator('[data-test="username"]').fill(username);
    await page.locator('[data-test="password"]').fill(password);
    await page.locator('[data-test="login-button"]').click();

    // 6. 驗證結果
    if (tc['Case ID'] === 'TC-008') {
      // 正向登入成功驗證
      await expect(page).not.toHaveURL(/login/);
    } else {
      // 逆向錯誤提示驗證
      await expect(page.locator('[data-test="error"]')).toContainText(tc['預期結果']);
    }
  });
}