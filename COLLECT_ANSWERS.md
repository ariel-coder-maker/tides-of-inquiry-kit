# Collect answers in a Google Form (optional, Tides only)

By default Tides sends nothing anywhere. Students finish an island, press Q, copy "My result code", and paste it where you ask (a Classroom assignment, a shared doc). You paste all the codes into `tides/teacher.html` and get stars, typed answers and a CSV.

If you'd rather have every answer land in a spreadsheet as it happens, connect a Google Form you own.

1. Make a new Google Form with four **short answer** questions, in this order: Nickname, Island, Question, Answer. Turn off "Collect email addresses".
2. In the Responses tab, click **Link to Sheets**.
3. Get the field ids: ⋮ menu → **Get pre-filled link**. Type `a`, `b`, `c`, `d` in the four boxes, click **Get link**, copy it. The link contains four pieces like `entry.123456789=a`. Those numbers are the ids.
4. The form id is in the same link: `https://docs.google.com/forms/d/e/THIS_PART/viewform`.
5. Open `tides/courses/_shared.js` and fill it in:

```js
window.VOYAGE_FORM = {
  action: 'https://docs.google.com/forms/d/e/THIS_PART/formResponse',
  name: 'entry.111', island: 'entry.222', question: 'entry.333', answer: 'entry.444'
};
```

Note the end of the address changes from `viewform` to `formResponse`.

6. Play an island with `&quick=1` and check that a row turns up in the Sheet.

Once a form is connected, the reading asks students for their **class nickname**. Give each student a nickname at the start of the year and keep the list yourself. Real names never go into the game.

**Be aware:** anyone who looks at your page source can see the form address and post rows to it. Treat the Sheet as convenient, not trustworthy, and check odd rows against result codes.
