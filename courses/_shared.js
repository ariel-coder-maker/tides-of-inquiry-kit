/* Shared by every course: where logbook answers, feedback and result codes get sent.
   Off by default, so nothing leaves the student's browser. Students still get a result code (Q, then "My result code")
   to paste wherever you ask, and teacher.html reads those.
   To collect answers in a Google Form instead, follow docs/COLLECT_ANSWERS.md and fill this in:
   window.VOYAGE_FORM = {
     action: 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse',
     name: 'entry.111', island: 'entry.222', question: 'entry.333', answer: 'entry.444'
   };
   A course can also set its own `form`, which wins over this one. */
window.VOYAGE_FORM = null;
