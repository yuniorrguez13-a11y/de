// Post-process a pptx written by pptxgenjs: keep only the first <a:pPr> in each <a:p>
// (pptxgenjs emits one pPr per run, which cancels bullets/numbering on mixed-format paragraphs).
const JSZip = require('jszip');
const fs = require('fs');
async function postfix(file) {
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  let fixed = 0;
  for (const name of Object.keys(zip.files)) {
    if (!/^ppt\/slides\/slide\d+\.xml$/.test(name)) continue;
    let xml = await zip.file(name).async('string');
    const out = xml.replace(/<a:p>([\s\S]*?)<\/a:p>/g, (m, inner) => {
      let seen = 0;
      const cleaned = inner.replace(/<a:pPr\b[^>]*\/>|<a:pPr\b[^>]*>[\s\S]*?<\/a:pPr>/g, (pp) => (seen++ === 0 ? pp : (fixed++, '')));
      return '<a:p>' + cleaned + '</a:p>';
    });
    zip.file(name, out);
  }
  fs.writeFileSync(file, await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  return fixed;
}
module.exports = postfix;
if (require.main === module) postfix(process.argv[2]).then(n => console.log('postfix removed', n, 'duplicate pPr'));
