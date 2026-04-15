const scenarios = {
  tournament: {
    scoringFloor: '72.8',
    scoringFloorNote: 'When driver stays in play and approach starts favor center-green, the card stabilizes quickly.',
    trendValue: '+1.4 better',
    trendNote: 'Strokes gained approach has improved across the last three rounds.',
    topLeak: 'Short-right 7-iron miss',
    topLeakNote: 'This miss pattern creates awkward bunker and pitch recoveries from 145–165.',
    bestWeapon: 'Driver carry window',
    bestWeaponNote: 'Launch and face stability are creating the easiest birdie looks of the bag.',
    weatherValue: '62°F · 9 mph NW · firm air',
    weatherNote: 'Ball flight should hold line; only the exposed par-3s need extra start-line discipline.',
    courseFitValue: 'Favorable',
    courseFitNote: 'Tree-lined but generous if you commit to your stock cut and avoid forcing draw windows.',
    teeBiasValue: 'Favor left-center',
    teeBiasNote: 'Misses can release from left rough; right side brings blocked angles and one penalty zone into play.',
    commitmentsValue: '3 commitments locked',
    commitmentsNote: 'Take 3-wood on 4, center-green on every front-nine par-3, and no hero shots from wet rough.',
    fitSummary: 'The routing rewards disciplined tee lines more than raw aggression. Play for angle, not maximum distance.',
    fitBars: [
      { label: 'Driver fit', value: 86 },
      { label: 'Mid-iron control', value: 74 },
      { label: 'Scrambling demand', value: 62 },
      { label: 'Wind exposure', value: 41 }
    ],
    sessionTotal: '72 min',
    priorities: [
      { title: 'Neutralize short-right iron start line', detail: 'Bias setup 1 yard left and keep chest speed through impact.' },
      { title: 'Preserve driver advantage', detail: 'Rehearse only stock cut windows you will actually use tomorrow.' },
      { title: 'Keep front-nine speed tidy', detail: 'Lag putt pace has to eliminate three-putt stress.' }
    ],
    drills: [
      { title: '7-Iron Gate Ladder', desc: 'Hit 12 balls through a start-line gate while finishing chest-high. Track centered contact and carry variance.', time: '26 min' },
      { title: 'Tournament Tee Ball Matrix', desc: 'Alternate driver and 3-wood to three imagined landing windows. Only count balls that finish on the intended side of center.', time: '24 min' },
      { title: 'Long-Putt Pace Run', desc: 'Three stations from 28, 36, and 44 feet. The ball must finish inside a 3-foot capture ring.', time: '22 min' }
    ],
    timeline: [
      { tag: 'Round', title: 'Club Championship Qualifier · 74 (+2)', text: '14 greens, 31 putts, and only one bogey from inside 160. Lost shots on two short-right iron misses.', badge: '74' },
      { tag: 'Practice', title: 'Wedge combine · 48 min', text: 'Distance control tightened from 70–95 yards. Carry buckets were more consistent after slowing transition.', badge: 'W' },
      { tag: 'Round', title: 'North Ridge · 77 (+5)', text: 'Wind exposed face control with the 7-iron. Driver remained a net positive all day.', badge: '77' },
      { tag: 'Practice', title: 'Putting block · 35 min', text: 'Improved make rate from 6–8 feet and better lag pace on downhill sliders.', badge: 'P' }
    ],
    dispersionCaption: 'Most approach misses are landing short-right of the target window, suggesting face slightly open with speed leakage.',
    target: { x: 250, y: 92 },
    shots: [
      { x: 256, y: 102, r: 7 },
      { x: 280, y: 124, r: 7 },
      { x: 288, y: 146, r: 8 },
      { x: 266, y: 134, r: 6 },
      { x: 300, y: 162, r: 8 },
      { x: 236, y: 110, r: 6 },
      { x: 272, y: 152, r: 7 },
      { x: 312, y: 178, r: 8 }
    ]
  },
  wind: {
    scoringFloor: '74.3',
    scoringFloorNote: 'The number is still playable if ball flight windows stay low and you resist chasing tucked flags.',
    trendValue: 'Stable',
    trendNote: 'Driving remains reliable, but crosswind approaches increase bogey volatility.',
    topLeak: 'High-spin pull into gust',
    topLeakNote: 'Misses left are getting exaggerated by the wind and leaving delicate recoveries from rough.',
    bestWeapon: 'Flighted hybrid',
    bestWeaponNote: 'The low-launch hybrid window is the cleanest answer to exposed tee shots and long approaches.',
    weatherValue: '57°F · 18 mph WSW · gusts to 28',
    weatherNote: 'Everything on the ridge holes plays at least one club longer into the wind and one curve category bigger downwind.',
    courseFitValue: 'Manageable',
    courseFitNote: 'Still playable, but it rewards trajectory control over raw carry. Distance alone is not the edge.',
    teeBiasValue: 'Take the wide side',
    teeBiasNote: 'Use the breeze and choose the side with the cleanest next shot, even if it means less distance.',
    commitmentsValue: '4 commitments locked',
    commitmentsNote: 'Flight wedges down, take hybrid on 6 and 13, no attacking back-right pins, and always rehearse a low finish.',
    fitSummary: 'This becomes a patience test. Your edge shifts from aggression to trajectory management and disciplined misses.',
    fitBars: [
      { label: 'Driver fit', value: 71 },
      { label: 'Mid-iron control', value: 63 },
      { label: 'Scrambling demand', value: 78 },
      { label: 'Wind exposure', value: 92 }
    ],
    sessionTotal: '68 min',
    priorities: [
      { title: 'Own a lower apex window', detail: 'Keep the ball under the gusts with a shorter finish and quieter face closure.' },
      { title: 'Protect left miss', detail: 'Choose targets that let the breeze hold the ball instead of overturning it.' },
      { title: 'Train up-and-down resilience', detail: 'Expect fewer perfect looks and rehearse recovery decisions accordingly.' }
    ],
    drills: [
      { title: 'Knockdown Corridor', desc: 'Three ball sets with 8-iron, 6-iron, and hybrid. Goal is flat trajectory that lands inside a narrow distance band.', time: '24 min' },
      { title: 'Crosswind Tee Simulation', desc: 'Pick a start line and shape only one stock shot. Track whether your miss finishes on the safe side.', time: '20 min' },
      { title: 'Rough-to-Tight Scramble Circuit', desc: 'Alternate bunker, collar, and first-cut lies to a 6-foot circle with one-club landing spots.', time: '24 min' }
    ],
    timeline: [
      { tag: 'Round', title: 'Harbor Dunes · 76 (+4)', text: 'Kept doubles off the card, but left-miss irons stalled momentum on the back nine.', badge: '76' },
      { tag: 'Practice', title: 'Trajectory session · 42 min', text: 'Best progress came with 80 percent speed and a held-off finish.', badge: 'T' },
      { tag: 'Round', title: 'Match prep · 75 (+3)', text: 'Hybrid was the hero on exposed holes. One poor wedge flight cost a birdie look.', badge: '75' },
      { tag: 'Practice', title: 'Short-game ladder · 30 min', text: 'Improved contact from damp rough and tighter rollout prediction.', badge: 'S' }
    ],
    dispersionCaption: 'In the wind scenario, the cluster stretches left-to-right with a slight left bias, which points to unstable face control under gust pressure.',
    target: { x: 250, y: 95 },
    shots: [
      { x: 220, y: 128, r: 7 },
      { x: 238, y: 142, r: 7 },
      { x: 265, y: 138, r: 6 },
      { x: 292, y: 130, r: 8 },
      { x: 308, y: 152, r: 7 },
      { x: 198, y: 150, r: 8 },
      { x: 274, y: 166, r: 6 },
      { x: 232, y: 176, r: 7 }
    ]
  },
  recovery: {
    scoringFloor: '75.1',
    scoringFloorNote: 'The goal this week is controlled reps and predictable decisions, not chasing peak output.',
    trendValue: 'Rebuilding',
    trendNote: 'Swing speed is down slightly, but contact quality is coming back with cleaner sequencing.',
    topLeak: 'Low-face wedge contact',
    topLeakNote: 'Distance loss and excess spin from low-face strikes are turning simple wedge chances into stress pars.',
    bestWeapon: 'Inside-10-foot putting',
    bestWeaponNote: 'Putter remains your cleanest way to save strokes while full swing settles back in.',
    weatherValue: '66°F · 6 mph SSE · soft turf',
    weatherNote: 'Soft conditions reduce rollout, so trust carry numbers and let the course play longer.',
    courseFitValue: 'Neutral-positive',
    courseFitNote: 'You can still score if you keep the ball in front and lean on wedge and putting discipline.',
    teeBiasValue: 'Center-first',
    teeBiasNote: 'No need to manufacture speed. Favor fairway and clear angles over squeezing extra yards.',
    commitmentsValue: '3 commitments locked',
    commitmentsNote: 'Swing at 90 percent, commit to stock wedge yardages, and treat every 8-footer as a scoring rep.',
    fitSummary: 'Recovery week favors a lower-intensity blueprint. Score through discipline, not force.',
    fitBars: [
      { label: 'Driver fit', value: 68 },
      { label: 'Mid-iron control', value: 70 },
      { label: 'Scrambling demand', value: 58 },
      { label: 'Wind exposure', value: 36 }
    ],
    sessionTotal: '60 min',
    priorities: [
      { title: 'Restore centered wedge strike', detail: 'Own crisp contact first, then add precision to the carry windows.' },
      { title: 'Protect energy budget', detail: 'Use fewer max-effort swings and more deliberate rehearsal between reps.' },
      { title: 'Keep scoring sharp with the putter', detail: 'Lean on your strongest current skill while the rest of the bag catches up.' }
    ],
    drills: [
      { title: 'Wedge Strike Grid', desc: 'Spray a face marker and hit three-ball sets at 60, 75, and 90 yards until contact lives in the middle grooves.', time: '22 min' },
      { title: 'Tempo Fairway Set', desc: 'Ten tee balls at 90 percent speed with a pause rehearsal before each swing. Count only centered strikes.', time: '18 min' },
      { title: '8-Foot Conversion Ring', desc: 'Build pressure with three consecutive makes from four spots before rotating stations.', time: '20 min' }
    ],
    timeline: [
      { tag: 'Round', title: 'Valley Club · 78 (+6)', text: 'Score inflated by poor wedge proximity, but putting saved multiple momentum holes.', badge: '78' },
      { tag: 'Practice', title: 'Recovery range block · 40 min', text: 'Best session of the week for rhythm and centered contact with wedges.', badge: 'R' },
      { tag: 'Round', title: 'Evening nine · 37 (+1)', text: 'Conservative tee choices produced a stress-free card and cleaner approach angles.', badge: '37' },
      { tag: 'Practice', title: 'Putting pressure set · 28 min', text: 'Closed the session with nine straight makes from inside 8 feet.', badge: 'P' }
    ],
    dispersionCaption: 'Recovery mode shows a tighter overall pattern, but short misses still dominate, pointing to strike quality rather than face direction as the main issue.',
    target: { x: 250, y: 92 },
    shots: [
      { x: 244, y: 118, r: 6 },
      { x: 258, y: 128, r: 7 },
      { x: 234, y: 138, r: 6 },
      { x: 268, y: 142, r: 6 },
      { x: 250, y: 154, r: 7 },
      { x: 224, y: 148, r: 7 },
      { x: 278, y: 150, r: 6 },
      { x: 244, y: 168, r: 7 }
    ]
  }
};

const ids = [
  'scoringFloor', 'scoringFloorNote', 'trendValue', 'trendNote', 'topLeak', 'topLeakNote', 'bestWeapon', 'bestWeaponNote',
  'weatherValue', 'weatherNote', 'courseFitValue', 'courseFitNote', 'teeBiasValue', 'teeBiasNote', 'commitmentsValue', 'commitmentsNote',
  'fitSummary', 'sessionTotal', 'dispersionCaption'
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
  fitBarsEl.innerHTML = items.map((item) => `
    <div class="fit-bar">
      <div class="fit-bar-top">
        <strong>${item.label}</strong>
        <span>${item.value}/100</span>
      </div>
      <div class="fit-track" aria-hidden="true">
        <div class="fit-fill" style="width: ${item.value}%"></div>
      </div>
    </div>
  `).join('');
}

function renderDrills(drills) {
  drillsListEl.innerHTML = drills.map((drill, index) => `
    <article class="drill-card">
      <div class="drill-index">${index + 1}</div>
      <div class="drill-meta">
        <strong>${drill.title}</strong>
        <p>${drill.desc}</p>
      </div>
      <div class="drill-time">${drill.time}</div>
    </article>
  `).join('');
}

function renderPriorities(items) {
  priorityListEl.innerHTML = items.map((item) => `
    <li>
      <strong>${item.title}</strong>
      <span>${item.detail}</span>
    </li>
  `).join('');
}

function renderTimeline(items) {
  timelineListEl.innerHTML = items.map((item) => `
    <article class="timeline-item">
      <div class="timeline-badge">${item.badge}</div>
      <div class="timeline-copy">
        <span>${item.tag}</span>
        <strong>${item.title}</strong>
        <p>${item.text}</p>
      </div>
    </article>
  `).join('');
}

function renderDispersion(data) {
  const { target, shots } = data;
  const rings = [34, 64, 96];
  const svg = [];

  svg.push('<defs><linearGradient id="fairwayGlow" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#123447" /><stop offset="100%" stop-color="#0a1a28" /></linearGradient></defs>');
  svg.push('<rect x="0" y="0" width="500" height="320" rx="24" fill="url(#fairwayGlow)" />');
  svg.push('<rect x="85" y="42" width="330" height="230" rx="120" fill="rgba(141,240,203,0.08)" stroke="rgba(141,240,203,0.14)" />');
  svg.push('<line x1="250" y1="30" x2="250" y2="285" stroke="rgba(255,255,255,0.08)" stroke-dasharray="6 8" />');
  svg.push('<line x1="100" y1="92" x2="400" y2="92" stroke="rgba(255,255,255,0.08)" stroke-dasharray="6 8" />');

  rings.forEach((ring) => {
    svg.push(`<circle cx="${target.x}" cy="${target.y}" r="${ring}" fill="none" stroke="rgba(244,207,136,0.14)" stroke-dasharray="5 8" />`);
  });

  svg.push(`<circle cx="${target.x}" cy="${target.y}" r="9" fill="#f4cf88" stroke="rgba(255,255,255,0.7)" stroke-width="2" />`);
  svg.push(`<text x="${target.x + 16}" y="${target.y - 12}" fill="#f4cf88" font-size="12" font-family="system-ui">Target</text>`);

  shots.forEach((shot, index) => {
    const opacity = 0.38 + (index * 0.06);
    svg.push(`<circle cx="${shot.x}" cy="${shot.y}" r="${shot.r + 7}" fill="rgba(255,145,120,0.08)" />`);
    svg.push(`<circle cx="${shot.x}" cy="${shot.y}" r="${shot.r}" fill="rgba(255,145,120,${opacity.toFixed(2)})" stroke="rgba(255,255,255,0.18)" stroke-width="1" />`);
  });

  svg.push('<text x="20" y="26" fill="#9bb1c3" font-size="12" font-family="system-ui">Long</text>');
  svg.push('<text x="20" y="304" fill="#9bb1c3" font-size="12" font-family="system-ui">Short</text>');
  svg.push('<text x="452" y="170" fill="#9bb1c3" font-size="12" font-family="system-ui">Right</text>');
  svg.push('<text x="20" y="170" fill="#9bb1c3" font-size="12" font-family="system-ui">Left</text>');

  dispersionChart.innerHTML = svg.join('');
}

function renderScenario(name) {
  const data = scenarios[name];
  updateTextBlocks(data);
  renderFitBars(data.fitBars);
  renderDrills(data.drills);
  renderPriorities(data.priorities);
  renderTimeline(data.timeline);
  renderDispersion(data);

  tabs.forEach((tab) => {
    const active = tab.dataset.scenario === name;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-pressed', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
}

function moveScenarioFocus(currentTab, direction) {
  const currentIndex = tabs.indexOf(currentTab);
  const nextIndex = (currentIndex + direction + tabs.length) % tabs.length;
  tabs[nextIndex].focus();
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => renderScenario(tab.dataset.scenario));
  tab.addEventListener('keydown', (event) => {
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
