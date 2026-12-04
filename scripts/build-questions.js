// يقرأ كل ملفات الأسئلة في docs/ ويكتب src/data/questions.json
// (يُستخدم في القوائم وروابط «أسئلة ذات صلة»). يعمل تلقائيًا قبل start و build.
const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const DOCS = path.join(__dirname, '..', 'docs');
const out = [];

// أول فقرة نصية من المقال (بدون شريط المراجعة والصور والعناوين) تظهر كوصف قصير في القوائم
function excerptOf(md) {
  let inBlock = false;
  for (const raw of md.split(/\r?\n/)) {
    const line = raw.trim();
    if (line.startsWith(':::')) { inBlock = !inBlock; continue; }
    if (inBlock || !line) continue;
    if (/^(#|!\[|<|\||>|[-*]\s|\d+\.\s)/.test(line)) continue;
    const text = line.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').trim();
    if (!text) continue;
    if (text.length <= 140) return text;
    const cut = text.slice(0, 140);
    return cut.slice(0, cut.lastIndexOf(' ') > 80 ? cut.lastIndexOf(' ') : 140).replace(/[،,:؛\s]+$/, '') + '…';
  }
  return '';
}
for (const section of fs.readdirSync(DOCS)) {
  const dir = path.join(DOCS, section);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const file of fs.readdirSync(dir)) {
    if (!/\.mdx?$/.test(file) || /^index\./.test(file)) continue;
    const { data, content } = matter.read(path.join(dir, file));
    if (!data.question) continue;
    const id = String(data.id);
    out.push({
      id,
      sectionKey: section,
      section: data.section,
      level: data.level,
      question: data.question,
      path: `/docs/${section}/${id}`,
      review: !!data.needsReview,
      excerpt: excerptOf(content),
    });
  }
}
const ids = new Set();
for (const q of out) {
  if (ids.has(q.id)) throw new Error(`رقم السؤال مكرر: ${q.id}`);
  ids.add(q.id);
  if (!['مبتدئ', 'متقدم'].includes(q.level)) throw new Error(`level غير صحيح في السؤال ${q.id}`);
}
out.sort((a, b) => Number(a.id) - Number(b.id));
fs.writeFileSync(path.join(__dirname, '..', 'src', 'data', 'questions.json'), JSON.stringify(out, null, 2) + '\n');
console.log(`questions.json: ${out.length} سؤال`);
