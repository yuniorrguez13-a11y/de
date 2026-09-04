// Usage: node build.js [--parts p0,p1,...] [--out out/deck.pptx]
const path = require('path');
const fs = require('fs');
const H = require('./design');
const args = process.argv.slice(2);
const get = (flag, def) => { const i = args.indexOf(flag); return i >= 0 ? args[i + 1] : def; };
const allParts = fs.readdirSync(path.join(__dirname, 'parts')).filter(f => /^p\d+.*\.js$/.test(f)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)) || a.localeCompare(b));
const wanted = get('--parts', null);
const parts = wanted ? wanted.split(',').map(p => allParts.find(f => f.startsWith(p + '_') || f === p + '.js' || f === p) || (() => { throw new Error('No part ' + p); })()) : allParts;
const out = get('--out', 'out/deck.pptx');
(async () => {
  const pres = H.newPres();
  for (const p of parts) {
    const mod = require(path.join(__dirname, 'parts', p));
    const before = H.state.page;
    await mod(pres, H);
    console.log(`${p}: slides ${before + 1}-${H.state.page}`);
  }
  fs.mkdirSync(path.dirname(out), { recursive: true });
  await pres.writeFile({ fileName: out });
  const n = await require('./postfix')(out);
  console.log('wrote', out, 'total slides', H.state.page, '| postfix removed', n, 'duplicate pPr');
})().catch(e => { console.error(e); process.exit(1); });
