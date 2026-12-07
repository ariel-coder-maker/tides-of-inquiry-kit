/* The catalogue: your units, and the islands you plan for each one. It holds no questions or readings;
   those live in each unit's course file (courses/<key>.js). tools/new_island.js reads this to start an island.

   One unit = one chain of islands = one course file. One island = one lesson, or two or three that belong together.
   key:      the course file's name, and what goes after ?course= in the link
   grade:    picks the sea (look) below; any number 1–5
   course:   what students see as the subject, e.g. 'Grade 7 Science'
   chain:    the name of this chain of islands
   islands:  id (use the first lesson number, e.g. L04), lessons it covers, a name, a map template from maps/
             (harbour, atoll, reef, cove, market, cell), a theme (sea, reef, sky, jungle) and a one-line idea.
   Names are drafts. Only the course file's own island names reach students. */
window.VOYAGE_CATALOGUE = {
  seas: {
    1: { name: 'The Shallows',     look: 'warm sandbars, mangroves, clear water' },
    2: { name: 'The Compass Sea',  look: 'charts, lighthouses, fault-line cliffs' },
    3: { name: 'The Engine Sea',   look: 'windmills, waterwheels, cranes and docks' },
    4: { name: 'The Deep',         look: 'dark water, mines, forges, old harbours' },
    5: { name: 'The Open Ocean',   look: 'far-off isles, observatories, big skies' }
  },
  units: [
    { key: 'starter', grade: 2, term: 1, course: 'Grade 7 Science', chain: 'The Practice Chain', chapters: '1',
      unit: 'Your unit title here',
      islands: [
        { id: 'L01', lessons: '1–2', name: 'Starter Island', map: 'harbour', theme: 'sea',    idea: 'Replace with what students should learn on this island' },
        { id: 'L03', lessons: '3',   name: 'Second Island',  map: 'atoll',   theme: 'jungle', idea: 'Replace with what students should learn on this island' }
      ] }
  ]
};
if (typeof module !== 'undefined') module.exports = window.VOYAGE_CATALOGUE;
