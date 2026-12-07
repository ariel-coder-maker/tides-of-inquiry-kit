# Tides of Inquiry

An island-hopping adventure for one student per laptop or phone. One island is one lesson: a reading students can't skip, monsters that quiz them on it, logbook stones for written answers, missions, a dungeon and a boss. Built on Phaser 4 and Grid Engine; runs from this folder, no install, no login, no internet once it's downloaded.

**It comes empty.** `courses/starter.js` has two islands with every bit of text marked TODO. Art is all in. You add the questions.

![A battle, on an island filled with a real class's questions](clips/tides_battle.gif)

## Start here

1. Double-click `index.html` to walk around the empty starter island.
2. [ADD_QUESTIONS.md](ADD_QUESTIONS.md): fill an island with your lesson, with an AI prompt to copy.
3. [CHANGE_THE_ART.md](CHANGE_THE_ART.md): themes, character colours, your own crew faces, tile sets, new maps.
4. [HOST_IT.md](HOST_IT.md): put it online free so students get a link.
5. [COLLECT_ANSWERS.md](COLLECT_ANSWERS.md) (optional): answers straight into a Google Form you own.

## Links a teacher uses

| Link | What it does |
|---|---|
| `index.html` | The sea chart for the starter course. Islands unlock in order |
| `index.html?course=grade7_forces` | Another course file, `courses/grade7_forces.js` |
| `index.html?island=L03` | Straight to one island. Use this for a lesson |
| `…&code=off` | Skips the teacher-code gates. Use this for homework |
| `…&quick=1&unlock=all` | Testing: timers wait 3 seconds, every island open |
| `teacher.html?course=starter` | Paste the class's result codes: stars, typed answers, feedback, CSV. Also makes gate codes |

## How it plays

- Walk with the arrow keys or W A S D. On a phone or touch laptop, use the pad, or tap where you want to go.
- Space (or tap) talks to the crew and uses stations, stones and doors.
- **Reading:** the briefing crewmate (gold **!** over their head) opens the island's reading. It can't be closed for
  `minSeconds` (set per island) and the countdown resumes if the page is closed. Until it's read, stones,
  stations and monsters say "I can't read this yet". Reopen it any time with R or from the quest log.
- **Markers:** gold **!** = something to do, ✎ = a logbook stone not done yet, ? = crew you haven't talked to, ♥ = the fizz.
- **Collect:** sea glass (coins) and glowing orbs (mission pieces and elements) by walking over them.
- **Missions:** `assemble` puts pieces in slots (ordered or not) then asks a follow-up; `forge` builds ionic compounds
  atom by atom (the charges must cancel; everything forged goes in the backpack); `spring` is a Hooke's law puzzle;
  `punnett` fills in a Punnett grid by tapping boxes (`p1`, `p2`, `given` boxes as a worked example, or `gametes: true` to fill
  in just the gametes each parent makes); `key` walks mystery organisms (`creatures`) through a dichotomous key (`key`), one two-way step at a time.
- **Logbook stops** (stones with a book): a real-world task (process journal, a reading, an optional link), and a typed
  answer up to 600 characters that travels in the result code. A question stays open at least a minute.
- **Battles:** turn by turn. Right answers knock bars off the monster; wrong ones hurt Fizz, then hearts. No fights until you have Fizz
  (on islands with a `pal`). Each monster first **talks** (`intro: [lines]`: who it is, what it does, why it's here), then asks only
  **its own** questions: `q` first, then `more: [{ q, c, a, hint }]`. `tier` 1, 2 or 3 sets its HP (2, 3, 4; boss 5) and XP (10 per tier,
  boss 30). XP also levels Fizz up (`SAVE.fxp`, kept across islands): each level adds one bar of HP. Older islands without `more` still
  borrow other monsters' questions, and `story` still works as a one-line intro. `drops` may be one piece id or a list; a gold ◆ shows
  over a monster still holding something you need, and its intro says so. `tools/check_course.js` errors if two monsters ask the same
  question. Every monster beaten goes to the Google Form with how many wrong tries it took. Spark potions (`potions: [[x, y]]`) heal.
- **Finish before moving on:** `door.after: true` keeps a door shut until its room is done (reading, monsters, missions, stops);
  `door.needs: 'Item'` also waits for something made elsewhere; `mission.requires: 'Item'` + `locked: [lines]` holds a mission until then
  (and `after` skips it meanwhile). `room.exitAt: [x, y]` is where you land outside when you leave by that room's exit.
- **Saving:** progress inside an island saves every few seconds and resumes after a reload; on clearing, the result code is also sent to the Google Form.
- **Radar and music:** edge arrows point to quests (gold) and monsters (red). Music is made on the spot (sea, mine, battle); the sound button cycles music → effects → off.
- **Art and themes:** grass, paths, trees, roofs and house walls come from Kenney's Tiny Town (CC0, `kenney/`); `?skin=off` shows the drawn tiles.
  `island.theme` = `sea` (default), `reef` (underwater), `sky` (floating islands) or `jungle` (dinosaur island) restyles the ground, adds a colour wash,
  and has its own monsters (`kind: 'jelly' | 'cloudling' | 'raptor'`). Two indoor themes: `body` (flesh walls, finger-like folds,
  monsters `food` and `organ`) and `cell` (cytoplasm, membrane, mitochondria, monsters `chromo` and `cellblob`). A room can have its own tint (`wash: [0x9be04a, 0.3]`). Preview any island in any theme with `&theme=reef`.
- **Google Form (optional):** give the course a `form` (see `world.js`, "Google Form") and every stop answer and the
  feedback also land in that form as rows of nickname, grade and island, question, answer. Courses without a `form` use the one in
  `courses/_shared.js`, which is empty until you add yours (docs/COLLECT_ANSWERS.md). The reading asks for the student's **class nickname** before it can be closed, so every row is credited.
- **Houses:** walk into houses through their door (`rooms` in the course). Rooms can lead to other rooms by stairs (a door with
  `enter: 'otherRoom'`), and to the dungeon (`enter: true`); you arrive next to the door that leads back.
- **Monsters:** fog wisps, rust mites, zinc crabs and mine bats. Each drops sea glass; some carry an element you need (`drops`).
- **Fizz:** a friendly spark creature (`pal`). Pass its question and it follows you to every island.
- **Teacher-code gate:** the dungeon entrance stays locked until the teacher gives the class the code.
- **Dungeon:** an indoor map of three rooms. Lock doors open with something in the backpack. The boss waits in the last room.
- **Boss:** appears when the reading, every mission and stop, and all the fog (outside and in) are done.
- Running out of hearts sends you back to the start of the island but keeps everything you collected and made.
- Q quest log (with "My result code"), B backpack, M sea chart, R reading, P projector mode. Day and night drift by outdoors.
- `?calm=1`, or the computer's reduced-motion setting, turns off drifting fog, fades and wobbles.

## Files

| File | What it is | Edit it? |
|---|---|---|
| `courses/starter.js` | A blank two-island course. Every spot to fill says TODO | **Yes.** This is where your questions go |
| `courses/ISLAND_PARTS.md` | Every part an island can have | Read it |
| `courses/catalogue.js` | Your units and the islands you plan for each | Yes |
| `courses/_shared.js` | Where answers get sent (off by default) | Only to add a Google Form |
| `maps/*.js` | Island templates drawn as rows of letters (key in `harbour.js`) | Copy one to make a new template |
| `art.js` | Tiles, sprites, stations and doors drawn in code | Only to change the look |
| `world.js` | The engine | No |
| `teacher.html` | Reads result codes | No |
| `tools/check_course.js` | `node tools/check_course.js starter` finds mistakes before students do | Run it |
| `tools/new_island.js` | `node tools/new_island.js starter L05` adds a ready-to-fill island from the catalogue | Run it |

Positions are `[column, row]` on the map, counting from 0 at the top left. Put things on walkable tiles; the checker
tells you when you haven't.

`window.__voyage` exposes the game state and Grid Engine for automated tests.

## Stay in the loop

New games and updates to this kit go out by email. [Sign up here](https://arieldahan.com/newsletter.html) and tick Learning games, or all of it.
