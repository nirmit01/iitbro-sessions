// Behaviour layer for the Sessions pages.
// Sign-in here is a DEMO toggle. Replace signIn()/signOut() with your real auth later.
// Everything locked/unlocked is driven by the `guest` class on <body>.

(function () {
  var body = document.body;
  var KEY = 'iitbro_demo_signed_in';

  function isSignedIn() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function setSigned(v) {
    try { if (v) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch (e) {}
    body.classList.toggle('guest', !v);
  }
  body.classList.toggle('guest', !isSignedIn());

  document.querySelectorAll('[data-signin]').forEach(function (el) {
    el.addEventListener('click', function (ev) { ev.preventDefault(); setSigned(true); });
  });
  document.querySelectorAll('[data-signout]').forEach(function (el) {
    el.addEventListener('click', function () { if (isSignedIn()) setSigned(false); });
  });

  // --- Collapse sidebar (desktop) ---
  var app = document.querySelector('.app');
  var collapseBtn = document.querySelector('[data-collapse]');
  if (collapseBtn && app) {
    try { if (localStorage.getItem('iitbro_side') === '1') app.classList.add('collapsed'); } catch (e) {}
    collapseBtn.addEventListener('click', function () {
      var on = app.classList.toggle('collapsed');
      try { localStorage.setItem('iitbro_side', on ? '1' : '0'); } catch (e) {}
    });
  }

  // --- Course filter (home) ---
  var chips = document.querySelectorAll('[data-filter]');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('on'); });
      chip.classList.add('on');
      var f = chip.dataset.filter;
      document.querySelectorAll('.course').forEach(function (c) {
        c.style.display = (f === 'all' || c.dataset.topic === f) ? '' : 'none';
      });
    });
  });

  // --- Tabs + BRO mode (session) ---
  var tabs = document.querySelectorAll('.tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('on'); });
      document.querySelectorAll('.tab-body').forEach(function (b) { b.classList.remove('on'); });
      tab.classList.add('on');
      var target = document.getElementById(tab.dataset.target);
      if (target) target.classList.add('on');
    });
  });
  var modes = document.querySelectorAll('.mode');
  modes.forEach(function (m) {
    m.addEventListener('click', function () {
      modes.forEach(function (x) { x.classList.remove('on'); });
      m.classList.add('on');
    });
  });

  // --- Copy link ---
  var copyBtn = document.querySelector('[data-copy-link]');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(location.href).then(function () {
          copyBtn.querySelector('span').textContent = 'Link copied';
        }, function () {});
      }
    });
  }

  // --- Session data + playlist (session page) ---
  var plBody = document.getElementById('pl-body');
  if (!plBody) return;

  var TOTAL = 12, FREE = 2;
  // title: null means "not announced yet" (shown as just "Session N")
  // Placeholder data: replace with the real titles and durations (or load from your backend).
  var SESSIONS = [
    { n: 1, t: 'Setup and first program', min: 24 },
    { n: 2, t: 'Variables and data types', min: 32 },
    { n: 3, t: 'Operators and input', min: 28 },
    { n: 4, t: 'Loops', min: 35 }
  ];
  for (var k = 5; k <= TOTAL; k++) SESSIONS.push({ n: k, t: null, min: 30 });
  function ic(name, cls) {
    return '<svg class="i ' + (cls || '') + '" aria-hidden="true"><use href="icons.svg#i-' + name + '"/></svg>';
  }
  function label(s) { return s.t ? s.n + '. ' + s.t : 'Session ' + s.n; }
  function fmt(min) { return min + ':00'; }

  var cur = parseInt(new URLSearchParams(location.search).get('s'), 10);
  if (!(cur >= 1 && cur <= SESSIONS.length)) cur = 1;
  var S = SESSIONS[cur - 1];

  function render() {
    var html = '';
    SESSIONS.forEach(function (s) {
      var free = s.n <= FREE, now = s.n === cur;
      var icon = now ? ic('play', 'sm') : (free ? String(s.n) : ic('lock', 'sm'));
      var sub = now ? 'Now playing'
        : free ? s.min + ' min'
        : '<span class="dur-lock">Sign in to watch</span><span class="dur">' + s.min + ' min</span>';
      html += '<a class="ep' + (now ? ' now' : '') + (free ? '' : ' locked') + '" href="session.html?s=' + s.n + '"' +
        (free ? '' : ' data-locked="1"') + (now ? ' aria-current="true"' : '') + '>' +
        '<span class="ico">' + icon + '</span>' +
        '<span class="txt"><b>' + label(s) + '</b><span>' + sub + '</span></span></a>';
    });
    plBody.innerHTML = html;

    document.getElementById('pl-count').textContent = cur + ' / ' + TOTAL;
    document.getElementById('crumb-s').textContent = 'Session ' + cur;
    document.getElementById('eyebrow').textContent = 'C++ FROM SCRATCH · SESSION ' + cur + ' OF ' + TOTAL;
    document.getElementById('s-title').textContent = S.t || 'Session ' + cur;
    document.getElementById('s-min').textContent = S.min + ' min';
    document.getElementById('time').textContent = '0:00 / ' + fmt(S.min);
    var freeEl = document.getElementById('s-free');
    freeEl.textContent = cur <= FREE ? 'Free to watch, no login' : 'Free with sign-in';
    document.title = (S.t || 'Session ' + cur) + ' | C++ from scratch | IIT Bro';

    var nextCard = document.getElementById('next-card');
    var nx = SESSIONS[cur];
    if (nx) {
      nextCard.href = 'session.html?s=' + nx.n;
      document.getElementById('next-title').textContent = 'Session ' + nx.n + (nx.t ? ': ' + nx.t : '');
      document.getElementById('next-sub').textContent = nx.n <= FREE ? 'Free to watch' : 'Sign in to watch';
    } else {
      nextCard.href = 'index.html';
      document.getElementById('next-title').textContent = 'More sessions coming soon';
      document.getElementById('next-sub').textContent = 'Back to all courses';
    }
  }
  render();

  // Guests tapping a locked session: demo sign-in, then open it. Replace with your real sign-in flow.
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest('a[data-locked], #next-card');
    if (!a || !body.classList.contains('guest')) return;
    var href = a.getAttribute('href') || '';
    var m = href.match(/s=(\d+)/);
    if (m && parseInt(m[1], 10) > FREE) { setSigned(true); }
  });
})();
