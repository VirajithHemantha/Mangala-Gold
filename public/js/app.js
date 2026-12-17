(function () {
  'use strict';

  var C = window.INVITE;
  var root = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SLST = 'Asia/Colombo';

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* ---------------- Fill the page from config.js ---------------- */

  var binds = {
    brideTa: C.parents.brideTa, groomTa: C.parents.groomTa, venueTa: C.wedding.venueTa,
    brideFirst: C.couple.bride.first,
    groomFirst: C.couple.groom.first,
    brideParents: C.parents.bride,
    groomParents: C.parents.groom,
    venue: C.wedding.venue,
    place: C.wedding.place
  };
  $$('[data-bind]').forEach(function (el) { el.textContent = binds[el.dataset.bind]; });

  var start = new Date(C.wedding.start);
  var part = function (date, opts) {
    return new Intl.DateTimeFormat('en-LK', Object.assign({ timeZone: SLST }, opts)).format(date);
  };
  $('#dateDay').textContent = part(start, { weekday: 'long' });
  $('#dateNum').textContent = part(start, { day: 'numeric' });
  $('#dateMonth').textContent = part(start, { month: 'long' }) + ' ' + part(start, { year: 'numeric' });
  $('#dateTime').textContent = 'Muhurtham at ' + part(start, { hour: 'numeric', minute: '2-digit', hour12: true }).toUpperCase();
  function tamilDate(date, opts) {
    return new Intl.DateTimeFormat('ta-LK', Object.assign({ timeZone: SLST },opts)).format(date);
  }
  $('#dateTa').textContent = tamilDate(start, {dateStyle:'full'}) + ' · சுப முகூர்த்தம் ' + tamilDate(start, {hour:'numeric', minute:'2-digit', hour12:true});
  $('#map').href = C.wedding.map;
  document.title = C.couple.bride.first + ' & ' + C.couple.groom.first;

  var rites = $('#rites');
  C.ceremonies.forEach(function (c) {
    var li = document.createElement('li');
    li.className = 'rite';
    li.innerHTML = '<span class="spine" aria-hidden="true"><i></i><b></b></span><span class="node" aria-hidden="true"></span><div class="rite-body"></div>';
    [['rite-when', c.day + ', ' + c.time], ['tamil', c.whenTa], ['rite-title', c.title], ['tamil rite-ta', c.tamil], ['tamil detail-ta', c.detailTa], ['rite-place', c.place]].forEach(function (p) {
      var el = document.createElement('p');
      if (!p[1]) return;
      if (p[0].startsWith('tamil')) el.lang = 'ta';
      el.className = p[0];
      el.textContent = p[1];
      if (p[0] === 'rite-title') el.setAttribute('data-plain', '');
      $('.rite-body', li).appendChild(el);
    });
    rites.appendChild(li);
  });

  /* ---------------- Letters that arrive one at a time ---------------- */

  function split(el) {
    var text = el.textContent, i = 0;
    var sr = document.createElement('span');
    sr.className = 'sr';
    sr.textContent = text;
    var shown = document.createElement('span');
    shown.setAttribute('aria-hidden', 'true');
    text.split(' ').forEach(function (word, n) {
      if (n) shown.appendChild(document.createTextNode(' '));
      var w = document.createElement('span');
      w.className = 'w';
      Array.from(word).forEach(function (letter) {
        var c = document.createElement('span');
        c.className = 'ch';
        c.style.setProperty('--i', i++);
        c.textContent = letter;
        w.appendChild(c);
      });
      shown.appendChild(w);
    });
    el.textContent = '';
    el.appendChild(sr);
    el.appendChild(shown);
  }
  // Cinzel Decorative fuses pairs like HE and OO; separate letters keep them apart
  $$('[data-split], [data-plain], .hn').forEach(split);

  // Everything marked for it rises in as it reaches the screen
  (function () {
    var items = $$('.rv, [data-split], .tablet');
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    // Neighbours follow each other instead of arriving together
    $$('.sec').forEach(function (sec) {
      $$('.rv', sec).forEach(function (el, n) { el.style.setProperty('--d', Math.min(n, 6) * 90 + 'ms'); });
    });
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        seen.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
    items.forEach(function (el) { seen.observe(el); });
  })();

  /* ---------------- Geometry ---------------- */

  var hero = $('#hero'), temple = $('#temple'), idol = $('#idol');
  var NICHE_Y = 454;   // centre of the niche, in temple artwork pixels

  // How far the large idol sits from the niche while it is being drawn
  function layout() {
    var h = hero.getBoundingClientRect(), t = temple.getBoundingClientRect();
    var nicheY = t.top - h.top + NICHE_Y * (t.width / 944);
    root.style.setProperty('--dy', (h.height * 0.42 - nicheY) + 'px');
  }
  layout();
  window.addEventListener('resize', layout);

  /* ---------------- Temple bell ---------------- */

  var audio = null;
  function bell(volume) {
    if (!audio) return;
    var now = audio.currentTime;
    [[1, 1, 3.4], [2.01, 0.55, 2.4], [2.76, 0.4, 1.8], [5.4, 0.18, 1], [8.93, 0.08, 0.6]].forEach(function (p) {
      var osc = audio.createOscillator(), amp = audio.createGain();
      osc.frequency.value = 610 * p[0];
      amp.gain.setValueAtTime(0.0001, now);
      amp.gain.exponentialRampToValueAtTime(volume * p[1], now + 0.006);
      amp.gain.exponentialRampToValueAtTime(0.0001, now + p[2]);
      osc.connect(amp); amp.connect(audio.destination);
      osc.start(now); osc.stop(now + p[2] + 0.05);
    });
  }

  /* ---------------- Falling petals ---------------- */

  var petals = (function () {
    var canvas = $('#petals'), ctx = canvas.getContext('2d');
    var list = [], running = false, inView = true, dpr = 1, W = 0, H = 0;
    var colours = ['#fbf3e4', '#f6e7cf', '#f2c56b', '#e9a23b', '#a3233f'];

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
    }
    function add(x, y, burst) {
      var a = Math.random() * Math.PI * 2, v = burst ? 0.6 + Math.random() * 2 : 0;
      list.push({
        x: x, y: y,
        vx: Math.cos(a) * v, vy: burst ? Math.sin(a) * v - 1 : 0.4 + Math.random() * 0.5,
        r: 4 + Math.random() * 5, c: colours[(Math.random() * colours.length) | 0],
        spin: Math.random() * 6.28, ds: 0.02 + Math.random() * 0.05,
        sway: Math.random() * 6.28
      });
    }
    function frame() {
      if (!list.length || !inView) { running = false; return; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (var i = list.length - 1; i >= 0; i--) {
        var p = list[i];
        p.vy = Math.min(p.vy + 0.012, 1.25);
        p.vx *= 0.985;
        p.sway += 0.02; p.spin += p.ds;
        p.x += p.vx + Math.sin(p.sway) * 0.35;
        p.y += p.vy;
        if (p.y > H + 12) { list.splice(i, 1); continue; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.spin * 0.4);
        ctx.scale(Math.max(0.22, Math.abs(Math.cos(p.spin))), 1);
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.moveTo(0, -p.r);
        ctx.quadraticCurveTo(p.r * 0.85, 0, 0, p.r);
        ctx.quadraticCurveTo(-p.r * 0.85, 0, 0, -p.r);
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(frame);
    }
    function go() { if (!running) { running = true; requestAnimationFrame(frame); } }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        inView = e[0].isIntersecting;
        if (inView && list.length) go();
      }).observe(hero);
    }
    window.addEventListener('resize', size);
    return {
      shower: function (x, y) {
        if (reduced) return;
        size();
        for (var i = 0; i < 44; i++) add(x, y, true);
        for (var j = 0; j < 26; j++) add(Math.random() * W, -20 - Math.random() * H * 0.7, false);
        go();
      }
    };
  })();

  /* ---------------- The opening sequence ---------------- */

  var gate = $('#gate'), seal = $('#seal'), skipButton = $('#skip'), main = $('#main');
  var skipped = false, finished = false, wake = null;

  function stage(name) { root.dataset.stage = name; }
  function wait(ms) {
    return new Promise(function (resolve) {
      var id = setTimeout(done, ms);
      wake = done;
      function done() { clearTimeout(id); wake = null; resolve(); }
    });
  }

  function finish() {
    if (finished) return;
    finished = true;
    if (gate) { gate.remove(); gate = null; }
    stage('done');
    root.classList.add('landed');
    root.classList.remove('locked');
    $$('.hn').forEach(function (el) { el.classList.add('in'); });
    idol.style.willChange = 'auto';
  }

  function land() {
    var t = temple.getBoundingClientRect(), h = hero.getBoundingClientRect();
    petals.shower(t.width * 0.5, t.top - h.top + NICHE_Y * (t.width / 944));
    bell(0.16);
    finish();
    $('.hero-names').focus({ preventScroll: true });
  }

  function open() {
    if (seal.dataset.used) return;
    seal.dataset.used = '1';

    // Started inside the tap, so phones allow the bell
    var AC = window.AudioContext || window.webkitAudioContext;
    if (AC) { try { audio = new AC(); audio.resume(); } catch (e) { audio = null; } }

    if (reduced) { bell(0.12); finish(); return; }

    bell(0.09);
    stage('open');
    wait(2050)
      .then(function () {
        if (gate) { gate.remove(); gate = null; }
        if (skipped) return null;
        stage('trace');
        return wait(3250);
      })
      .then(function () {
        if (skipped) return null;
        stage('reveal');
        return wait(2600);
      })
      .then(function () {
        if (skipped) return null;
        stage('place');
        return wait(3900);
      })
      .then(function () { if (!skipped) land(); });
  }

  seal.addEventListener('click', open);
  // Tapping anywhere on the gate (the doors or the Tamil text under them) opens it
  gate.addEventListener('click', function (e) { if (e.target !== seal && !seal.contains(e.target)) open(); });
  // Go straight to the end with no transitions. Reading the style forces the
  // browser to apply the end state before transitions are switched back on.
  function jump() {
    skipped = true;
    root.classList.add('jump');
    finish();
    if (wake) wake();
    window.getComputedStyle(idol).transform;
    root.classList.remove('jump');
  }

  skipButton.addEventListener('click', function () {
    jump();
    $('.hero-names').focus({ preventScroll: true });
  });

  // A link straight to a section, such as #rsvp, skips the opening
  if (location.hash && $(location.hash)) {
    jump();
    requestAnimationFrame(function () { $(location.hash).scrollIntoView(); });
  }

  /* ---------------- The lotus opens with the scroll ---------------- */

  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var smooth = function (t) { return t * t * (3 - 2 * t); };

  var bloom = (function () {
    var sec = $('#bloom'), stage = $('#bloomStage'), lineEl = $('#bloomLine');
    if (reduced || !window.lotusArt) {
      sec.classList.add('still');
      return { update: function () {}, size: function () {} };
    }
    var root = $('#bloomCanvas');
    root.innerHTML = window.lotusArt;
    var petals = $$('svg > g', root);
    function size() {
      var box = stage.getBoundingClientRect();
      lineEl.style.setProperty('--lh', box.top - stage.parentNode.getBoundingClientRect().top + box.height * .23 + 'px');
    }
    function draw(t) {
      petals.forEach(function (petal, i) {
        var progress = smooth(clamp((t - i * .019) / .715, 0, 1));
        var angle = window.lotusAngles[i] * (.07 + .93 * progress);
        var scale = (i < 9 ? .96 : .67) * (.60 + .40 * progress);
        petal.setAttribute('transform', 'translate(300 331) rotate(' + angle + ') scale(' + scale + ')');
      });
    }
    function update(vh) {
      var r = sec.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh * 1.15) return;
      var travel = r.height - vh, start = vh * 0.62;
      var p = clamp((start - r.top) / (start + travel), 0, 1);
      lineEl.style.setProperty('--f', clamp(p / 0.2, 0, 1).toFixed(3));
      var t = clamp((p - 0.17) / 0.75, 0, 1);
      stage.style.setProperty('--g', t.toFixed(3));
      lineEl.style.setProperty('--lo', clamp(1 - t * 3.2, 0, 1).toFixed(3));
      draw(t);
    }
    size();
    return { update: update, size: size };
  })();

  /* ---------------- Motion tied to the scroll ---------------- */

  var backdrop = $('#backdrop'), ticking = false;
  var spines = $$('.spine').map(function (el) { return { el: el, li: el.parentNode, f: -1 }; });

  function scrollWork() {
    ticking = false;
    var vh = window.innerHeight;
    if (reduced) {
      spines.forEach(function (s) { s.el.style.setProperty('--f', 1); s.li.classList.add('on'); });
      return;
    }
    var y = window.scrollY;
    if (y < hero.offsetHeight) backdrop.style.transform = 'translateY(' + (y * 0.18).toFixed(1) + 'px)';

    // Each piece of the line fills as it passes two thirds of the way up the
    // screen. When it is full the next ceremony lights up.
    var mark = vh * 0.7;
    spines.forEach(function (s) {
      var r = s.el.getBoundingClientRect();
      var f = clamp((mark - r.top) / r.height, 0, 1);
      if (f === s.f) return;
      s.f = f;
      s.el.style.setProperty('--f', f.toFixed(3));
      s.el.classList.toggle('go', f > 0 && f < 1);
      s.li.classList.toggle('on', f >= 1);
    });
    bloom.update(vh);
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(scrollWork);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { bloom.size(); onScroll(); });
  onScroll();

  /* ---------------- Countdown ---------------- */

  var pad = function (n) { return n < 10 ? '0' + n : String(n); };
  function tick() {
    var left = start.getTime() - Date.now();
    if (left <= 0) {
      $('#ticks').hidden = true;
      $('#cdDone').hidden = false;
      return false;
    }
    var sec = Math.floor(left / 1000);
    $('#cdD').textContent = Math.floor(sec / 86400);
    $('#cdH').textContent = pad(Math.floor(sec % 86400 / 3600));
    $('#cdM').textContent = pad(Math.floor(sec % 3600 / 60));
    var s = $('#cdS');
    s.textContent = pad(sec % 60);
    if (!reduced && s.animate) s.animate([{ transform: 'translateY(-16%)', opacity: 0.35 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'ease-out' });
    return true;
  }
  if (tick()) {
    var clock = setInterval(function () { if (!tick()) clearInterval(clock); }, 1000);
  }

  /* ---------------- RSVP: no database, the reply goes out by WhatsApp ---------------- */

  (function () {
    var R = C.rsvp;
    var tablet = $('#tablet'), form = $('#rsvpForm'), done = $('#rsvpDone');
    var name = $('#rsvpName'), note = $('#rsvpNote'), yes = $('#rsvpYes');
    var error = $('#rsvpError'), guestsRow = $('#rsvpGuestsRow'), count = $('#rsvpCount');
    var less = $('#rsvpLess'), more = $('#rsvpMore'), reopen = $('#rsvpReopen');
    var maxGuests = Math.max(1, +R.maxGuests || 1), guests = 1;

    if (R.deadline) {
      var by = document.createElement('span');
      by.lang = 'ta';
      by.className = 'ta';
      by.textContent = tamilDate(new Date(R.deadline + 'T12:00:00+05:30'),{dateStyle:'long'}) + ' இற்குள் பதிலளிக்கவும்';
      $('#rsvpBy').textContent = 'Please reply by ' + part(new Date(R.deadline + 'T12:00:00+05:30'), { day: 'numeric', month: 'long', year: 'numeric' });
      $('#rsvpBy').prepend(by);
    } else {
      $('#rsvpBy').hidden = true;
    }

    function setGuests(n) {
      guests = Math.min(maxGuests, Math.max(1, n));
      count.textContent = guests;
      less.disabled = guests === 1;
      more.disabled = guests === maxGuests;
    }
    function showError(text, field) {
      error.textContent = text;
      error.hidden = false;
      if (field === name) name.setAttribute('aria-invalid', 'true');
      if (field) field.focus();
    }
    function clearError() {
      error.hidden = true;
      name.removeAttribute('aria-invalid');
    }
    function message(who, coming) {
      var lines = [
        'வணக்கம்! திருமண அழைப்பிற்கான பதில் / RSVP for ' + C.couple.bride.first + ' & ' + C.couple.groom.first + "'s wedding",
        'பெயர் / Name: ' + who,
        'பதில் / Reply: ' + (coming ? 'மகிழ்ச்சியுடன் கலந்துகொள்கிறேன் / I’ll be there' : 'வர இயலாது. மணமக்களுக்கு இனிய வாழ்த்துகள்! / I can’t attend. My warmest wishes to the couple!')
      ];
      if (coming) lines.push('மொத்தம் / Total attending: ' + guests);
      if (note.value.trim()) lines.push('குறிப்பு / Note: ' + note.value.trim());
      return lines.join('\n');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearError();
      var picked = $('input[name=attending]:checked', form);
      var who = name.value.trim();
      if (!who) return showError('பெயரை உள்ளிடவும். Enter your name.', name);
      if (!picked) return showError('உங்கள் பதிலைத் தெரிவுசெய்யவும். Please select a reply.', yes);

      var number = String(R.whatsapp || '').replace(/\D/g, '');
      var url = 'https://wa.me/' + number + '?text=' + encodeURIComponent(message(who, picked.value === 'yes'));
      reopen.href = url;
      $('#rsvpDoneText').textContent = number
        ? 'WhatsApp இல் அனுப்பவும். Tap Send in WhatsApp to confirm.'
        : 'WhatsApp இல் அழைப்பை அனுப்பியவரைத் தெரிவுசெய்து பதிலை அனுப்பவும். Choose the person who invited you in WhatsApp and tap Send.';
      form.hidden = true;
      done.hidden = false;
      tablet.classList.add('is-done');
      done.focus({ preventScroll: true });
      tablet.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
      reopen.click();   // a real link opens more reliably in phone in-app browsers
    });

    form.addEventListener('change', function (e) {
      if (e.target.name !== 'attending') return;
      guestsRow.hidden = !yes.checked || maxGuests === 1;
      if (!error.hidden) clearError();
    });
    name.addEventListener('input', function () { if (!error.hidden) clearError(); });
    less.addEventListener('click', function () { setGuests(guests - 1); });
    more.addEventListener('click', function () { setGuests(guests + 1); });
    $('#rsvpChange').addEventListener('click', function () {
      done.hidden = true;
      form.hidden = false;
      tablet.classList.remove('is-done');
      name.focus({ preventScroll: true });
    });
    setGuests(1);
  })();
})();
