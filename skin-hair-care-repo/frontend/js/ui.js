// ====== TRICHO CARE – UI CONTROLLER ======
// ui.js — Page routing, quiz rendering, results, dashboard, admin

// Escape text before putting it into innerHTML
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = u => /^https?:\/\//i.test(u || '') ? u : '#';

// ==============================
// STATE
// ==============================
let currentQuizType = 'hair';
let currentSection = 1;
let quizAnswers = {};
let currentResult = null;
let routineState = 'morning';
let historyChart = null;

// ==============================
// PAGE ROUTING
// ==============================
function showPage(name) {
  const cur = document.querySelector('.page.active');
  const next = document.getElementById(`page-${name}`);

  const swap = () => {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active', 'leaving'));
    next.classList.add('active');
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (name === 'dashboard') loadDashboard();
    if (name === 'admin') loadAdmin();
  };

  // Fade the old page out first, then fade the new one in
  if (cur && cur !== next) {
    cur.classList.add('leaving');
    setTimeout(swap, 160);
  } else {
    swap();
  }
}

function startAnalysis(type) {
  currentQuizType = type;
  currentSection = 1;
  quizAnswers = {};
  currentResult = null;
  document.getElementById('nextBtn').disabled = false;

  document.getElementById('quizTypeBadge').textContent =
    type === 'hair' ? 'Hair Analysis' : 'Skin Analysis';

  buildSectionsNav();
  renderSection(1);
  showPage('quiz');
}

// ==============================
// AUTH UI
// ==============================
function updateAuthUI() {
  const user = getCurrentUser();
  const loginBtn = document.getElementById('loginBtn');
  const signupBtn = document.getElementById('signupBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  const navUser = document.getElementById('navUser');
  const dashLink = document.getElementById('dashLink');
  const adminLink = document.getElementById('adminLink');

  if (user) {
    loginBtn.style.display = 'none';
    signupBtn.style.display = 'none';
    logoutBtn.style.display = 'inline-block';
    navUser.style.display = 'inline-block';
    navUser.textContent = '✦ ' + user.name.split(' ')[0];
    dashLink.style.display = 'inline-block';
    if (user.isAdmin) adminLink.style.display = 'inline-block';
  } else {
    loginBtn.style.display = 'inline-block';
    signupBtn.style.display = 'inline-block';
    logoutBtn.style.display = 'none';
    navUser.style.display = 'none';
    dashLink.style.display = 'none';
    adminLink.style.display = 'none';
  }
}

async function login() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('loginError');
  errEl.textContent = '';

  if (!email || !password) { errEl.textContent = 'Please fill in all fields.'; return; }

  try {
    await apiLogin(email, password);
    closeModal('loginModal');
    updateAuthUI();
    showToast('Welcome back!', 'success');
  } catch (e) {
    errEl.textContent = e.message;
  }
}

async function register() {
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;
  const errEl = document.getElementById('signupError');
  errEl.textContent = '';

  if (!name || !email || !password) { errEl.textContent = 'Please fill in all fields.'; return; }
  if (password.length < 6) { errEl.textContent = 'Password must be at least 6 characters.'; return; }

  try {
    await apiRegister(name, email, password);
    closeModal('signupModal');
    updateAuthUI();
    showToast('Account created! Welcome to the Skin & Hair Care Recommendation System.', 'success');
  } catch (e) {
    errEl.textContent = e.message;
  }
}

function logout() {
  apiLogout();
  updateAuthUI();
  showPage('home');
  showToast('Signed out successfully.');
}

// ==============================
// MODAL HELPERS
// ==============================
function showModal(id) {
  const el = document.getElementById(id);
  el.classList.remove('closing');
  el.classList.add('open');
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (!el.classList.contains('open')) return;
  el.classList.add('closing');
  setTimeout(() => el.classList.remove('open', 'closing'), 220);
}
function switchModal(from, to) {
  closeModal(from);
  showModal(to);
}

// ==============================
// QUIZ ENGINE
// ==============================
function buildSectionsNav() {
  const sections = getSections(currentQuizType);
  const nav = document.getElementById('sectionsNav');
  nav.innerHTML = sections.map((s, i) => `
    <div class="section-nav-item" id="snav-${i+1}" onclick="jumpToSection(${i+1})">
      <div class="sni-dot"></div>
      <span>${s.title}</span>
    </div>
  `).join('');
}

function jumpToSection(n) {
  if (n <= currentSection) renderSection(n);
}

function renderSection(sectionNum) {
  currentSection = sectionNum;
  const sections = getSections(currentQuizType);
  const sectionData = sections[sectionNum - 1];
  const visibleQs = getVisibleQuestions(sectionNum, quizAnswers, currentQuizType);

  // Update progress
  const totalSections = sections.length;
  const pct = ((sectionNum - 1) / totalSections) * 100;
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('stepLabel').textContent = `Section ${sectionNum} of ${totalSections}`;

  // Update confidence
  const answeredCount = getAnsweredCount(quizAnswers);
  const totalVisible = getTotalVisibleQuestions(quizAnswers, currentQuizType);
  const confPct = Math.round(Math.min(98, (answeredCount / Math.max(1, totalVisible)) * 100));
  document.getElementById('confidenceFill').style.width = confPct + '%';
  document.getElementById('confidenceVal').textContent = confPct + '%';

  // Update nav highlighting
  document.querySelectorAll('.section-nav-item').forEach((el, i) => {
    el.classList.remove('active', 'completed');
    if (i + 1 === sectionNum) el.classList.add('active');
    if (i + 1 < sectionNum) el.classList.add('completed');
  });

  // Render questions
  const container = document.getElementById('quizContainer');
  container.innerHTML = `
    <div class="quiz-section-title">${sectionData.title}</div>
    <div class="quiz-section-sub">${sectionData.sub}</div>
    ${visibleQs.length === 0
      ? '<p style="color:var(--text-muted);font-size:14px;">No questions for this section based on your profile.</p>'
      : visibleQs.map(q => renderQuestion(q)).join('')
    }
  `;

  // Restore saved answers
  visibleQs.forEach(q => restoreAnswer(q));

  // Update q counter
  document.getElementById('qCounter').textContent = `${visibleQs.length} question${visibleQs.length !== 1 ? 's' : ''}`;

  // Prev/Next buttons
  document.getElementById('prevBtn').style.display = sectionNum > 1 ? 'inline-block' : 'none';
  document.getElementById('nextBtn').textContent =
    sectionNum === totalSections ? 'Analyze →' : 'Continue →';

  container.style.animation = 'none';
  container.offsetHeight;
  container.style.animation = 'fadeIn 0.3s ease';
}

function renderQuestion(q) {
  let inputHtml = '';

  if (q.type === 'single') {
    inputHtml = `<div class="options-grid">${
      q.options.map(o => `
        <button class="option-btn" data-qid="${q.id}" data-val="${o.value}" onclick="selectSingle('${q.id}', '${o.value}', this)">
          <span class="option-check"></span>
          ${o.label}
        </button>
      `).join('')
    }</div>`;
  } else if (q.type === 'multi') {
    inputHtml = `<div class="options-grid">${
      q.options.map(o => `
        <button class="option-btn option-multi" data-qid="${q.id}" data-val="${o.value}" onclick="selectMulti('${q.id}', '${o.value}', this)">
          <span class="option-check"></span>
          ${o.label}
        </button>
      `).join('')
    }</div>`;
  } else if (q.type === 'scale') {
    const def = q.defaultVal || Math.floor((q.min + q.max) / 2);
    if (!quizAnswers[q.id]) quizAnswers[q.id] = def;
    inputHtml = `
      <div class="scale-input">
        <div class="scale-value" id="scale-val-${q.id}">${def}</div>
        <input type="range" min="${q.min}" max="${q.max}" step="1" value="${def}"
          oninput="updateScale('${q.id}', this.value)">
        <div class="scale-labels">
          <span>${q.minLabel || q.min}</span>
          <span>${q.maxLabel || q.max}</span>
        </div>
      </div>`;
  } else if (q.type === 'text') {
    inputHtml = `
      <div class="text-input">
        <textarea id="text-${q.id}" rows="3" placeholder="Type your answer..."
          oninput="quizAnswers['${q.id}'] = this.value"></textarea>
      </div>`;
  }

  return `
    <div class="question-block" id="qblock-${q.id}">
      <div class="question-text">${q.question}</div>
      ${q.subtext ? `<div class="question-subtext">${q.subtext}</div>` : ''}
      ${inputHtml}
    </div>
  `;
}

function restoreAnswer(q) {
  const saved = quizAnswers[q.id];
  if (!saved) return;

  if (q.type === 'single') {
    document.querySelectorAll(`[data-qid="${q.id}"]`).forEach(btn => {
      if (btn.dataset.val === saved) btn.classList.add('selected');
    });
  } else if (q.type === 'multi') {
    const savedArr = Array.isArray(saved) ? saved : [saved];
    document.querySelectorAll(`[data-qid="${q.id}"]`).forEach(btn => {
      if (savedArr.includes(btn.dataset.val)) btn.classList.add('selected');
    });
  } else if (q.type === 'scale') {
    const rangeEl = document.querySelector(`input[type="range"]`);
    if (rangeEl) rangeEl.value = saved;
    const valEl = document.getElementById(`scale-val-${q.id}`);
    if (valEl) valEl.textContent = saved;
  } else if (q.type === 'text') {
    const el = document.getElementById(`text-${q.id}`);
    if (el) el.value = saved;
  }
}

function selectSingle(qid, val, btn) {
  document.querySelectorAll(`[data-qid="${qid}"]`).forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  quizAnswers[qid] = val;
  refreshVisibleQuestions();
  updateConfidence();
}

function selectMulti(qid, val, btn) {
  if (!Array.isArray(quizAnswers[qid])) quizAnswers[qid] = [];

  if (val === 'none') {
    quizAnswers[qid] = ['none'];
    document.querySelectorAll(`[data-qid="${qid}"]`).forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  } else {
    const noneIdx = quizAnswers[qid].indexOf('none');
    if (noneIdx > -1) {
      quizAnswers[qid].splice(noneIdx, 1);
      document.querySelectorAll(`[data-qid="${qid}"][data-val="none"]`).forEach(b => b.classList.remove('selected'));
    }
    if (btn.classList.contains('selected')) {
      btn.classList.remove('selected');
      quizAnswers[qid] = quizAnswers[qid].filter(v => v !== val);
    } else {
      btn.classList.add('selected');
      quizAnswers[qid].push(val);
    }
  }
  refreshVisibleQuestions();
  updateConfidence();
}

function updateScale(qid, val) {
  quizAnswers[qid] = parseInt(val);
  const el = document.getElementById(`scale-val-${qid}`);
  if (el) el.textContent = val;
  updateConfidence();
}

// Re-evaluate conditions after each answer; add/remove follow-up questions live
function refreshVisibleQuestions() {
  const visible = getVisibleQuestions(currentSection, quizAnswers, currentQuizType);
  const visibleIds = visible.map(q => q.id);
  const container = document.getElementById('quizContainer');
  const rendered = [...container.querySelectorAll('.question-block')].map(el => el.id.replace('qblock-', ''));
  if (visibleIds.join('|') === rendered.join('|')) return;

  // Remove questions that are now hidden (and forget their answers)
  getSectionQuestions(currentSection).forEach(q => {
    if (!visibleIds.includes(q.id)) {
      delete quizAnswers[q.id];
      const old = document.getElementById('qblock-' + q.id);
      if (old) old.remove();
    }
  });

  // Insert newly visible questions in order; existing ones stay untouched
  let prev = container.querySelector('.quiz-section-sub');
  visible.forEach(q => {
    let el = document.getElementById('qblock-' + q.id);
    if (!el) {
      const tmp = document.createElement('div');
      tmp.innerHTML = renderQuestion(q).trim();
      el = tmp.firstElementChild;
      prev.after(el);
      restoreAnswer(q);
    }
    prev = el;
  });
  document.getElementById('qCounter').textContent = `${visible.length} question${visible.length !== 1 ? 's' : ''}`;
}

function getSectionQuestions(sectionNum) {
  return (currentQuizType === 'hair' ? HAIR_QUESTIONS : SKIN_QUESTIONS).filter(q => q.section === sectionNum);
}

function updateConfidence() {
  const answeredCount = getAnsweredCount(quizAnswers);
  const totalVisible = getTotalVisibleQuestions(quizAnswers, currentQuizType);
  const confPct = Math.round(Math.min(98, (answeredCount / Math.max(1, totalVisible)) * 100));
  document.getElementById('confidenceFill').style.width = confPct + '%';
  document.getElementById('confidenceVal').textContent = confPct + '%';
}

function nextSection() {
  const sections = getSections(currentQuizType);
  if (currentSection < sections.length) {
    renderSection(currentSection + 1);
    window.scrollTo(0, 0);
  } else {
    runAnalysis();
  }
}

function prevSection() {
  if (currentSection > 1) {
    renderSection(currentSection - 1);
    window.scrollTo(0, 0);
  }
}

// ==============================
// ANALYSIS & RESULTS
// ==============================
async function runAnalysis() {
  // Show loading state
  document.getElementById('quizContainer').innerHTML = `
    <div style="text-align:center;padding:80px 20px;">
      <div style="font-size:32px;margin-bottom:20px;animation:float 2s ease-in-out infinite;">◈</div>
      <div style="font-family:var(--font-display);font-size:24px;margin-bottom:12px;">Analyzing your profile…</div>
      <div style="color:var(--text-muted);font-size:14px;">Processing 50+ parameters</div>
    </div>
  `;
  document.getElementById('nextBtn').disabled = true;

  await new Promise(r => setTimeout(r, 1400)); // Simulate analysis

  currentResult = generateResults(quizAnswers, currentQuizType);

  // Save to storage
  try {
    await apiSaveQuiz(currentQuizType, quizAnswers, currentResult);
  } catch (e) {
    console.warn('Could not save quiz:', e.message);
  }

  renderResults(currentResult);
  showPage('results');
}

function renderResults(result) {
  // Header
  document.getElementById('resultsType').textContent =
    currentQuizType === 'hair' ? 'Hair Analysis Results' : 'Skin Analysis Results';
  document.getElementById('resultsMeta').textContent =
    `Analyzed ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`;

  // Score ring animation
  const scoreCircle = document.getElementById('scoreCircle');
  const circumference = 326.7;
  const offset = circumference - (result.score / 100) * circumference;
  document.getElementById('scoreNum').textContent = result.score;
  setTimeout(() => {
    scoreCircle.style.transition = 'stroke-dashoffset 1.2s ease';
    scoreCircle.style.strokeDashoffset = offset;
  }, 350);

  // Severity badge
  const sevBadge = document.getElementById('severityBadge');
  sevBadge.textContent = result.severity;
  sevBadge.className = `severity-badge ${result.severity}`;
  document.getElementById('confidenceText').textContent = `Analysis confidence: ${result.confidence}`;

  // Sub scores
  const subContainer = document.getElementById('subScores');
  subContainer.innerHTML = Object.entries(result.subScores || {}).map(([label, val]) => `
    <div class="sub-score-card">
      <div class="ssc-label">${label}</div>
      <div class="ssc-val">${Math.round(val)}</div>
      <div class="ssc-bar"><div class="ssc-fill" style="width:${val}%;background:${val >= 70 ? 'var(--green)' : val >= 45 ? 'var(--amber)' : 'var(--red)'}"></div></div>
    </div>
  `).join('');

  // Root causes
  const causesGrid = document.getElementById('rootCauses');
  if (result.rootCauses.length === 0) {
    causesGrid.innerHTML = `<div class="cause-card"><div class="cause-desc">No significant root causes detected. Your ${currentQuizType} health looks good!</div></div>`;
  } else {
    causesGrid.innerHTML = result.rootCauses.map(c => `
      <div class="cause-card">
        <div class="cause-icon">${c.icon}</div>
        <div>
          <div class="cause-title">${c.title}</div>
          <div class="cause-desc">${c.desc}</div>
          <span class="cause-severity cause-${c.severity}">${c.severity === 'high' ? 'High Impact' : c.severity === 'med' ? 'Moderate' : 'Low Impact'}</span>
        </div>
      </div>
    `).join('');
  }

  // Key Issues
  const issuesList = document.getElementById('keyIssues');
  if (result.keyIssues.length === 0) {
    issuesList.innerHTML = `<div class="issue-item"><span class="issue-dot" style="background:var(--green)"></span><span class="issue-text">No major issues detected.</span></div>`;
  } else {
    issuesList.innerHTML = result.keyIssues.map(i => `
      <div class="issue-item">
        <span class="issue-dot"></span>
        <span class="issue-text">${i}</span>
      </div>
    `).join('');
  }

  // Routine (default morning)
  showRoutine('morning', document.querySelector('.rt-tab'));

  // Products
  renderProducts(result.products);

  // Diet
  document.getElementById('dietList').innerHTML = result.diet.length > 0
    ? result.diet.map(d => `<div class="diet-item"><span class="di-icon">◉</span><span>${d}</span></div>`).join('')
    : '<div class="diet-item"><span class="di-icon">◉</span><span>Maintain a balanced, protein-rich diet with adequate micronutrients.</span></div>';

  // Precautions
  document.getElementById('precautionsList').innerHTML = result.precautions.length > 0
    ? result.precautions.map(p => `<div class="precaution-item"><span class="di-icon">◈</span><span>${p}</span></div>`).join('')
    : '<div class="precaution-item"><span class="di-icon">◈</span><span>No special precautions required at this time.</span></div>';

  // Next Steps
  document.getElementById('nextSteps').innerHTML = result.nextSteps.map(s => `
    <div class="step-item">
      <div class="step-num">${s.step}</div>
      <div class="step-text">${s.text}</div>
    </div>
  `).join('');
}

function showRoutine(tab, el) {
  routineState = tab;
  document.querySelectorAll('.rt-tab').forEach(t => t.classList.remove('active'));
  if (el) el.classList.add('active');

  const routine = currentResult?.routine?.[tab] || [];
  document.getElementById('routineContent').innerHTML = routine.length > 0
    ? routine.map((step, i) => `
      <div class="routine-step">
        <div class="rs-num">${i + 1}</div>
        <div class="rs-body">
          <div class="rs-step-title">${step.title}</div>
          <div class="rs-step-desc">${step.desc}</div>
        </div>
      </div>
    `).join('')
    : '<div class="routine-step"><div class="rs-body"><div class="rs-step-desc">No specific steps for this time slot.</div></div></div>';
}

function renderProducts(products) {
  const grid = document.getElementById('productsGrid');
  if (!products || products.length === 0) {
    grid.innerHTML = '<p style="color:var(--text-muted);font-size:14px;">No specific products needed. Continue with your current routine.</p>';
    return;
  }
  grid.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-img">${esc(p.emoji || '📦')}</div>
      <div class="product-name">${esc(p.name)}</div>
      <div class="product-category">${esc(p.category)}</div>
      <div class="product-reason">${esc(p.reason)}</div>
      <div class="product-ingredients">Key: ${esc((p.ingredients || []).slice(0,3).join(', '))}</div>
      <a class="btn-buy" href="${esc(safeUrl(p.link))}" target="_blank" rel="noopener noreferrer">Buy Now ↗</a>
    </div>
  `).join('');
}

// ==============================
// DASHBOARD
// ==============================
async function loadDashboard() {
  const user = getCurrentUser();
  if (!user) {
    document.getElementById('dashWelcome').textContent = 'Sign in to see your history';
    return;
  }
  document.getElementById('dashWelcome').textContent = `Welcome back, ${user.name.split(' ')[0]}`;

  try {
    const history = await apiGetHistory();
    renderDashboardScores(history);
    renderHistoryList(history);
    renderHistoryChart(history);
  } catch (e) {
    console.error('Dashboard load error:', e);
  }
}

function renderDashboardScores(history) {
  const hairHistory = history.filter(h => h.type === 'hair');
  const skinHistory = history.filter(h => h.type === 'skin');

  document.getElementById('totalAnalyses').textContent = history.length;

  if (hairHistory.length > 0) {
    const latest = hairHistory[0];
    const prev = hairHistory[1];
    document.getElementById('latestHairScore').textContent = latest.score;
    if (prev) {
      const diff = latest.score - prev.score;
      const trendEl = document.getElementById('hairTrend');
      trendEl.textContent = diff >= 0 ? `▲ +${diff} from last` : `▼ ${diff} from last`;
      trendEl.className = 'dsc-trend ' + (diff >= 0 ? 'trend-up' : 'trend-dn');
    }
  }

  if (skinHistory.length > 0) {
    const latest = skinHistory[0];
    const prev = skinHistory[1];
    document.getElementById('latestSkinScore').textContent = latest.score;
    if (prev) {
      const diff = latest.score - prev.score;
      const trendEl = document.getElementById('skinTrend');
      trendEl.textContent = diff >= 0 ? `▲ +${diff} from last` : `▼ ${diff} from last`;
      trendEl.className = 'dsc-trend ' + (diff >= 0 ? 'trend-up' : 'trend-dn');
    }
  }

  if (history.length > 0) {
    const latest = history[0];
    document.getElementById('lastAnalysisDate').textContent =
      new Date(latest.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }
}

function renderHistoryList(history) {
  const container = document.getElementById('historyList');
  if (history.length === 0) {
    container.innerHTML = `
      <div class="history-empty">
        <div style="font-size:32px;margin-bottom:12px;">◈</div>
        <div style="font-size:16px;font-weight:500;margin-bottom:8px;">No analyses yet</div>
        <div style="font-size:14px;color:var(--text-muted)">Take your first analysis to see your history here.</div>
      </div>`;
    return;
  }

  container.innerHTML = history.map(h => {
    const sevColor = h.severity === 'Mild' ? 'var(--green)' : h.severity === 'Moderate' ? 'var(--amber)' : 'var(--red)';
    return `
      <div class="history-item" onclick="showResultDetail('${h.id}')">
        <div class="hi-type ${h.type === 'hair' ? 'hi-type-hair' : 'hi-type-skin'}">
          ${h.type === 'hair' ? '◈' : '◇'}
        </div>
        <div class="hi-info">
          <div class="hi-title">${h.type === 'hair' ? 'Hair Analysis' : 'Skin Analysis'}</div>
          <div class="hi-date">${new Date(h.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</div>
        </div>
        <div style="text-align:right;">
          <div class="hi-score">${h.score}</div>
          <div class="hi-severity" style="background:${sevColor}20;color:${sevColor}">${h.severity}</div>
        </div>
      </div>
    `;
  }).join('');
}

function renderHistoryChart(history) {
  const canvas = document.getElementById('historyChart');
  const empty = document.getElementById('chartEmpty');

  if (history.length < 2 || typeof Chart === 'undefined') {
    canvas.style.display = 'none';
    empty.style.display = 'block';
    return;
  }

  canvas.style.display = 'block';
  empty.style.display = 'none';

  // One x-position per analysis, in chronological order
  const all = [...history].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  const labels = all.map(h => new Date(h.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }));
  const series = type => all.map(h => (h.type === type ? h.score : null));

  if (historyChart) historyChart.destroy();

  historyChart = new Chart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Hair Health', data: series('hair'), borderColor: '#8b5e3c', backgroundColor: '#8b5e3c22',
          tension: 0.35, fill: true, pointRadius: 5, spanGaps: true },
        { label: 'Skin Health', data: series('skin'), borderColor: '#3d7a4f', backgroundColor: '#3d7a4f22',
          tension: 0.35, fill: true, pointRadius: 5, spanGaps: true }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'top' } },
      scales: {
        y: { min: 0, max: 100, grid: { color: '#e8e2da' } },
        x: { grid: { display: false } }
      }
    }
  });
}

function showResultDetail(id) {
  // Show a quick result summary modal
  apiGetHistory().then(history => {
    const record = history.find(h => h.id === id);
    if (!record) return;

    const sevColor = record.severity === 'Mild' ? 'var(--green)' : record.severity === 'Moderate' ? 'var(--amber)' : 'var(--red)';
    const content = document.getElementById('resultDetailContent');
    content.innerHTML = `
      <div style="margin-bottom:20px;">
        <div style="font-size:12px;color:var(--accent);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:8px;">
          ${record.type === 'hair' ? 'Hair' : 'Skin'} Analysis
        </div>
        <div style="font-family:var(--font-display);font-size:26px;margin-bottom:4px;">
          ${new Date(record.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
      </div>
      <div style="display:flex;gap:16px;margin-bottom:24px;flex-wrap:wrap;">
        <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:14px 20px;text-align:center;min-width:100px;">
          <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">Score</div>
          <div style="font-family:var(--font-display);font-size:32px;color:var(--accent)">${record.score}</div>
        </div>
        <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:14px 20px;text-align:center;">
          <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">Severity</div>
          <div style="font-size:16px;font-weight:500;color:${sevColor}">${record.severity}</div>
        </div>
        <div style="background:var(--bg);border:1px solid var(--border);border-radius:10px;padding:14px 20px;text-align:center;">
          <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">Confidence</div>
          <div style="font-size:16px;font-weight:500">${record.result?.confidence || '--'}</div>
        </div>
      </div>
      <div style="margin-bottom:16px;">
        <div style="font-size:13px;font-weight:500;margin-bottom:10px;">Root Causes</div>
        ${(record.result?.rootCauses || []).map(c => `
          <div style="padding:10px 14px;background:var(--bg);border:1px solid var(--border);border-radius:8px;margin-bottom:8px;font-size:13px;">
            <strong>${c.title}</strong>
          </div>
        `).join('') || '<div style="color:var(--text-muted);font-size:13px;">None detected</div>'}
      </div>
      <button class="btn-primary" onclick="reloadResult('${id}')">View Full Report →</button>
    `;
    showModal('resultDetailModal');
  });
}

function reloadResult(id) {
  apiGetHistory().then(history => {
    const record = history.find(h => h.id === id);
    if (!record) return;
    currentQuizType = record.type;
    quizAnswers = record.answers;
    currentResult = record.result;
    closeModal('resultDetailModal');
    renderResults(currentResult);
    showPage('results');
  });
}

// ==============================
// ADMIN PANEL
// ==============================
async function loadAdmin() {
  const user = getCurrentUser();
  if (!user || !user.isAdmin) {
    showToast('Admin access required', 'error');
    showPage('home');
    return;
  }

  try {
    const stats = await apiGetAdminStats();
    document.getElementById('adminUsers').textContent = stats.users || 0;
    document.getElementById('adminAnalyses').textContent = stats.total || 0;
    document.getElementById('adminHair').textContent = stats.hair || 0;
    document.getElementById('adminSkin').textContent = stats.skin || 0;

    // Common issues chart
    const issues = stats.issues || {};
    const sorted = Object.entries(issues)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
    const maxVal = sorted[0]?.[1] || 1;

    document.getElementById('commonIssues').innerHTML = sorted.length > 0
      ? sorted.map(([label, count]) => `
          <div class="ic-row">
            <div class="ic-label">${esc(label)}</div>
            <div class="ic-bar-wrap">
              <div class="ic-bar-fill" style="width:${(count/maxVal)*100}%"></div>
            </div>
            <div class="ic-count">${count}</div>
          </div>
        `).join('')
      : '<div style="color:var(--text-muted);font-size:14px;">No data yet</div>';

    // Users table
    const users = await apiGetAdminUsers();
    document.getElementById('adminUserList').innerHTML = users.length > 0 ? `
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Joined</th>
          </tr>
        </thead>
        <tbody>
          ${users.slice(0, 20).map(u => `
            <tr>
              <td>${esc(u.name)}</td>
              <td style="color:var(--text-muted)">${esc(u.email)}</td>
              <td style="color:var(--text-muted)">${u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-IN') : '--'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    ` : '<div style="padding:20px;color:var(--text-muted);font-size:14px;">No users registered yet</div>';

    // Products grid
    const allProducts = [...new Map([...PRODUCTS_DB.hair, ...PRODUCTS_DB.skin].map(p => [p.name, p])).values()];
    document.getElementById('adminProducts').innerHTML = allProducts.map(p => `
      <div class="product-card">
        <div class="product-img">${p.emoji || '📦'}</div>
        <div class="product-name">${esc(p.name)}</div>
        <div class="product-category">${esc(p.category)}</div>
        <div class="product-reason" style="font-size:12px">${esc((p.tags || []).join(', '))}</div>
      </div>
    `).join('');

  } catch (e) {
    console.error('Admin load error:', e);
  }
}

async function adminAddProduct() {
  const product = {
    name: document.getElementById('prodName').value.trim(),
    category: document.getElementById('prodCategory').value,
    type: document.getElementById('prodType').value,
    reason: document.getElementById('prodReason').value.trim(),
    ingredients: document.getElementById('prodIngredients').value.split(',').map(s => s.trim()).filter(Boolean),
    link: document.getElementById('prodLink').value.trim(),
    image: document.getElementById('prodImage').value.trim(),
    tags: document.getElementById('prodTags').value.split(',').map(s => s.trim()).filter(Boolean)
  };

  if (!product.name || !product.reason || !product.link) {
    showToast('Name, reason and buy link are required', 'error');
    return;
  }

  try {
    await apiAddProduct(product);
    closeModal('addProductModal');
    showToast('Product added successfully!', 'success');
    loadAdmin();
  } catch (e) {
    showToast('Failed to add product: ' + e.message, 'error');
  }
}

// ==============================
// TOAST NOTIFICATION
// ==============================
function showToast(msg, type = '') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ==============================
// MODAL CLOSE ON BACKDROP
// ==============================
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});

// ==============================
// KEYBOARD SHORTCUTS
// ==============================
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
  }
});

// ==============================
// INIT
// ==============================
document.addEventListener('DOMContentLoaded', () => {
  updateAuthUI();
  // Load custom products from localStorage
  const customProducts = JSON.parse(localStorage.getItem('tc_custom_products') || '[]');
  customProducts.forEach(addProductToDb);
});
