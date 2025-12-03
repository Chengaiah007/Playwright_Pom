import { test, expect } from '@playwright/test'

test ('My First Test', async ({page}) => {

    await page.goto('https://google.com')
    await expect(page).toHaveTitle('Google')
    await page.waitForTimeout(5000);
    console.log(await page.locator(".gNO89b",{exact:true}).allTextContents()) 
});