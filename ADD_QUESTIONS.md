# Add your questions

The game ships empty. `courses/starter.js` has two islands with every bit of text marked TODO, so it opens and plays straight away, but there's nothing to learn yet. You fill it in.

One island is one lesson. Do them one at a time.

## The quick way: hand it to an AI

Any chatbot that takes file uploads works (Claude, ChatGPT, Gemini). A coding assistant like Claude Code is faster, because it can open this folder, edit the file and run the checker itself.

1. Upload `courses/starter.js`, `courses/ISLAND_PARTS.md` and the material for **one lesson** (worksheet, slides, textbook pages).
2. Paste this, with the brackets filled in:

```
I'm a teacher. In starter.js, fill in every TODO on island L01 using only the lesson
material I've attached. ISLAND_PARTS.md explains what each field means.
Class: [grade and subject]. Lesson: [title].
Keep every position ([x, y]), map name and id exactly as they are. Write:
- a reading of 4-6 short paragraphs; every question below must be answerable from it
- what each person says: short lines, in character, telling the student what to do
- for each monster: a name that fits the topic, then a question with 4 choices.
  "a" is the number of the right choice, counting from 0. Wrong choices should be
  mistakes students really make. The hint nudges; it never gives the answer.
- the boss: one question on the big idea of the lesson
- the logbook stop: one of my worksheet questions, answered in a few sentences
- "brief" (2-3 sentences for the sea chart) and "words" (the key words)
Give me the whole file back.
```

3. Save what comes back over `courses/starter.js`.
4. **Read every question yourself.** AI writes wrong answers that look right, and hints that give the game away.
5. Check it. With Node.js installed, from this folder: `node tools/check_course.js starter`. It catches things on walls, missing answers, two monsters asking the same question and leftover TODOs. No Node? Ask the AI to "check every position is unchanged and every a: points at a real choice".
6. Play it: open `index.html?island=L01&quick=1` (quick makes the timers 3 seconds).

## Make it bigger

Once the basics work, ask for more. Paste any of these after the prompt above, or on their own:

- "Give each monster an `intro` (2 lines: who it is, why it's here) and a `more` list of 2 extra questions on its own topic, and set `tier` to 1, 2 or 3 for how tough it is."
- "Add Fizz: a `pal` at a free tile near the start and a `palQ` question, so students befriend Fizz before fighting."
- "Add an assemble mission: 3-4 `pieces` to collect and a mission that puts them in order, about [process]."
- "Add a dungeon with a teacher-code gate." (Make the code on `teacher.html` first and give the AI the `code: '...'` line it prints.)
- "Change the theme to `reef` / `sky` / `jungle`." Each theme brings its own monsters.

Everything an island can have is listed in `courses/ISLAND_PARTS.md` and under "How it plays" in `README.md`.

## More islands

1. Describe the island in `courses/catalogue.js` (an id like `L05`, a name, a map, a theme, a one-line idea).
2. Run `node tools/new_island.js starter L05`. It adds a blank island with everything already on walkable tiles.
3. Fill it in with the prompt above, changing L01 to L05.

## Your own course name

Copy `courses/starter.js` to `courses/grade7_forces.js` (any name, no spaces), change its `id` inside, and open `index.html?course=grade7_forces`. One course file per unit is a good rule.

## Getting the answers back

Students press Q, then "My result code", and paste it wherever you ask (a Classroom assignment, a form, a doc). Paste all the codes into `teacher.html?course=starter` for stars, typed answers and a CSV. If you'd rather have answers land in a spreadsheet live, see `COLLECT_ANSWERS.md`.
