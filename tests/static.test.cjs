const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {hashTag, policy} = require('../scripts/csp.cjs');
const html = fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
test('CSP matches exact inline script and style',()=>{
  const csp=policy(html);
  for(const tag of ['script','style']) assert.ok(csp.includes(tag+"-src 'sha256-"+hashTag(html,tag)+"'"));
  assert.ok(!/unsafe-inline|unsafe-eval/.test(csp));
  for(const directive of ['default-src','connect-src','object-src','base-uri','form-action','worker-src']) assert.ok(csp.includes(directive+" 'none'"));
  assert.equal((html.match(/<script\b/gi)||[]).length,1);
  assert.ok(!/<script\b[^>]*\bsrc\s*=/i.test(html));
});
test('embedded dictionary is unique and contains 7772 lowercase words',()=>{
  const m=html.match(/const WORDS = "([^"]+)"\.split\(" "\)/);
  assert.ok(m);
  const words=m[1].split(' ');
  assert.equal(words.length,7772);
  assert.equal(new Set(words).size,words.length);
  assert.ok(words.every(w=>/^[a-z]+$/.test(w)));
});
