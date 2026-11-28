const {test,expect}=require('@playwright/test');
test('no external runtime requests, errors or application storage',async({page})=>{
  const external=[];const errors=[];
  page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:4173/'))external.push(true);});
  page.on('pageerror',()=>errors.push(true));
  await page.goto('/index.html');
  await expect(page.locator('#generateBtn')).toBeEnabled();
  await page.locator('#generateBtn').click();
  await page.locator('#phraseMode').click();
  expect(external.length).toBe(0);expect(errors.length).toBe(0);
  expect(await page.evaluate(()=>localStorage.length===0&&sessionStorage.length===0&&document.cookie==='')).toBe(true);
});
test('CSP blocks unapproved inline script',async({page})=>{
  await page.goto('/index.html');
  await expect(page.locator('#generateBtn')).toBeEnabled();
  const blocked=await page.evaluate(async()=>{
    const violation=new Promise(resolve=>{
      document.addEventListener('securitypolicyviolation',e=>{if(e.effectiveDirective.startsWith('script-src'))resolve(true);},{once:true});
    });
    const s=document.createElement('script');s.textContent='window.__unauthorizedRan = true';document.body.append(s);
    const seen=await Promise.race([violation,new Promise(r=>setTimeout(()=>r(false),2000))]);
    return seen&&window.__unauthorizedRan!==true;
  });
  expect(blocked).toBe(true);
});
test('unavailable randomness fails closed',async({page})=>{
  await page.addInitScript(()=>Object.defineProperty(Crypto.prototype,'getRandomValues',{value:undefined,configurable:true}));
  await page.goto('/index.html');
  await expect(page.locator('#generateBtn')).toBeDisabled();
  await expect(page.locator('#copyBtn')).toBeDisabled();
  await expect(page.locator('#passwordOutput')).toBeEmpty();
});
test('clipboard API success path (mock)',async({page})=>{
  await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async value=>{window.__copiedMatches=value===document.querySelector('#passwordOutput').value;}}}));
  await page.goto('/index.html');
  await page.locator('#copyBtn').click();
  await expect(page.locator('#statusMsg')).toContainText('Copied.');
  expect(await page.evaluate(()=>window.__copiedMatches===true)).toBe(true);
});
test('clipboard fallback failure gives manual instructions (mock)',async({page})=>{
  await page.addInitScript(()=>{
    Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw Error('test');}}});
    document.execCommand=()=>false;
  });
  await page.goto('/index.html');
  await page.locator('#copyBtn').click();
  await expect(page.locator('#statusMsg')).toContainText('Automatic copy unavailable');
  expect(await page.locator('.clipboard-fallback').count()).toBe(0);
});
