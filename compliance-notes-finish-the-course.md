# Accessibility compliance notes: finishing the course

1. Project and files
   BIO 005 Human Physiology, Blood Vessel Physiology to the end of the course.
   Files: learning-guide.html (units 2 to 7 changed), demo-overview.html, demo-study.html, demo-teachback.html, demo-discussion.html, demo-canvas-setup.html, bio005-demo.css, bio005-demo.js, bio005-demo-data.js.
   Date: November 28, 2026.

2. WCAG version and level
   WCAG 2.2, level AA met on the items below. AAA contrast (7:1) met for all body text on the new pages.
   - 1.3.1 Info and relationships: one h1 per page, h2 for each card, h3 inside cards, no skipped levels. Tables have captions and row and column header scope. Lists are real lists.
   - 1.4.3 / 1.4.6 Contrast: see the audit below.
   - 1.4.10 Reflow: single column on narrow screens, no horizontal scroll at 320 px.
   - 2.1.1 Keyboard: every control is a native link, button, input or select.
   - 2.4.1 Bypass blocks: skip link on every page.
   - 2.4.7 Focus visible: 3 px gold outline with offset on every focusable element.
   - 2.5.8 Target size: buttons and fields are at least 44 px tall.
   - 3.3.2 Labels: every input, select and code box has a label joined with for and id.
   - 4.1.3 Status messages: the Teach-Back link area is an aria-live region and takes focus when it fills. The name error is announced there. Copy buttons announce "Copied".
   - Reduced motion: the only transition is a button color change, wrapped in prefers-reduced-motion.

3. Color contrast audit (new pages)
   | Text | Background | Ratio | Result |
   |---|---|---|---|
   | Body #1f2a44 | Page #FAFAF9 | 13.6:1 | AAA |
   | Muted #414B5C | White | 8.7:1 | AAA |
   | Maroon #8B3A2E (kickers, links, h3) | White | 8.1:1 | AAA |
   | Maroon numerals #7A2E24 | White | 9.6:1 | AAA |
   | White | Band #060B1A | 19.4:1 | AAA |
   | Gold eyebrow #E3C27D | Band #060B1A | 11.4:1 | AAA |
   | Headline word #D0705A (large text) | Band #060B1A | 5.9:1 | AAA for large text |
   | White button label | #060B1A | 19.4:1 | AAA |
   | White button label | #7A2E24 | 9.6:1 | AAA |
   | Error #8B1E1E | White | 9.9:1 | AAA |
   learning-guide.html keeps its existing colors and components. Only the rows and the wording for units 2 to 7 changed.

4. Keyboard flow verified
   Skip link, then each card in page order. On the Teach-Back sheet: name field, Get my Teach-Back, Open my Teach-Back. On the study guide: Print. No traps.

5. Screen reader testing
   Checked by automated render in headless Chromium: no script errors, no missing labels, no skipped headings, no duplicate ids, no italics. Not yet read through with VoiceOver or NVDA by a person.

6. Known limitations and plan
   - The pages need JavaScript to build the unit content. A noscript message says so.
   - The Teach-Back itself runs in chalkcast (student-teaching-studio), which has its own compliance notes. It needs a camera, a microphone and a current Chrome, Edge or Safari. The sheet tells students with an approved accommodation to contact the instructor first, and the instructor key makes time-and-a-half and double-time links.
   - The Mastery Check is a Canvas quiz with a 60-minute limit that includes both Teach-Backs. Extended time is set per student in Canvas (Moderate This Quiz), and the instructor key gives that student longer Teach-Back links.
   - A manual screen reader pass is still needed.

7. Reviewer
   Not yet reviewed by a person.
