import {test,expect} from '@playwright/test'

test('assertions',async({page})=>{
 await page.goto('https://kitchen.applitools.com/')
 await page.pause()
 await expect(page.getByRole('heading', { name: 'The Kitchen' })).toHaveCount(1)

 if (page.getByRole('heading', { name: 'The Kitchen' })){

    await page.getByRole('heading', { name: 'The Kitchen' }).click()
 }
//element hidden or visible
 await expect(page.getByRole('heading', { name: 'The Kitchen' })).toBeVisible()
 //await expect.soft(page.getByRole('heading', { name: 'The Kitchen' })).toBeHidden()
 //element enabled or disabled
 await expect(page.getByRole('heading', { name: 'The Kitchen' })).toBeEnabled()
 //await expect.soft(page.getByRole('heading', { name: 'The Kitchen' })).toBeDisabled()
 await expect(page.getByRole('heading', { name: 'The Kitchen' })).toHaveText('The Kitchen')
 await page.pause()
// await expect.soft(page.getByRole('heading', { name: 'The Kitchen' })).not.toHaveText('The Kitchen')
await expect(page.getByRole('heading', { name: 'The Kitchen' })).toHaveAttribute('class','chakra-heading css-dpmy2a')
await expect(page.getByRole('heading', { name: 'The Kitchen' })).toHaveClass('chakra-heading css-dpmy2a')
await expect(page).toHaveURL('https://kitchen.applitools.com/')
await expect(page).toHaveScreenshot()



})