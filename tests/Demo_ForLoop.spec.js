import {test, expect} from '@playwright/test'
test('test',async({page})=>{

    await page.goto('https://amazon.in')
    await page.locator("#twotabsearchtextbox").fill("book")
    await page.waitForTimeout(5000)
    await page.waitForSelector("[id*='sac-suggestion-row']", {state:"visible"})
    const elements=await page.locator("[id*=sac-suggestion-row").all()
    console.log("elements "+elements.length())

})