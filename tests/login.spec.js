import {test, expect} from '@playwright/test'

test('Validate login with valid', async({page})=>{
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user')
    // await page.pause()
    await page.locator('#password').fill('secret_sauce')
    await page.locator('#login-button').click()
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
    
}
)
test('testing @smoke',async({page})=>{
    console.log('testing for login')
}) 