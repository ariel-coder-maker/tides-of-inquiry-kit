/* Tides of Inquiry voyage · Grade 7 Science · Term 1: Your unit title here
   The Practice Chain. Made by tools/new_island.js from courses/catalogue.js.
   The full list of island parts (people, stops, missions, rooms, dungeons, gates) is in courses/ISLAND_PARTS.md.
   Open with index.html?course=starter&quick=1&unlock=all to test. Check with: node tools/check_course.js starter */
window.VOYAGE = {
  id: 'starter',
  course: 'Grade 7 Science',
  world: 'The Practice Chain · Your unit title here',
  hearts: 3,
  playtest: true,
  stopSeconds: 30,

  feedback: [
    { id: 'fun', q: 'How fun was this, from 1 (boring) to 5 (loved it)?', scale: 5 },
    { id: 'best', q: 'What was the best part?' },
    { id: 'worst', q: 'What was the most boring or annoying part?' },
    { id: 'add', q: 'If you could add one thing to the game, what would it be?' }
  ],

  islands: [
    {
      id: 'L01', lessons: '1–2', name: 'Starter Island', map: 'harbour', theme: 'sea', start: [15, 17],
      // Plan: Replace with what students should learn on this island
      reading: { title: 'TODO reading title', minSeconds: 60, paras: [
        'TODO paragraph 1. Write it from the lesson materials (L0n folder) and the textbook, in plain words.',
        'TODO paragraph 2. Every monster and stop question below must be answerable from this reading.'
      ], source: 'TODO e.g. Lesson 1–2 materials · your textbook, chapter 1' },
      brief: 'TODO two or three sentences: what this island is about (shows on the sea chart).',
      words: ['TODO', 'key', 'words'],
      people: [
        { crew: 'mira', at: [16, 18], facing: 'down', briefing: true,
          lines: ['TODO welcome line: set the scene for Starter Island.', 'Read this page before anything else.', 'TODO what to do next.'] },
        { crew: 'pip', at: [21, 14], facing: 'left',
          lines: ['TODO a tip about where things are.'] }
      ],
      glass: [[18, 15], [23, 15], [26, 14], [28, 8], [9, 3]],
      pieces: [],
      missions: [],
      stops: [
        { id: 'l01-s1', at: [19, 13], title: 'TODO stop title',
          task: 'TODO the real-world task: look at your worksheet / process journal / the data table.',
          ask: 'TODO a worksheet question, answered in a few sentences.', minChars: 40 }
      ],
      fog: [
        { name: 'TODO Monster 1', kind: 'fog', at: [22, 13], crew: 'mira', q: 'TODO question 1', c: ['TODO right answer', 'TODO wrong', 'TODO wrong', 'TODO wrong'], a: 0, hint: 'TODO a nudge, never the answer' },
        { name: 'TODO Monster 2', kind: 'mite', at: [24, 11], crew: 'pip', q: 'TODO question 2', c: ['TODO right answer', 'TODO wrong', 'TODO wrong', 'TODO wrong'], a: 0, hint: 'TODO a nudge, never the answer' },
        { name: 'TODO Monster 3', kind: 'crab', at: [28, 11], crew: 'kenji', q: 'TODO question 3', c: ['TODO right answer', 'TODO wrong', 'TODO wrong', 'TODO wrong'], a: 0, hint: 'TODO a nudge, never the answer' },
        { name: 'TODO Monster 4', kind: 'fog', at: [27, 6], crew: 'oldsaw', q: 'TODO question 4', c: ['TODO right answer', 'TODO wrong', 'TODO wrong', 'TODO wrong'], a: 0, hint: 'TODO a nudge, never the answer' }
      ],
      boss: { name: 'TODO Boss', at: [16, 14], crew: 'mira', q: 'TODO the big idea of the island, as one question', c: ['TODO right answer', 'TODO wrong', 'TODO wrong', 'TODO wrong'], a: 0, hint: 'TODO a nudge' }
    },

    {
      id: 'L03', lessons: '3', name: 'Second Island', map: 'atoll', theme: 'jungle', start: [15, 17],
      // Plan: Replace with what students should learn on this island
      reading: { title: 'TODO reading title', minSeconds: 60, paras: [
        'TODO paragraph 1. Write it from the lesson materials (L0n folder) and the textbook, in plain words.',
        'TODO paragraph 2. Every monster and stop question below must be answerable from this reading.'
      ], source: 'TODO e.g. Lesson 3 materials · your textbook, chapter 1' },
      brief: 'TODO two or three sentences: what this island is about (shows on the sea chart).',
      words: ['TODO', 'key', 'words'],
      people: [
        { crew: 'mira', at: [16, 18], facing: 'down', briefing: true,
          lines: ['TODO welcome line: set the scene for Second Island.', 'Read this page before anything else.', 'TODO what to do next.'] },
        { crew: 'pip', at: [23, 16], facing: 'left',
          lines: ['TODO a tip about where things are.'] }
      ],
      glass: [[19, 16], [25, 15], [27, 13], [28, 9], [14, 3]],
      pieces: [],
      missions: [],
      stops: [
        { id: 'l03-s1', at: [21, 15], title: 'TODO stop title',
          task: 'TODO the real-world task: look at your worksheet / process journal / the data table.',
          ask: 'TODO a worksheet question, answered in a few sentences.', minChars: 40 }
      ],
      fog: [
        { name: 'TODO Monster 1', kind: 'raptor', at: [21, 13], crew: 'mira', q: 'TODO question 1', c: ['TODO right answer', 'TODO wrong', 'TODO wrong', 'TODO wrong'], a: 0, hint: 'TODO a nudge, never the answer' },
        { name: 'TODO Monster 2', kind: 'mite', at: [26, 14], crew: 'pip', q: 'TODO question 2', c: ['TODO right answer', 'TODO wrong', 'TODO wrong', 'TODO wrong'], a: 0, hint: 'TODO a nudge, never the answer' },
        { name: 'TODO Monster 3', kind: 'raptor', at: [27, 11], crew: 'kenji', q: 'TODO question 3', c: ['TODO right answer', 'TODO wrong', 'TODO wrong', 'TODO wrong'], a: 0, hint: 'TODO a nudge, never the answer' },
        { name: 'TODO Monster 4', kind: 'mite', at: [27, 7], crew: 'oldsaw', q: 'TODO question 4', c: ['TODO right answer', 'TODO wrong', 'TODO wrong', 'TODO wrong'], a: 0, hint: 'TODO a nudge, never the answer' }
      ],
      boss: { name: 'TODO Boss', at: [17, 15], crew: 'mira', q: 'TODO the big idea of the island, as one question', c: ['TODO right answer', 'TODO wrong', 'TODO wrong', 'TODO wrong'], a: 0, hint: 'TODO a nudge' }
    }
  ]
};
