# Change the art

The game comes with art already in it, so you don't need to touch any of this. When you want your own look, here's what each piece is and how to change it. In every case you can hand the file to an AI with the prompt underneath.

## What's there now

| What | Where | Made of |
|---|---|---|
| Grass, paths, trees, roofs, house walls | `kenney/tiny-town.png` | Kenney's Tiny Town tile sheet (CC0) |
| Water, sand, docks | `art.js` | Drawn in code |
| Mine floors, walls, potions | `kenney/tiny-dungeon.png` | Kenney's Tiny Dungeon tile sheet (CC0) |
| Students, crew, monsters, props (boats, wells, furnaces…) | `art.js` | Drawn in code, no image files |
| Crew faces in the talk box | `art/crew.js` | Drawn in code |
| Island layouts | `maps/*.js` | Rows of letters, one per tile |
| Colours and fonts of buttons and panels | `art/tokens.css` | CSS |
| Themes (beach, underwater, sky, jungle, body, cell) | `island.theme` in the course file | Built in |

## The easy changes (no files to make)

**Theme of an island.** In the course file, set `theme: 'reef'` (or `sky`, `jungle`, `sea`) on the island. Preview any island in any theme by adding `&theme=reef` to the link.

**Colours of characters.** In `art.js`, find `var LOOKS`. Each character has `skin`, `hair`, `body`, `legs` colours and an extra (`cap`, `scarf`, `apron`, `goggles`, `satchel`). Change the colour codes. The crew's talk-box faces are in `art/crew.js` under `var CREW`, with names and jobs you can change too.

```
In art.js, change LOOKS so the hero wears [colours] and in art/crew.js rename the
crew to [names] with these jobs: [jobs]. Keep every key (mira, tavi, kenji, oldsaw,
pip) the same so the course files still work. Give me both files back.
```

**Button and panel colours, fonts.** `art/tokens.css`. Change the colour codes under `:root`.

## Your own faces for the crew

Put a picture in `art/crew/` (square PNG, about 256 × 256) and list it in `art/manifest.js`:

```js
portraits: {
  'mira-neutral': 'crew/mira-neutral.png',
  'mira-happy':   'crew/mira-happy.png'
},
```

The game uses your picture wherever it finds one and the drawn face everywhere else, so you can add them one at a time. (Only portraits work this way so far. The `sprites` and `tiles` lines in that file are placeholders for later.)

## A different tile set

The grass, path, tree and building tiles come from `kenney/tiny-town.png`: 16 px tiles, 12 across. A different sheet laid out exactly the same drops straight in. Any other sheet needs `art.js` told where each tile is (the `SKINMAP` line; `DSKINMAP` does the same for the dungeon):

```
I'm attaching art.js and a new 16 px tile sheet [name, licence]. Change SKINMAP in
art.js (the numbers are tile positions in the sheet, counted left to right, top to
bottom from 0) so grass, path, tree, roof, wall and door use the matching tiles from
my sheet. Don't change anything else.
```

Add `?skin=off` to the link to see the plain drawn tiles underneath, which is a good check.

## A new island layout

Copy a file in `maps/` (say `harbour.js` to `bay.js`), change `window.MAPS.harbour` to `window.MAPS.bay`, and redraw the letters. The key is at the top of `harbour.js`: `~` deep water, `.` sand, `,` grass, `=` path, `T` tree, `H` wall, `D` door and so on. Add `<script src="maps/bay.js"></script>` to `index.html` next to the other maps, then use `map: 'bay'` on an island. Run the checker afterwards: things that sat on grass might now be in the sea.

```
Here is maps/harbour.js. Make a new map called bay in the same format, 30 x 20,
with [describe it: a big lagoon in the middle, a village on the left...]. Keep a
dock near the bottom middle and plenty of walkable tiles.
```

## Where to get art you're allowed to use

- Kenney (kenney.nl): huge free packs, CC0, no credit needed.
- OpenGameArt.org: check each item's licence.
- AI image tools (Gemini, ChatGPT, Midjourney): check the tool's terms; most let you use what you make.
- Your students. Ask first, and don't put their real names in the credits if they're under 18.

Whatever you add, write a line in `CREDITS.md`: the file, who made it, where it's from, the licence.
