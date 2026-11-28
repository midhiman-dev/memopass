const {test,expect}=require('@playwright/test');
const fs=require('node:fs/promises');
const {pathToFileURL}=require('node:url');
const {hashTag,policy}=require('../scripts/csp.cjs');
test('offline download is clean, CSP-valid and runs without network',async({page,context},testInfo)=>{
  await page.goto('/index.html');
  await page.locator('#customWord').fill('Syntheticofflineword');
  const secret=await page.locator('#passwordOutput').inputValue();
  await page.locator('#themeBtn').click();
  const downloadPromise=page.waitForEvent('download');
  await page.locator('#downloadBtn').click();
  const download=await downloadPromise;
  const path=testInfo.outputPath('offline.html');
  await download.saveAs(path);
  const html=await fs.readFile(path,'utf8');
  expect(!html.includes(secret)&&!html.includes('Syntheticofflineword')).toBe(true);
  for(const tag of ['script','style']) expect(policy(html).includes(tag+"-src 'sha256-"+hashTag(html,tag)+"'")).toBe(true);
  await context.setOffline(true);
  try {
    await page.goto(pathToFileURL(path).href);
    await expect(page.locator('#generateBtn')).toBeEnabled();
    await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
    await expect(page.locator('#customWord')).toBeEmpty();
    await expect(page.locator('#passwordOutput')).toHaveAttribute('type','password');
    expect((await page.locator('#passwordOutput').inputValue()).length>0).toBe(true);
  } finally { await context.setOffline(false); await fs.unlink(path).catch(()=>{}); }
});
