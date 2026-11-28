const {test,expect}=require('@playwright/test');
const N=7772;
const wordBits=n=>Array.from({length:n},(_,i)=>Math.log2(N-i)).reduce((a,b)=>a+b,0);
const patternBits=(w,d,s)=>wordBits(w)+(w-1)*2+d*Math.log2(10)+s*3;
const output=p=>p.locator('#passwordOutput');
async function entropy(page,bits){
  await expect(page.locator('#entropyText')).toContainText('~'+bits.toFixed(1)+' bits');
}
async function validPattern(page,w,d,s,connector='@'){
  const password=await output(page).inputValue();
  const esc=connector.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&');
  const re=new RegExp('^[A-Z][a-z]*'+esc+'(?:[A-Z][a-z]*[#$&*]){'+(w-1)+'}\\d{'+d+'}[!@#$%&*?]{'+s+'}$');
  expect(re.test(password)).toBe(true);
  const words=password.match(/[A-Z][a-z]*/g);
  expect(new Set(words).size===w).toBe(true);
}
test.beforeEach(async({page})=>{await page.goto('/index.html'); await expect(page.locator('#generateBtn')).toBeEnabled();});
test('strong default is masked and meets pattern and entropy',async({page})=>{
  await expect(page.locator('[data-preset=strong]')).toHaveAttribute('aria-pressed','true');
  await expect(output(page)).toHaveAttribute('type','password');
  await validPattern(page,2,6,5); await entropy(page,patternBits(2,6,5));
  await expect(page.locator('#weakWarning')).toBeHidden();
});
for(const [key,w,d,s] of [['standard',1,4,4],['strong',2,6,5],['max',3,6,6]]){
  test('pattern preset '+key,async({page})=>{
    await page.locator('[data-preset='+key+']').click();
    await validPattern(page,w,d,s); await entropy(page,patternBits(w,d,s));
    if(key==='standard') await expect(page.locator('#weakWarning')).toContainText('Below 60 bits');
    else await expect(page.locator('#weakWarning')).toBeHidden();
  });
}
test('custom settings and connector',async({page})=>{
  await page.locator('#wordCount').selectOption('3');
  await page.locator('#connector').selectOption('_');
  await page.locator('#numLength').selectOption('3');
  await page.locator('#symLength').selectOption('2');
  await validPattern(page,3,3,2,'_'); await entropy(page,patternBits(3,3,2));
});
test('custom word excludes its entropy; invalid input fails closed; recovery',async({page})=>{
  await page.locator('#customWord').fill('Syntheticexample');
  await expect(page.locator('#customWarning')).toContainText('0 bits');
  expect((await output(page).inputValue()).startsWith('Syntheticexample@')).toBe(true);
  await entropy(page,Math.log2(N)+2+6*Math.log2(10)+15);
  await expect(page.locator('#weakWarning')).toBeVisible();
  await page.locator('#customWord').fill('Example123');
  await expect(page.locator('#copyBtn')).toBeDisabled();
  await expect(output(page)).toBeEmpty();
  await expect(page.locator('#customWord')).toHaveAttribute('aria-invalid','true');
  await page.locator('#customWord').fill('');
  await expect(page.locator('#copyBtn')).toBeEnabled();
});
test('invalid connector fails closed',async({page})=>{
  await page.locator('#connector').evaluate(el=>{el.add(new Option('invalid','a'));el.value='a';el.dispatchEvent(new Event('change',{bubbles:true}));});
  await expect(output(page)).toBeEmpty();
  await expect(page.locator('#copyBtn')).toBeDisabled();
});
test('passphrase presets and custom counts are distinct',async({page})=>{
  await page.locator('#phraseMode').click();
  await expect(page.locator('#phraseCount')).toHaveValue('6');
  await expect(page.locator('#patternFields')).toBeHidden();
  for(const [key,count] of [['standard',4],['strong',6],['max',8]]){
    await page.locator('[data-preset='+key+']').click();
    const words=(await output(page).inputValue()).split('-');
    expect(words.length===count && new Set(words).size===count && words.every(w=>/^[a-z]+$/.test(w))).toBe(true);
    await entropy(page,wordBits(count));
  }
  for(const count of [4,5,6,7,8]){
    await page.locator('#phraseCount').selectOption(String(count));
    for(const separator of ['-','_','.',' ']){
      await page.locator('#phraseSeparator').selectOption(separator);
      const words=(await output(page).inputValue()).split(separator);
      expect(words.length===count && new Set(words).size===count && words.every(w=>/^[a-z]+$/.test(w))).toBe(true);
      await entropy(page,wordBits(count));
    }
  }
  await page.locator('#patternMode').click();
  await expect(page.locator('#patternFields')).toBeVisible();
});
test('reveal, hide and regeneration remask output',async({page})=>{
  await page.locator('#visibilityBtn').click();
  await expect(output(page)).toHaveAttribute('type','text');
  await page.locator('#visibilityBtn').click();
  await expect(output(page)).toHaveAttribute('type','password');
  await page.locator('#visibilityBtn').click();
  await page.locator('#generateBtn').click();
  await expect(output(page)).toHaveAttribute('type','password');
  await validPattern(page,2,6,5);
});
test('theme switches and accessible label changes',async({page})=>{
  await page.locator('#themeBtn').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await expect(page.locator('#themeBtn')).toHaveAttribute('aria-label','Switch to dark theme');
  await page.locator('#themeBtn').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
});
