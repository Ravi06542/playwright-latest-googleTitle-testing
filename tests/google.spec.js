import {test, expect} from '@playwright/test';
test('Open Google and Check Title', async({page})=>{
    await page.goto('http://google.com');

    await expect (page).toHaveTitle(/Google/);
})

//run - npx playwright test