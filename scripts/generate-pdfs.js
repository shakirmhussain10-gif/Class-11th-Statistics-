const fs = require('fs');
const path = require('path');

const CHAPTERS = require('../data/chapters.js');
const templatePath = path.join(__dirname, '../pdf-templates/template.html');
const template = fs.readFileSync(templatePath, 'utf8');
const outDir = path.join(__dirname, '../pdfs');
const htmlDir = path.join(__dirname, '../pdf-html');

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
if (!fs.existsSync(htmlDir)) fs.mkdirSync(htmlDir, { recursive: true });

function buildChapterHtml(ch) {
  let html = `
  <div class="cover">
    <p style="font-size:10pt;margin-bottom:30px;">PUNJAB CURRICULUM AND TEXTBOOK BOARD, LAHORE</p>
    <h1>A Textbook of STATISTICS</h1>
    <h2>For Class 11</h2>
    <p style="margin-top:40px;font-size:14pt;font-weight:bold;">Chapter ${ch.id}</p>
    <p style="font-size:13pt;">${ch.title}</p>
    <p style="margin-top:40px;">Complete Study Guide</p>
    <p>Notes · MCQs · Short Questions with Answers</p>
    <p style="margin-top:30px;font-size:10pt;">English Language</p>
  </div>

  <div class="page-header">Class 11 Statistics — Chapter ${ch.id}: ${ch.title}</div>
  `;

  html += `<h2 class="chapter-title">CHAPTER ${ch.id}: ${ch.title.toUpperCase()}</h2>`;
  html += `<h3 class="section-title">STUDY NOTES</h3>`;

  ch.sections.forEach(s => {
    html += `<h3 class="section-title">${s.id} ${s.title}</h3>`;
    html += s.content.replace(/class="data-table"/g, '');
  });

  html += `<div class="section-divider"><h2>MCQs — Chapter ${ch.id}</h2></div>`;
  ch.mcqs.forEach((m, i) => {
    html += `<div class="mcq-block">
      <div class="q">Q${i + 1}. ${m.q}</div>
      <div class="opts">
        ${m.options.map((o, j) => `<div>${String.fromCharCode(97 + j)}) ${o}</div>`).join('')}
      </div>
      <div class="ans">Answer: ${String.fromCharCode(97 + m.answer)}) ${m.options[m.answer]}</div>
    </div>`;
  });

  html += `<div class="section-divider"><h2>SHORT QUESTIONS — Chapter ${ch.id}</h2></div>`;
  ch.shorts.forEach((s, i) => {
    html += `<div class="short-block">
      <div class="q">Q${i + 1}. ${s.q}</div>
      <div class="a">Ans: ${s.a}</div>
    </div>`;
  });

  return template.replace('<!--CONTENT-->', html);
}

async function generatePdfs() {
  let puppeteer;
  try {
    puppeteer = require('puppeteer');
  } catch (e) {
    console.log('Puppeteer not installed. Generating HTML only. Run: npm install && npm run generate-pdfs');
    CHAPTERS.forEach(ch => {
      const html = buildChapterHtml(ch);
      const htmlFile = path.join(htmlDir, `chapter-${ch.id}.html`);
      fs.writeFileSync(htmlFile, html);
      console.log(`Created: pdf-html/chapter-${ch.id}.html`);
    });
    return;
  }

  const chromePaths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
  ];
  const executablePath = chromePaths.find(p => fs.existsSync(p));
  const browser = await puppeteer.launch({
    headless: true,
    executablePath,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();

  for (const ch of CHAPTERS) {
    const html = buildChapterHtml(ch);
    const htmlFile = path.join(htmlDir, `chapter-${ch.id}.html`);
    const pdfFile = path.join(outDir, `chapter-${ch.id}.pdf`);
    fs.writeFileSync(htmlFile, html);

    await page.goto('file://' + htmlFile.replace(/\\/g, '/'), { waitUntil: 'networkidle0' });
    await page.pdf({
      path: pdfFile,
      format: 'A4',
      printBackground: true,
      margin: { top: '15mm', bottom: '15mm', left: '12mm', right: '12mm' }
    });
    console.log(`Generated: pdfs/chapter-${ch.id}.pdf`);
  }

  await browser.close();
  console.log('All PDFs generated successfully!');
}

generatePdfs().catch(err => {
  console.error(err);
  process.exit(1);
});
