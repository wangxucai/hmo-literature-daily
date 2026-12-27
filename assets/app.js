const reportEl = document.getElementById('report');
const dateChipsEl = document.getElementById('dateChips');
const statsEl = document.getElementById('stats');
const shareBtn = document.getElementById('shareBtn');
let reports = [];
let currentDate = null;

function renderStats(stats) {
  const s = stats || {};
  const items = [
    ['新增文献', s.new_count ?? '—'],
    ['开放获取', s.oa_count ?? '—'],
    ['已下载 PDF', s.pdf_downloaded ?? '—'],
    ['覆盖期刊', s.journal_count ?? '—'],
  ];
  statsEl.innerHTML = items.map(([label, value]) => (
    `<div class="stat-card"><div class="stat-value">${value}</div><div class="stat-label">${label}</div></div>`
  )).join('');
}

function renderChips() {
  dateChipsEl.innerHTML = reports.map((r, index) => {
    const active = r.date === currentDate ? ' active' : '';
    const newest = index === 0 ? '<span class="new-badge">最新</span>' : '';
    return `<button type="button" class="chip${active}" data-date="${r.date}">${r.date}${newest}</button>`;
  }).join('');
}

async function loadReport(date) {
  currentDate = date;
  renderChips();
  reportEl.innerHTML = '<p class="loading">正在加载日报…</p>';
  try {
    const res = await fetch(`data/${date}.json`, {cache: 'no-store'});
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    reportEl.innerHTML = data.html;
    renderStats(data.stats);
    document.title = `${date} · HMO · Neu5Ac · 牛乳铁蛋白 文献日报`;
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.set('date', date);
      history.replaceState(null, '', url);
    }
  } catch (error) {
    reportEl.innerHTML = `<p class="loading">日报加载失败：${String(error)}</p>`;
  }
}

async function init() {
  try {
    const res = await fetch('data/reports.json', {cache: 'no-store'});
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    reports = await res.json();
  } catch (error) {
    reportEl.innerHTML = `<p class="loading">没有找到日报数据：${String(error)}</p>`;
    return;
  }
  if (!reports.length) {
    reportEl.innerHTML = '<p class="loading">暂无日报。</p>';
    return;
  }
  const wanted = new URLSearchParams(location.search).get('date');
  const initial = reports.find((r) => r.date === wanted) || reports[0];
  renderChips();
  await loadReport(initial.date);
}

dateChipsEl.addEventListener('click', (event) => {
  const button = event.target.closest('[data-date]');
  if (button) loadReport(button.dataset.date);
});

shareBtn.addEventListener('click', async () => {
  if (!currentDate) return;
  const url = `${location.origin}${location.pathname}?date=${encodeURIComponent(currentDate)}`;
  try {
    await navigator.clipboard.writeText(url);
    shareBtn.textContent = '已复制';
    setTimeout(() => { shareBtn.textContent = '复制链接'; }, 1800);
  } catch (error) {
    window.prompt('复制本期链接：', url);
  }
});

document.addEventListener('DOMContentLoaded', init);
