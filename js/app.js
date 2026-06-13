let currentChapter = 1;
let currentView = 'notes';

function init() {
  renderStats();
  renderHomeChapters();
  renderChapterList();
  renderPdfGrid();
  setupNav();
  loadChapter(1);
}

function renderStats() {
  const totalMcqs = CHAPTERS.reduce((s, c) => s + c.mcqs.length, 0);
  const totalShorts = CHAPTERS.reduce((s, c) => s + c.shorts.length, 0);
  const totalSections = CHAPTERS.reduce((s, c) => s + c.sections.length, 0);
  document.getElementById('stats-row').innerHTML = `
    <div class="stat-box"><div class="num">${CHAPTERS.length}</div><div class="label">Chapters</div></div>
    <div class="stat-box"><div class="num">${totalSections}</div><div class="label">Sections</div></div>
    <div class="stat-box"><div class="num">${totalMcqs}</div><div class="label">MCQs</div></div>
    <div class="stat-box"><div class="num">${totalShorts}</div><div class="label">Short Q&A</div></div>
  `;
}

function renderHomeChapters() {
  document.getElementById('home-chapters').innerHTML = CHAPTERS.map(ch => `
    <div class="pdf-card">
      <div class="pdf-icon">📚</div>
      <h4>Chapter ${ch.id}: ${ch.title}</h4>
      <p>${ch.sections.length} sections · ${ch.mcqs.length} MCQs · ${ch.shorts.length} Short Q</p>
      <button class="pdf-btn" onclick="goToChapter(${ch.id})">Start Studying</button>
    </div>
  `).join('');
}

function renderChapterList() {
  document.getElementById('chapter-list').innerHTML = CHAPTERS.map(ch => `
    <li class="chapter-item" data-ch="${ch.id}" onclick="loadChapter(${ch.id})">
      <span class="num">Ch ${ch.id}</span>${ch.title}
    </li>
  `).join('');
}

function renderPdfGrid() {
  document.getElementById('pdf-grid').innerHTML = CHAPTERS.map(ch => `
    <div class="pdf-card">
      <div class="pdf-icon">📄</div>
      <h4>Chapter ${ch.id}: ${ch.title}</h4>
      <p>Complete notes, MCQs & short questions</p>
      <button class="pdf-btn" onclick="openPdf(${ch.id})">Open PDF</button>
      <a class="pdf-btn" style="margin-left:0.5rem;background:var(--surface);border:1px solid var(--border)" href="pdfs/chapter-${ch.id}.pdf" download>Download</a>
    </div>
  `).join('');
}

function setupNav() {
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const page = tab.dataset.page;
      document.getElementById('home-page').classList.toggle('hidden', page !== 'home');
      document.getElementById('study-page').classList.toggle('hidden', page !== 'study');
      document.getElementById('pdfs-page').classList.toggle('hidden', page !== 'pdfs');
    });
  });

  document.querySelectorAll('.view-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.view-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentView = tab.dataset.view;
      renderContent();
    });
  });

  document.getElementById('pdf-close').addEventListener('click', () => {
    document.getElementById('pdf-modal').classList.remove('open');
    document.getElementById('pdf-frame').src = '';
  });
}

function goToChapter(id) {
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.querySelector('[data-page="study"]').classList.add('active');
  document.getElementById('home-page').classList.add('hidden');
  document.getElementById('study-page').classList.remove('hidden');
  document.getElementById('pdfs-page').classList.add('hidden');
  loadChapter(id);
}

function loadChapter(id) {
  currentChapter = id;
  document.querySelectorAll('.chapter-item').forEach(el => {
    el.classList.toggle('active', parseInt(el.dataset.ch) === id);
  });
  const ch = CHAPTERS.find(c => c.id === id);
  if (!ch) return;

  document.getElementById('section-nav').classList.remove('hidden');
  document.getElementById('section-links').innerHTML = ch.sections.map(s =>
    `<a class="section-link" onclick="scrollToSection('${s.id}')">${s.id} ${s.title}</a>`
  ).join('');

  renderContent();
}

function scrollToSection(id) {
  const el = document.getElementById('sec-' + id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderContent() {
  const ch = CHAPTERS.find(c => c.id === currentChapter);
  const area = document.getElementById('content-area');

  if (currentView === 'notes') {
    area.innerHTML = `
      <div class="content-card">
        <span class="chapter-badge">Chapter ${ch.id}</span>
        <h2>${ch.title}</h2>
        ${ch.sections.map(s => `
          <div class="section-block" id="sec-${s.id}">
            <h3>${s.id} ${s.title}</h3>
            ${s.content}
          </div>
        `).join('')}
      </div>`;
  } else if (currentView === 'mcqs') {
    area.innerHTML = `
      <div class="content-card">
        <h2>MCQs — Chapter ${ch.id}: ${ch.title}</h2>
        <p style="color:var(--text-muted);margin-bottom:1.5rem">${ch.mcqs.length} questions with correct answers</p>
        ${ch.mcqs.map((m, i) => `
          <div class="mcq-item" id="mcq-${i}">
            <div class="q-num">Q${i + 1}</div>
            <div class="question">${m.q}</div>
            <ul class="mcq-options">
              ${m.options.map((opt, j) => `
                <li data-idx="${j}" onclick="checkMcq(${i}, ${j}, ${m.answer})">${String.fromCharCode(97 + j)}) ${opt}</li>
              `).join('')}
            </ul>
            <div class="mcq-answer">✓ Correct Answer: <strong>${String.fromCharCode(97 + m.answer)}) ${m.options[m.answer]}</strong></div>
            <button class="show-ans-btn" onclick="revealMcq(${i})">Show Answer</button>
          </div>
        `).join('')}
      </div>`;
  } else {
    area.innerHTML = `
      <div class="content-card">
        <h2>Short Questions — Chapter ${ch.id}: ${ch.title}</h2>
        <p style="color:var(--text-muted);margin-bottom:1.5rem">${ch.shorts.length} questions with answers</p>
        ${ch.shorts.map((s, i) => `
          <div class="short-item" id="short-${i}">
            <div class="q"><strong>Q${i + 1}.</strong> ${s.q}</div>
            <div class="a"><strong>Answer:</strong> ${s.a}</div>
            <button class="show-ans-btn" onclick="revealShort(${i})">Show Answer</button>
          </div>
        `).join('')}
      </div>`;
  }
}

function checkMcq(qIdx, optIdx, correct) {
  const item = document.getElementById('mcq-' + qIdx);
  item.querySelectorAll('.mcq-options li').forEach((li, j) => {
    li.classList.remove('correct', 'wrong');
    if (j === correct) li.classList.add('correct');
    else if (j === optIdx) li.classList.add('wrong');
  });
  item.classList.add('revealed');
}

function revealMcq(i) {
  document.getElementById('mcq-' + i).classList.add('revealed');
}

function revealShort(i) {
  document.getElementById('short-' + i).classList.add('revealed');
}

function openPdf(chId) {
  const ch = CHAPTERS.find(c => c.id === chId);
  document.getElementById('pdf-modal-title').textContent = `Chapter ${chId}: ${ch.title}`;
  document.getElementById('pdf-frame').src = `pdfs/chapter-${chId}.pdf`;
  document.getElementById('pdf-modal').classList.add('open');
}

document.addEventListener('DOMContentLoaded', init);
