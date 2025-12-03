import {test,expect} from  '@playwright/test'

test('sauce demo', async({page})=>{

    // page.goto('htpps://www.saucdeemo.com/')
    await page.goto('https://www.saucedemo.com/')
    await page.pause()
    await page.getByPlaceholder('Username').click()
    await page.locator('id=user-name').fill('chengaiah')

})