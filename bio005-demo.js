/* bio005-demo.js  (Nov 28 2026)
   Builds the finish-the-course pages from bio005-demo-data.js.
   demo-overview.html                              how each remaining unit works
   demo-study.html?unit=vessels                    the optional study guide
   demo-teachback.html?unit=vessels&part=lecture   or part=lab: opens the student's Teach-Back in chalkcast
   demo-discussion.html?unit=vessels               the graded discussion */
(function () {
  var D = window.B5DEMO, page = document.body.getAttribute('data-page');
  var q = (location.search.match(/[?&]unit=([a-z]+)/) || [])[1], U = D.unit(q) || D.UNITS[0];
  var part = (location.search.match(/[?&]part=(lecture|lab)/) || [])[1] || 'lecture';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function $(id) { return document.getElementById(id); }
  var head = $('band'), main = $('main'), MIN = Math.round(D.TB_SECONDS / 60);

  function band(kind, h1, lead, pills) {
    head.innerHTML = '<div class="in"><p class="eyebrow">BIO 005 Human Physiology · ' + esc(kind) + '</p><h1>' + h1 + '</h1><p class="lead">' + lead + '</p><ul class="pills">' +
      pills.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>';
  }
  function step(n, kicker, h2, body, cls) {
    return '<section class="card' + (cls ? ' ' + cls : '') + '"><div class="step"><p class="num" aria-hidden="true">' + n + '</p><div><p class="kicker">' + kicker + '</p><h2>' + h2 + '</h2>' + body + '</div></div></section>';
  }
  function levels(rows, cap, note) {
    var names = { 70: 'Foundational', 80: 'Mechanistic', 90: 'Applied', 100: 'Integrated' };
    return '<section class="card"><p class="kicker">How it is graded</p><h2>What each level needs</h2><div class="b5-levels" data-mode="none"><table><caption class="sr">' + cap +
      '</caption><thead><tr><th scope="col">Level</th><th scope="col">What your answer has to show</th></tr></thead><tbody>' +
      [70, 80, 90, 100].map(function (k, i) { return '<tr><th scope="row"><b>' + k + '%</b>' + names[k] + '</th><td>' + rows[i] + '</td></tr>'; }).join('') +
      '</tbody></table><p class="note">' + note + '</p></div></section>';
  }
  function others(file, extra) {
    return '<section class="card noprint"><p class="kicker">Other units</p><h2>Open another unit</h2><ul class="tight">' + D.UNITS.map(function (u) {
      return u.id === U.id ? '' : '<li><a target="_top" href="' + file + '?unit=' + u.id + (extra || '') + '">' + esc(u.name) + '</a></li>'; }).join('') +
      '<li><a target="_top" href="demo-overview.html">How the rest of the course works</a></li></ul></section>';
  }
  function submit(slot, label, what) {
    return '<div class="btnrow noprint"><a class="btn go" target="_blank" rel="noopener" href="' + esc(D.canvas(U.id, slot)) + '">' + label + '<span class="sr"> (opens in a new tab)</span></a></div><p class="note">' + what + '</p>';
  }
  function sig() { return '<p class="sig">Dr. Sharilyn Rennie</p>'; }

  /* ---------------- STUDY GUIDE ---------------- */
  if (page === 'study') {
    document.title = U.name + ': Study Guide · BIO 005 Human Physiology';
    band(U.name + ' · Study guide', 'Study <span>guide</span>', 'What to be able to explain before the Mastery Check and your two Teach-Backs. This is for you. Nothing here is turned in.', ['Optional', 'Not graded', 'Lecture and lab']);
    function sect(list) { return list.map(function (t) { return '<h3>' + esc(t[0]) + '</h3><ul class="tight">' + t[1].map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>'; }).join(''); }
    main.innerHTML =
      step('01', 'Lecture', 'Can you explain each of these out loud?', sect(U.study.lecture) + '<p class="note noprint"><a target="_top" href="' + U.notes + '">Notes for this unit</a></p>') +
      step('02', 'Lab', 'Can you predict each PhysioEx result, and say why?', '<p><b>Run:</b> ' + esc(U.px) + '</p>' + sect(U.study.lab)) +
      step('03', 'Make it yours', 'The best way to use this page', '<ul class="tight"><li>Close your notes and answer one line out loud, or draw it.</li><li>Check yourself against the notes. Fix what you missed.</li><li>Write your own study page by hand. You may have it in front of you during your Teach-Backs.</li></ul>' +
        '<div class="btnrow noprint"><button type="button" class="btn alt" id="pr">Print this study guide</button></div>') + others('demo-study.html') + sig();
  }

  /* ---------------- TEACH-BACK ---------------- */
  if (page === 'teachback') {
    var lec = part === 'lecture';
    document.title = U.name + ': ' + (lec ? 'Lecture' : 'Lab') + ' Teach-Back · BIO 005 Human Physiology';
    band(U.name + ' · ' + (lec ? 'Lecture' : 'Laboratory'), (lec ? 'Lecture' : 'Lab') + ' <span>Teach-Back</span>',
      lec ? 'One problem from the lecture material for this unit. You see it when recording starts.' : 'One question about a PhysioEx experiment from this unit. You see it when recording starts.', [MIN + ' minutes', 'One attempt', 'No time to prepare']);
    main.innerHTML =
      step('01', 'Before you open it', 'Get ready', '<ul class="tight"><li>' + (lec ? 'Finish the lecture video and the notes first.' : 'Finish PhysioEx first: ' + esc(U.px) + '.') + '</li>' +
        '<li>Use a computer with a camera and a microphone, in Chrome, Edge or Safari.</li><li>You may have your own handwritten study page in front of you. Close everything else.</li>' +
        '<li>This is part of your Mastery Check. Open it from the Teach-Back question inside the Mastery Check, and keep that tab open. Its timer keeps running.</li><li><b>Your question appears when you press Begin Defense.</b> Recording starts at the same moment.</li><li><b>One attempt, ' + MIN + ' minutes.</b> You cannot pause or start over.</li>' +
        '<li>Answer out loud. You can draw on the whiteboard as you explain.</li>' + (lec ? '' : '<li>No calculating is needed. Any numbers are given to you.</li>') +
        '<li>Have an approved accommodation? Contact me before you open it.</li></ul>') +
      step('02', 'Open it', 'Open your Teach-Back', '<p>Type your name the way it appears in Canvas.</p><div class="form noprint"><div><label for="nm">Your first and last name</label><input type="text" id="nm" autocomplete="name"></div>' +
        '<div><button type="button" class="btn" id="go">Get my Teach-Back</button></div></div><div id="out" tabindex="-1" aria-live="polite"></div>', 'keep') +
      step('03', 'Turn it in', 'After you finish', '<ul class="tight"><li>Press Finish, then download your video.</li><li>Go back to your Mastery Check tab in Canvas and upload the video to the ' + (lec ? 'Lecture' : 'Lab') + ' Teach-Back question.</li></ul>') +
      /* Nov 28 2026, Scrubs: Teach-Backs are straight points, 25 each. No 70 to 100 percent levels. */
      '<section class="card"><p class="kicker">How it is graded</p><h2>25 points</h2><p>You earn points for what you teach correctly. A full answer does these things:</p><ul class="tight">' +
      (lec ? ['Names the right structures and says which way each change goes.',
        'Explains cause and effect in order: what changes, what that causes, and why.',
        'Gets the problem right and finishes it.']
        : ['Says what happens: which way each result moves, or what is high, low or in range.',
        'Explains why, using the physiology the experiment shows.',
        'Gets the prediction or interpretation right and connects it to a real person.']).map(function (x) { return '<li>' + x + '</li>'; }).join('') +
      '</ul><p class="note">This Teach-Back is 25 of the 100 points in your Mastery Check.</p></section>' + others('demo-teachback.html', '&part=' + part) + sig();
    $('go').addEventListener('click', function () {
      var nm = $('nm').value.trim(), out = $('out');
      if (D.norm(nm).length < 4 || nm.indexOf(' ') < 0) { out.innerHTML = '<p class="err">Type your first and last name, the way it appears in Canvas.</p>'; $('nm').focus(); return; }
      var tb = D.teachback(U.id, part, nm, 1);
      D.teachbackLink(tb).then(function (link) {
        if (!link) { out.innerHTML = '<p class="err">This browser cannot open the Teach-Back. Use a current version of Chrome, Edge or Safari on a computer.</p>'; return; }
        out.innerHTML = '<div class="sheet"><div class="who"><span>' + esc(nm) + '</span><span>Code ' + tb.code + '</span></div><p class="kicker">' + esc(tb.title) + '</p>' +
          '<p class="ask">Ready? The question shows after you press Begin Defense inside the studio.</p><div class="btnrow"><a class="btn go" target="_blank" rel="noopener" href="' + esc(link) + '">Open my Teach-Back<span class="sr"> (opens in a new tab)</span></a></div></div>';
        out.focus();
      });
    });
  }

  /* ---------------- DISCUSSION ---------------- */
  if (page === 'discussion') {
    document.title = U.name + ': Discussion · BIO 005 Human Physiology';
    band(U.name + ' · Discussion', 'Unit <span>discussion</span>', 'One question about the physiology and one about your own learning. Then two replies.', ['One post', 'Two graded replies', '20 points']);
    main.innerHTML =
      step('01', 'Post', 'Answer both questions', '<h3>The physiology</h3><p class="ask">' + esc(U.disc.q) + '</p><ul class="tight"><li>Explain it in your own words, step by step: what changes, what that causes, and why.</li></ul>' +
        '<h3>Your learning</h3><p class="ask">' + esc(U.disc.meta) + '</p>' +
        '<p class="note">Do not post your Teach-Back questions or your answers to them.</p>') +
      step('02', 'Reply', 'Reply to two classmates', '<p>Two replies, and both are graded.</p><ul class="tight"><li>Add one step they left out, correct a step, or ask about a step that is not clear to you.</li><li>Say what you will take from the way they learned it.</li></ul>') +
      step('03', 'Turn it in', 'Where it goes', '<p>You see other posts after you post.</p>' + submit('discussion', 'Open the discussion in Canvas', 'Due ' + D.dueText(U) + '. Up to 24 hours late earns half credit. After that it earns a zero.')) +
      levels(['You answer both questions in your own words, the physiology is correct, and you make two replies.',
        'Your explanation shows cause and effect in order, and each reply says something specific about the classmate’s post.',
        'Your learning part names a specific mistake and a specific fix, and one reply adds a correct step to a classmate’s explanation.',
        'You connect your topic to another unit, and you answer any question asked on your own post.'], 'Discussion levels', 'Each level includes everything in the lower levels.') + others('demo-discussion.html') + sig();
  }

  /* ---------------- OVERVIEW ---------------- */
  if (page === 'overview') {
    $('duelist').innerHTML = D.UNITS.map(function (u) { return '<tr><th scope="row">' + esc(u.name) + '</th><td>' + esc(D.dueText(u).replace(' at ' + D.DUE_TIME, '')) + '</td></tr>'; }).join('');
    $('unitlist').innerHTML = D.UNITS.map(function (u) {
      return '<li><b>' + esc(u.name) + '</b><a target="_top" href="learning-guide-new-units.html?unit=' + u.id + '">Open this unit</a></li>'; }).join('');
  }

  /* print */
  document.addEventListener('click', function (e) { if (e.target.id === 'pr') window.print(); });
  /* links inside a Canvas frame open in the full window */
  Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
    var h = a.getAttribute('href'); if (/^https?:/.test(h)) { if (!a.target) { a.target = '_blank'; a.rel = 'noopener'; } } else if (h.charAt(0) !== '#' && !a.target) a.target = '_top';
  });
  /* height sender for Canvas iframes */
  var id = 'bio005-demo-' + page;
  function send() { var h = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight); try { parent.postMessage({ type: 'resize', id: id, frameId: id, height: h }, '*'); } catch (e) {} }
  window.addEventListener('load', send); window.addEventListener('resize', send);
  if (window.ResizeObserver) new ResizeObserver(send).observe(document.body);
})();
