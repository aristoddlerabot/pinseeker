const ids = [
  'scoringFloor', 'scoringFloorNote', 'trendValue', 'trendNote', 'topLeak', 'topLeakNote', 'bestWeapon', 'bestWeaponNote',
  'weatherValue', 'weatherNote', 'courseFitValue', 'courseFitNote', 'teeBiasValue', 'teeBiasNote', 'commitmentsValue', 'commitmentsNote',
  'fitSummary', 'sessionTotal', 'dispersionCaption', 'heroTarget', 'heroTargetNote'
];

const fitBarsEl = document.getElementById('fitBars');
const drillsListEl = document.getElementById('drillsList');
const priorityListEl = document.getElementById('priorityList');
const timelineListEl = document.getElementById('timelineList');
const dispersionChart = document.getElementById('dispersionChart');
const tabs = [...document.querySelectorAll('.scenario-tab')];

function updateTextBlocks(data) {
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el && data[id] !== undefined) {
      el.textContent = data[id];
    }
  });
}

function renderFitBars(items) {
  fitBarsEl.innerHTML = '';
  items.forEach((item) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'fit-bar';

    const top = document.createElement('div');
    top.className = 'fit-bar-top';

    const label = document.createElement('strong');
    label.textContent = item.label;

    const valueSpan = document.createElement('span');
    valueSpan.textContent = item.value + '/100';

    top.appendChild(label);
    top.appendChild(valueSpan);

    const track = document.createElement('div');
    track.className = 'fit-track';
    track.setAttribute('aria-hidden', 'true');

    const fill = document.createElement('div');
    fill.className = 'fit-fill';
    fill.style.width = item.value + '%';

    track.appendChild(fill);
    wrapper.appendChild(top);
    wrapper.appendChild(track);
    fitBarsEl.appendChild(wrapper);
  });
}

function renderDrills(drills) {
  drillsListEl.innerHTML = '';
  drills.forEach((drill, index) => {
    const article = document.createElement('article');
    article.className = 'drill-card';

    const indexDiv = document.createElement('div');
    indexDiv.className = 'drill-index';
    indexDiv.textContent = index + 1;

    const meta = document.createElement('div');
    meta.className = 'drill-meta';

    const title = document.createElement('strong');
    title.textContent = drill.title;

    const desc = document.createElement('p');
    desc.textContent = drill.desc;

    meta.appendChild(title);
    meta.appendChild(desc);

    const time = document.createElement('div');
    time.className = 'drill-time';
    time.textContent = drill.time;

    article.appendChild(indexDiv);
    article.appendChild(meta);
    article.appendChild(time);
    drillsListEl.appendChild(article);
  });
}

function renderPriorities(items) {
  priorityListEl.innerHTML = '';
  items.forEach((item) => {
    const li = document.createElement('li');

    const title = document.createElement('strong');
    title.textContent = item.title;

    const detail = document.createElement('span');
    detail.textContent = item.detail;

    li.appendChild(title);
    li.appendChild(detail);
    priorityListEl.appendChild(li);
  });
}

function renderTimeline(items) {
  timelineListEl.innerHTML = '';
  items.forEach((item) => {
    const article = document.createElement('article');
    article.className = 'timeline-item';

    const badge = document.createElement('div');
    badge.className = 'timeline-badge';
    badge.textContent = item.badge;

    const copy = document.createElement('div');
    copy.className = 'timeline-copy';

    const tag = document.createElement('span');
    tag.textContent = item.tag;

    const title = document.createElement('strong');
    title.textContent = item.title;

    const text = document.createElement('p');
    text.textContent = item.text;

    copy.appendChild(tag);
    copy.appendChild(title);
    copy.appendChild(text);

    article.appendChild(badge);
    article.appendChild(copy);
    timelineListEl.appendChild(article);
  });
}

function renderDispersion(data) {
  var target = data.target;
  var shots = data.shots;
  var rings = [34, 64, 96];
  var svg = [];

  // Validate target coordinates
  if (!Number.isFinite(target.x) || !Number.isFinite(target.y)) {
    console.warn('Invalid dispersion target coordinates');
    return;
  }

  svg.push('<defs>');
  svg.push('  <linearGradient id="fairwayGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#123447" /><stop offset="100%" stop-color="#0a1a28" /></linearGradient>');
  svg.push('  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" result="blur" /><feComposite in="SourceGraphic" in2="blur" operator="over" /></filter>');
  svg.push('  <filter id="shotGlow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2" result="blur" /><feComposite in="SourceGraphic" in2="blur" operator="over" /></filter>');
  svg.push('</defs>');

  svg.push('<rect x="0" y="0" width="500" height="320" rx="24" fill="url(#fairwayGlow)" />');
  svg.push('<rect x="85" y="42" width="330" height="230" rx="120" fill="rgba(141,240,203,0.06)" stroke="rgba(141,240,203,0.18)" stroke-width="1.5" />');
  svg.push('<line x1="250" y1="30" x2="250" y2="285" stroke="rgba(255,255,255,0.08)" stroke-dasharray="6 8" />');
  svg.push('<line x1="100" y1="92" x2="400" y2="92" stroke="rgba(255,255,255,0.08)" stroke-dasharray="6 8" />');

  rings.forEach(function (ring) {
    svg.push('<circle cx="' + target.x + '" cy="' + target.y + '" r="' + ring + '" fill="none" stroke="rgba(244,207,136,0.18)" stroke-dasharray="4 6" />');
  });

  // Center target dot
  svg.push('<circle cx="' + target.x + '" cy="' + target.y + '" r="8" fill="#f4cf88" filter="url(#glow)" stroke="rgba(255,255,255,0.9)" stroke-width="2" />');
  svg.push('<text x="' + (target.x + 18) + '" y="' + (target.y - 12) + '" fill="#f4cf88" font-size="12" font-weight="600" font-family="system-ui">Target</text>');

  // Shots
  shots.forEach(function (shot, index) {
    if (!Number.isFinite(shot.x) || !Number.isFinite(shot.y) || !Number.isFinite(shot.r)) {
      return;
    }
    var opacity = 0.45 + (index * 0.04);
    // Outer halo
    svg.push('<circle cx="' + shot.x + '" cy="' + shot.y + '" r="' + (shot.r + 6) + '" fill="rgba(255,145,120,0.12)" />');
    // Inner dot
    svg.push('<circle cx="' + shot.x + '" cy="' + shot.y + '" r="' + shot.r + '" fill="rgba(255,145,120,' + opacity.toFixed(2) + ')" filter="url(#shotGlow)" stroke="rgba(255,255,255,0.3)" stroke-width="1.5" />');
  });

  svg.push('<text x="24" y="28" fill="#9bb1c3" font-size="12" font-weight="500" font-family="system-ui">Long</text>');
  svg.push('<text x="24" y="304" fill="#9bb1c3" font-size="12" font-weight="500" font-family="system-ui">Short</text>');
  svg.push('<text x="448" y="170" fill="#9bb1c3" font-size="12" font-weight="500" font-family="system-ui">Right</text>');
  svg.push('<text x="24" y="170" fill="#9bb1c3" font-size="12" font-weight="500" font-family="system-ui">Left</text>');

  dispersionChart.innerHTML = svg.join('');
}

function renderScenario(name) {
  var data = scenarios[name];
  if (!data) { console.warn('Unknown scenario:', name); return; }

  updateTextBlocks(data);
  renderFitBars(data.fitBars);
  renderDrills(data.drills);
  renderPriorities(data.priorities);
  renderTimeline(data.timeline);
  renderDispersion(data);

  var heroTarget = document.getElementById('heroTarget');
  var heroTargetNote = document.getElementById('heroTargetNote');
  if (heroTarget) heroTarget.textContent = data.heroTarget;
  if (heroTargetNote) heroTargetNote.textContent = data.heroTargetNote;

  tabs.forEach(function (tab) {
    var active = tab.dataset.scenario === name;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });

  var panel = document.getElementById('scenario-panel');
  if (panel) panel.setAttribute('aria-labelledby', 'tab-' + name);
}

function moveScenarioFocus(currentTab, direction) {
  var currentIndex = tabs.indexOf(currentTab);
  var nextIndex = (currentIndex + direction + tabs.length) % tabs.length;
  tabs[nextIndex].focus();
}

tabs.forEach(function (tab) {
  tab.addEventListener('click', function () { renderScenario(tab.dataset.scenario); });
  tab.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      moveScenarioFocus(tab, 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      moveScenarioFocus(tab, -1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      tabs[0].focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      tabs[tabs.length - 1].focus();
    } else if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      renderScenario(tab.dataset.scenario);
    }
  });
});

renderScenario('tournament');
