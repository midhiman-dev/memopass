const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const filename = path.resolve(__dirname, '../index.html');
function hashTag(html, tag) {
  const matches = [...html.matchAll(new RegExp('<'+tag+'>([\\s\\S]*?)</'+tag+'>','g'))];
  if (matches.length !== 1) throw Error('Expected exactly one inline '+tag);
  return createHash('sha256').update(matches[0][1].replace(/\r\n?/g,'\n')).digest('base64');
}
function policy(html) {
  const m = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/);
  if (!m) throw Error('Missing CSP');
  return m[1];
}
if (require.main === module) {
  if (!process.argv.includes('--update')) throw Error('Use --update after reviewing source');
  let html = fs.readFileSync(filename,'utf8').replace(/\r\n?/g,'\n');
  const old = policy(html);
  let next = old;
  for (const tag of ['script','style']) {
    const re = new RegExp(tag+"-src 'sha256-[^']+'");
    if (!re.test(next)) throw Error('Missing hashed '+tag+' directive');
    next = next.replace(re, tag+"-src 'sha256-"+hashTag(html,tag)+"'");
  }
  fs.writeFileSync(filename,html.replace(old,next));
  console.log('Updated CSP hashes. Review diff and run tests.');
}
module.exports = {hashTag,policy};
