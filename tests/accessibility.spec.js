const {test,expect}=require('@playwright/test');
test('mobile width, focus and labels',async({page})=>{
  await page.setViewportSize({width:360,height:780});
  await page.goto('/index.html');
  await expect(page.getByRole('heading',{name:'MemoPass'})).toBeVisible();
  await expect(page.getByRole('button',{name:'Show password'})).toBeVisible();
  await expect(page.getByLabel('Generated password')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth)).toBe(true);
  await page.locator('#themeBtn').focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('#patternMode')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#patternMode')).toHaveAttribute('aria-pressed','true');
});
