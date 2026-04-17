const scenarios = {
  tournament: {
    heroTarget: 'Break 74 with 100% scrambling > 10yds',
    heroTargetNote: 'Best path: preserve SG: Off-the-Tee advantage, neutralize open face-to-path on mid-irons, and commit to conservative start lines on front-nine approaches.',
    scoringFloor: '72.8',
    scoringFloorNote: 'When driver stays in play and approach start lines favor center-green, SG: Total climbs rapidly.',
    trendValue: '+1.4 SG',
    trendNote: 'SG: Approach has trended positive across the last three rounds.',
    topLeak: 'Spin loft issues on mid-irons',
    topLeakNote: 'Face slightly open to path creates excessive spin loft, bleeding distance and leaking short-right from 145–165.',
    bestWeapon: 'SG: Off-the-Tee',
    bestWeaponNote: 'Optimal dynamic loft and path/face control are maximizing driver carry and fairway proximity.',
    weatherValue: '62°F · 9 mph NW · firm air',
    weatherNote: 'Flight will hold its line; exposed par-3s require strict start-line commitments.',
    courseFitValue: 'Favorable',
    courseFitNote: 'Tree-lined but generous if you commit to your stock cut and avoid forcing draw windows.',
    teeBiasValue: 'Favor left-center',
    teeBiasNote: 'Misses can release from left rough; right side brings blocked angles and one penalty zone into play.',
    commitmentsValue: '3 commitments locked',
    commitmentsNote: 'Take 3-wood on 4, center-green on every front-nine par-3, and no hero shots from wet rough.',
    fitSummary: 'The routing rewards disciplined tee lines more than raw aggression. Play for angle, not maximum distance.',
    fitBars: [
      { label: 'SG: OTT Demand', value: 86 },
      { label: 'SG: APP Control', value: 74 },
      { label: 'Scrambling Demand', value: 62 },
      { label: 'Wind Exposure', value: 41 }
    ],
    sessionTotal: '72 min',
    priorities: [
      { title: 'Neutralize open face-to-path on mid-irons', detail: 'Bias setup 1 yard left and keep chest speed through impact.' },
      { title: 'Preserve SG: OTT advantage', detail: 'Rehearse only stock cut windows you will actually use tomorrow.' },
      { title: 'Keep front-nine speed tidy', detail: 'Lag putt pace has to eliminate three-putt stress.' }
    ],
    drills: [
      { title: 'Start-Line Gate Ladder', desc: 'Hit 12 balls through a start-line gate while finishing chest-high. Track centered contact and carry variance.', time: '26 min' },
      { title: 'Tournament Tee Ball Matrix', desc: 'Alternate driver and 3-wood to three imagined landing windows. Only count balls that finish on the intended side of center.', time: '24 min' },
      { title: 'Long-Putt Pace Run', desc: 'Three stations from 28, 36, and 44 feet. The ball must finish inside a 3-foot capture ring.', time: '22 min' }
    ],
    timeline: [
      { tag: 'Round', title: 'Club Championship Qualifier · 74 (+2)', text: '14 GIR, 31 putts, and only one bogey from inside 160. Lost shots on two short-right iron misses.', badge: '74' },
      { tag: 'Practice', title: 'Wedge combine · 48 min', text: 'Distance control tightened from 70–95 yards. Carry buckets were more consistent after slowing transition.', badge: 'W' },
      { tag: 'Round', title: 'North Ridge · 77 (+5)', text: 'Wind exposed face control with the 7-iron. Driver remained a net positive all day.', badge: '77' },
      { tag: 'Practice', title: 'Putting block · 35 min', text: 'Improved make rate from 6–8 feet and better lag pace on downhill sliders.', badge: 'P' }
    ],
    dispersionCaption: 'Most approach misses are landing short-right of the target window, suggesting an open face angle relative to path with speed leakage.',
    target: { x: 250, y: 92 },
    shots: [
      { x: 256, y: 102, r: 7 },
      { x: 280, y: 124, r: 7 },
      { x: 288, y: 146, r: 8 },
      { x: 266, y: 134, r: 6 },
      { x: 300, y: 162, r: 8 },
      { x: 236, y: 110, r: 6 },
      { x: 272, y: 152, r: 7 },
      { x: 312, y: 178, r: 8 },
      { x: 280, y: 110, r: 6 },
      { x: 295, y: 140, r: 7 },
      { x: 270, y: 125, r: 8 },
      { x: 305, y: 155, r: 7 }
    ]
  },
  wind: {
    heroTarget: 'Keep doubles off the card in 18+ mph',
    heroTargetNote: 'Best path: own a low-apex window, protect left miss with wind-held targets, and rely on scrambling resilience.',
    scoringFloor: '74.3',
    scoringFloorNote: 'The number is still playable if ball flight windows stay low and you resist chasing tucked flags.',
    trendValue: 'Stable',
    trendNote: 'Driving remains reliable, but crosswind approaches increase bogey volatility.',
    topLeak: 'Steep AoA into wind',
    topLeakNote: 'Steep angle of attack creates excessive spin; wind exaggerates the pull-hook, leaving short-sided recoveries.',
    bestWeapon: 'Flighted long-irons',
    bestWeaponNote: 'Spin reduction on long-iron knockdowns provides the most reliable fairway finders on exposed holes.',
    weatherValue: '57°F · 18 mph WSW · gusts to 28',
    weatherNote: 'Everything on the ridge holes plays at least one club longer into the wind and one curve category bigger downwind.',
    courseFitValue: 'Manageable',
    courseFitNote: 'Still playable, but it rewards trajectory control over raw carry. Distance alone is not the edge.',
    teeBiasValue: 'Take the wide side',
    teeBiasNote: 'Use the breeze and choose the side with the cleanest next shot, even if it means less distance.',
    commitmentsValue: '4 commitments locked',
    commitmentsNote: 'Flight wedges down, take long-irons on 6 and 13, no attacking back-right pins, and always rehearse a low finish.',
    fitSummary: 'This becomes a patience test. Your edge shifts from aggression to trajectory management and disciplined misses.',
    fitBars: [
      { label: 'SG: OTT Demand', value: 71 },
      { label: 'SG: APP Control', value: 63 },
      { label: 'Scrambling Demand', value: 78 },
      { label: 'Wind Exposure', value: 92 }
    ],
    sessionTotal: '68 min',
    priorities: [
      { title: 'Own a lower apex window', detail: 'Keep the ball under the gusts with a shorter finish and quieter face closure.' },
      { title: 'Protect left miss', detail: 'Choose targets that let the breeze hold the ball instead of overturning it.' },
      { title: 'Train up-and-down resilience', detail: 'Expect fewer perfect looks and rehearse recovery decisions accordingly.' }
    ],
    drills: [
      { title: 'Knockdown Corridor', desc: 'Three ball sets with 8-iron, 6-iron, and long-irons. Goal is flat trajectory that lands inside a narrow distance band.', time: '24 min' },
      { title: 'Crosswind Tee Simulation', desc: 'Pick a start line and shape only one stock shot. Track whether your miss finishes on the safe side.', time: '20 min' },
      { title: 'Rough-to-Tight Scramble Circuit', desc: 'Alternate bunker, collar, and first-cut lies to a 6-foot circle with one-club landing spots.', time: '24 min' }
    ],
    timeline: [
      { tag: 'Round', title: 'Harbor Dunes · 76 (+4)', text: 'Kept doubles off the card, but left-miss irons stalled momentum on the back nine.', badge: '76' },
      { tag: 'Practice', title: 'Trajectory session · 42 min', text: 'Best progress came with 80 percent speed and a held-off finish.', badge: 'T' },
      { tag: 'Round', title: 'Match prep · 75 (+3)', text: 'Flighted irons were the hero on exposed holes. One poor wedge flight cost a birdie look.', badge: '75' },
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
      { x: 232, y: 176, r: 7 },
      { x: 210, y: 135, r: 7 },
      { x: 225, y: 160, r: 8 },
      { x: 255, y: 150, r: 6 },
      { x: 190, y: 140, r: 7 }
    ]
  },
  recovery: {
    heroTarget: 'Controlled reps and predictable decisions',
    heroTargetNote: 'Best path: swing at 90%, commit to stock wedge yardages, and score through putting discipline.',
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
      { label: 'SG: OTT Demand', value: 68 },
      { label: 'SG: APP Control', value: 70 },
      { label: 'Scrambling Demand', value: 58 },
      { label: 'Wind Exposure', value: 36 }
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
      { x: 244, y: 168, r: 7 },
      { x: 240, y: 125, r: 6 },
      { x: 260, y: 135, r: 6 },
      { x: 248, y: 160, r: 7 },
      { x: 255, y: 145, r: 6 }
    ]
  }
};
