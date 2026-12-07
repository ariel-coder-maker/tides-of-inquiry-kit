#!/usr/bin/env node
/* Adds a ready-to-fill island to a unit's course file, using the plan in courses/catalogue.js.
     node tools/new_island.js starter L01             adds Starter Island to courses/starter.js (makes the file if needed)
     node tools/new_island.js starter L01 --map cove  same, on another template
   Everything is placed on walkable tiles already, so the island loads and can be walked straight away.
   What's left is the content: the reading, the questions, the stops. Each spot to fill says TODO.
   Then run: node tools/check_course.js starter */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const { grid } = require('./check_course.js');
global.window = {}; const CAT = require(path.join(ROOT, 'courses', 'catalogue.js'));

const [key, id] = process.argv.slice(2);
const mapArg = (process.argv.indexOf('--map') > 0) ? process.argv[process.argv.indexOf('--map') + 1] : null;
if (!key || !id) { console.log('usage: node tools/new_island.js starter L01 [--map harbour|atoll|reef|cove]'); process.exit(2); }
const unit = CAT.units.find((u) => u.key === key);
if (!unit) { console.log('No unit ' + key + ' in courses/catalogue.js'); process.exit(1); }
const plan = unit.islands.find((i) => i.id === id);
if (!plan) { console.log(key + ' has no island ' + id + ' in the catalogue. Islands: ' + unit.islands.map((i) => i.id).join(', ')); process.exit(1); }
let map = mapArg || plan.map;
if (/^new:/.test(map)) { console.log('The plan wants a template that isn’t drawn yet (' + map + '). Using harbour for now; pass --map to choose.'); map = 'harbour'; }
const theme = plan.theme || 'sea';
const KIND = { sea: ['fog', 'mite', 'crab', 'fog'], reef: ['jelly', 'crab', 'jelly', 'crab'], sky: ['cloudling', 'bat', 'cloudling', 'bat'], jungle: ['raptor', 'mite', 'raptor', 'mite'] }[theme] || ['fog', 'fog', 'fog', 'fog'];
const G = grid(map); if (!G) { console.log('No map template "' + map + '" in maps/'); process.exit(1); }

// Start near the bottom middle (where the dock usually is), then hand out spots by walking distance from it.
const W = G.M.width, H = G.M.height; let start = null, best = 1e9;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (G.walk([x, y])) { const d = Math.abs(x - W / 2) + Math.abs(y - (H - 3)) * 1.5; if (d < best) { best = d; start = [x, y]; } }
const dist = {}, order = []; const q = [start]; dist[start] = 0;
while (q.length) { const p = q.shift(); order.push(p); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const n = [p[0] + dx, p[1] + dy]; if (dist[n] == null && G.walk(n)) { dist[n] = dist[p] + 1; q.push(n); } }); }
const used = { [start]: 1 };
const near = (p, r) => Math.abs(p[0] - r[0]) + Math.abs(p[1] - r[1]);
function take(at) { // the first free tile at least `at` steps from the start, not touching anything already placed
  const far = order[order.length - 1]; const want = Math.min(at, dist[far]);
  const ok = order.filter((p) => dist[p] >= want && !used[p] && Object.keys(used).every((u) => near(p, u.split(',').map(Number)) >= 2));
  const p = ok[0] || order.find((o) => !used[o]); used[p] = 1; return p;
}
const reach = dist[order[order.length - 1]];
const f = (n) => Math.round(reach * n);
const S = (p) => '[' + p.join(', ') + ']';
const review = id === 'R';

const island = `
    {
      id: '${id}', lessons: '${plan.lessons}', name: '${plan.name.replace(/'/g, '’')}', map: '${map}', theme: '${theme}', start: ${S(start)},
      // Plan: ${plan.idea}
      reading: { title: 'TODO reading title', minSeconds: 60, paras: [
        'TODO paragraph 1. Write it from the lesson materials (L0n folder) and the textbook, in plain words.',
        'TODO paragraph 2. Every monster and stop question below must be answerable from this reading.'
      ], source: 'TODO e.g. Lesson ${plan.lessons} materials · your textbook, chapter ${unit.chapters}' },
      brief: 'TODO two or three sentences: what this island is about (shows on the sea chart).',
      words: ['TODO', 'key', 'words'],
      people: [
        { crew: 'mira', at: ${S(take(2))}, facing: 'down', briefing: true,
          lines: ['TODO welcome line: set the scene for ${plan.name.replace(/'/g, '’')}.', 'Read this page before anything else.', 'TODO what to do next.'] },
        { crew: 'pip', at: ${S(take(f(0.35)))}, facing: 'left',
          lines: ['TODO a tip about where things are.'] }
      ],
      glass: [${[0.2, 0.45, 0.6, 0.8, 0.95].map((n) => S(take(f(n)))).join(', ')}],
      pieces: [],
      missions: [],
      stops: [
        { id: '${id.toLowerCase()}-s1', at: ${S(take(f(0.3)))}, title: 'TODO stop title',
          task: 'TODO the real-world task: look at your worksheet / process journal / the data table.',
          ask: 'TODO a worksheet question, answered in a few sentences.', minChars: 40 }
      ],
      fog: [${[0.4, 0.55, 0.7, 0.85].map((n, i) => `
        { name: 'TODO Monster ${i + 1}', kind: '${KIND[i]}', at: ${S(take(f(n)))}, crew: '${['mira', 'pip', 'kenji', 'oldsaw'][i]}'${review ? '' : ''}, q: 'TODO question ${i + 1}${review ? ' (review isle: take one from each island of the unit)' : ''}', c: ['TODO right answer', 'TODO wrong', 'TODO wrong', 'TODO wrong'], a: 0, hint: 'TODO a nudge, never the answer' }`).join(',')}
      ],
      boss: { name: 'TODO Boss', at: ${S(take(4))}, crew: 'mira', q: 'TODO the big idea of the island, as one question', c: ['TODO right answer', 'TODO wrong', 'TODO wrong', 'TODO wrong'], a: 0, hint: 'TODO a nudge' }
    }`;

const file = path.join(ROOT, 'courses', key + '.js');
let src;
if (fs.existsSync(file)) {
  src = fs.readFileSync(file, 'utf8');
  if (new RegExp("id: '" + id + "'").test(src)) { console.log(key + ' already has an island ' + id + '. Nothing changed.'); process.exit(1); }
  const end = src.lastIndexOf('\n  ]');
  if (end < 0) { console.log('Could not find the end of the islands list in ' + key + '.js. Paste this in by hand:\n' + island); process.exit(1); }
  const before = src.slice(0, end).replace(/\s*$/, '');
  src = before + (/\[$/.test(before) ? '' : ',') + '\n' + island + src.slice(end);
} else {
  src = `/* Tides of Inquiry voyage · ${unit.course || 'Science'} · Term ${unit.term}: ${unit.unit}
   ${unit.chain}. Made by tools/new_island.js from courses/catalogue.js.
   The full list of island parts (people, stops, missions, rooms, dungeons, gates) is in courses/ISLAND_PARTS.md.
   Open with index.html?course=${key}&quick=1&unlock=all to test. Check with: node tools/check_course.js ${key} */
window.VOYAGE = {
  id: '${key.toLowerCase().replace('_', '-')}',
  course: '${(unit.course || 'Science').replace(/'/g, '’')}',
  world: '${unit.chain.replace(/'/g, '’')} · ${unit.unit.replace(/'/g, '’')}',
  hearts: 3,
  playtest: true,
  stopSeconds: 30,

  feedback: [
    { id: 'fun', q: 'How fun was this, from 1 (boring) to 5 (loved it)?', scale: 5 },
    { id: 'best', q: 'What was the best part?' },
    { id: 'worst', q: 'What was the most boring or annoying part?' },
    { id: 'add', q: 'If you could add one thing to the game, what would it be?' }
  ],

  islands: [${island}
  ]
};
`;
}
fs.writeFileSync(file, src);
console.log('Added ' + plan.name + ' (' + id + ', lessons ' + plan.lessons + ') to courses/' + key + '.js on the ' + map + ' template.');
console.log('Next: fill every TODO, then node tools/check_course.js ' + key + ', then open index.html?course=' + key + '&island=' + id + '&quick=1');
