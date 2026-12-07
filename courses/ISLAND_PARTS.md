# Every part an island can have

This is the full list of what you (or your AI) can put on an island in a course file. `courses/starter.js` uses only the basics; add any of these when you want them.

```
Positions are [column, row] on the island's map, counting from 0 at the top left. Put things on walkable tiles.
Island parts:
  people   crew to talk to. briefing: true opens the logbook after they speak
  glass    sea glass to pick up (the game's coins)
  pieces   things to collect for a mission (shown as glowing orbs with a label)
  missions assemble: put collected pieces in the slots (ordered or not), then answer a follow-up
           spring:   hang the right mass on a spring to lift a platform to a ledge (Hooke's law)
  stops    logbook stops: the game pauses for a real-world task (reading, process journal, a link).
           ask = a typed answer that travels in the result code; minChars = how long it must be; tables = data to show
  reading  the island's reading. The briefing crewmate opens it; it can't be closed for minSeconds the first time.
           Stones, stations and monsters wait until it's read. Reopen it any time with R
           Logbook stops with a question stay open at least 30 seconds (VOYAGE.stopSeconds)
  doors    enter: the way into the dungeon. code: a teacher-code gate (the hash of the code; make one on teacher.html)
           item: a lock door that opens with something in the backpack. exit: the ladder back out
  inside   the dungeon: its own map, start, glass, pieces, missions, stops, doors and fog. boss.inside puts the boss there
  missions kind forge: build ionic compounds atom by atom from found elements (charge, metal, ide on each piece)
  fog      monsters, one question each. kind: fog (default), mite, crab or bat. drops: a piece id the monster carries
           (leave that piece's at out, so it only comes from the monster). glass: sea glass it drops (default 1)
  rooms    houses you can walk into: { key: { name, map: 'room', start, props, people, glass, missions, stops, doors } }.
           The outside door has enter: 'key' and look: 'none' (put it on a D tile); the room's door has exit: true, look: 'doorway'
  props    big scenery drawn over the map: mountain, bigtree, palm, boat, well, barrel, sign, furnace, anvil, table,
           shelf, bed, rug, plant, chest, puddle, rustroof (sizes in art.js). Their tiles can't be walked on
  pal      where the friendly fizz waits. Pass its challenge question (palQ) and it follows you from island to island
  potions  [[x, y], ...] spark potions lying on the map (heal Fizz or a heart; used from the backpack or in battle)
  things   things that talk or do something (look: statue, sodium, grave, board, note, goldchest, closet).
           chest: opens once for glass. blast: ['Na', 'K'] = blows open with that metal + the water flask (a tool piece).
           fearsWater: a character who explodes when you bring water
  people   quest: true puts a gold ! over someone (otherwise a ? until you've talked to them)
  boss     appears once the fog is gone and every mission, stop and the reading are done
Teacher-code gates: make the code's hash on teacher.html and paste it as code: '...'.
The hash only stops a student reading the code in the page source. A short code can be guessed from it by anyone who tries, so change codes each term.
```

Run `node tools/check_course.js starter` after any change.
