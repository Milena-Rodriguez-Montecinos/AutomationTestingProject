import { test } from '@playwright/test'
import { LoginPage } from '../pages/login.page'

test('user login', async ({ page }) => {

  const login = new LoginPage(page)

  await page.goto("https://example.com")

  await login.login("admin","1234")

})
