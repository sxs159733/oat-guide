/* =========================================================
   四季食养记 · 燕麦专刊 — main.js
   ========================================================= */
(function () {
  'use strict';

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =====================================================
     1. Theme
     ===================================================== */
  const root = document.documentElement;
  const themeToggle = $('#themeToggle');
  const metaTheme = $('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#19130F' : '#FBF5E9');
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', theme === 'dark' ? '切换到浅色模式' : '切换到深色模式');
    }
  }
  applyTheme(root.getAttribute('data-theme') || 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('oat-theme', next); } catch (e) {}
    });
  }

  /* =====================================================
     2. Header, progress bar, back to top, mobile menu
     ===================================================== */
  const header = $('#siteHeader');
  const progressBar = $('#progressBar');
  const toTop = $('#toTop');
  let ticking = false;

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, (y / docH) * 100) : 0;
    if (progressBar) progressBar.style.width = pct + '%';
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (toTop) toTop.classList.toggle('is-visible', y > 700);
    spy();
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  const menuBtn = $('#menuBtn');
  const mobileMenu = $('#mobileMenu');
  function closeMenu() {
    if (!header) return;
    header.classList.remove('is-open');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  }
  if (menuBtn && header) {
    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const open = header.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    if (mobileMenu) {
      $$('a', mobileMenu).forEach(function (a) { a.addEventListener('click', closeMenu); });
    }
    document.addEventListener('click', function (e) {
      if (header.classList.contains('is-open') && !header.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* =====================================================
     3. Scroll spy
     ===================================================== */
  const navLinks = $$('.nav-link');
  const spySections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  function spy() {
    const pos = (window.scrollY || window.pageYOffset) + 140;
    let currentId = '';
    spySections.forEach(function (sec) {
      if (sec.offsetTop <= pos) currentId = sec.id;
    });
    navLinks.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('href') === '#' + currentId);
    });
  }

  /* =====================================================
     4. Reveal on scroll
     ===================================================== */
  const revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    // stagger siblings
    revealEls.forEach(function (el) {
      const parent = el.parentElement;
      if (!parent) return;
      const sibs = $$(':scope > [data-reveal]', parent);
      const idx = sibs.indexOf(el);
      if (idx > 0) el.style.transitionDelay = Math.min(idx, 5) * 70 + 'ms';
    });
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* =====================================================
     5. Section 01 — Four oat types
     ===================================================== */
  const TYPES = {
    mi: {
      name: '燕麦米',
      en: 'Oat Groats · 全粒燕麦',
      tag: '煮杂粮饭，选我呀',
      desc: '只脱去外壳、保留完整谷粒，麸皮、胚芽和胚乳都还在，是四种里加工程度最低、也最接近全谷物本味的一种。煮出来颗粒饱满，越嚼越香。',
      depth: 1,
      depthText: '① 整粒',
      process: '仅去壳，保留完整谷粒',
      texture: '扎实、有嚼劲、颗粒分明',
      time: '浸泡 2–4 小时；煮 40–50 分钟',
      soak: '慢，提前浸泡更易煮透',
      dishes: ['杂粮饭', '燕麦焖饭', '咸燕麦粥', '甜燕麦粥'],
      note: '当主食的「慢选手」，和大米同锅最省心。'
    },
    steelcut: {
      name: '钢切燕麦',
      en: 'Steel-cut Oats · 切段燕麦',
      tag: '喜欢有嚼劲的选我',
      desc: '把燕麦米切成 2–3 小段，不再压片。它比整粒容易入味，煮好之后却依然粒粒分明，是做咸燕麦粥、燕麦「烩饭」的好底子。',
      depth: 2,
      depthText: '② 切成小段',
      process: '燕麦米切成 2–3 段',
      texture: '颗粒感强、弹牙、麦香浓',
      time: '煮 20–30 分钟，需不时搅拌',
      soak: '较慢，提前浸泡可缩短煮时',
      dishes: ['咸燕麦粥', '菌菇芝士燕麦粥', '燕麦烩饭', '燕麦汤'],
      note: '想要「有嚼劲的粥」，选它就对了。'
    },
    rolled: {
      name: '传统燕麦片',
      en: 'Rolled Oats · Old-fashioned',
      tag: '煮粥做饼我都行',
      desc: '燕麦粒经蒸软后压成大而完整的片状。比整粒容易煮软，却还保留着片状口感，是最全能的一种：煮粥、做饼、烤燕麦、隔夜燕麦都在行。',
      depth: 3,
      depthText: '③ 蒸软压片',
      process: '蒸软后压成长而完整的片',
      texture: '软中带片感，粥体绵稠',
      time: '煮 5–10 分钟（可用牛奶）',
      soak: '较快，吸水后逐渐变软',
      dishes: ['牛奶燕麦粥', '香蕉燕麦煎饼', '烤燕麦', '隔夜燕麦'],
      note: '厨房里的「全能选手」，第一次买就选它。'
    },
    instant: {
      name: '即食燕麦片',
      en: 'Instant Oats · 预熟薄片',
      tag: '早上赶时间选我',
      desc: '压得更薄、切得更碎，并经过预熟处理，吸水很快。热水一冲、焖上几分钟，或者微波 1–2 分钟就能吃，口感绵软顺滑。',
      depth: 4,
      depthText: '④ 压薄预熟',
      process: '切碎、压薄，经预熟（蒸制）处理',
      texture: '绵软顺滑，吸水快',
      time: '冲泡 3–5 分钟；微波 1–2 分钟',
      soak: '很快，热水即可泡开',
      dishes: ['冲泡早餐', '酸奶燕麦杯', '快手早餐粥', '老人孩子早餐'],
      note: '赶时间时的「3 分钟选手」，认准「可冲泡」和纯燕麦配料。'
    }
  };

  const typeCards = $$('.type-card');
  const typeDetail = $('#typeDetail');
  const dEn = $('#dEn'), dName = $('#dName'), dTag = $('#dTag'), dDesc = $('#dDesc');
  const dDepthText = $('#dDepthText'), dDepthBars = $('#dDepthBars');
  const dProcess = $('#dProcess'), dTexture = $('#dTexture'), dTime = $('#dTime');
  const dSoak = $('#dSoak'), dDishes = $('#dDishes'), dNote = $('#dNote');

  function renderType(key, animate) {
    const t = TYPES[key];
    if (!t || !typeDetail) return;
    dEn.textContent = t.en;
    dName.textContent = t.name;
    dTag.textContent = t.tag;
    dDesc.textContent = t.desc;
    dDepthText.textContent = t.depthText;
    Array.from(dDepthBars.children).forEach(function (bar, i) {
      bar.classList.toggle('on', i < t.depth);
    });
    dProcess.textContent = t.process;
    dTexture.textContent = t.texture;
    dTime.textContent = t.time;
    dSoak.textContent = t.soak;
    dDishes.innerHTML = t.dishes.map(function (d) { return '<span>' + d + '</span>'; }).join('');
    dNote.textContent = t.note;

    if (animate && !reduceMotion) {
      typeDetail.classList.remove('is-swapping');
      void typeDetail.offsetWidth;
      typeDetail.classList.add('is-swapping');
    }
  }

  function selectType(card) {
    typeCards.forEach(function (c) {
      const on = c === card;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-selected', on ? 'true' : 'false');
      c.tabIndex = on ? 0 : -1;
    });
    renderType(card.getAttribute('data-type'), true);
  }

  typeCards.forEach(function (card, i) {
    card.tabIndex = i === 0 ? 0 : -1;
    card.addEventListener('click', function () { selectType(card); });
    card.addEventListener('keydown', function (e) {
      let next = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % typeCards.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + typeCards.length) % typeCards.length;
      if (next >= 0) {
        e.preventDefault();
        typeCards[next].focus();
        selectType(typeCards[next]);
      }
    });
  });

  /* =====================================================
     6. Quiz
     ===================================================== */
  const QUESTIONS = [
    {
      q: '你平时最想怎么吃燕麦？',
      opts: [
        { t: '煮一锅杂粮饭，当正经主食', s: { mi: 3, rolled: 1 } },
        { t: '煮一碗热乎乎的燕麦粥', s: { rolled: 2, steelcut: 2 } },
        { t: '三分钟搞定，冲一杯就走', s: { instant: 3, rolled: 1 } }
      ]
    },
    {
      q: '你更喜欢哪种口感？',
      opts: [
        { t: '扎实有嚼劲，粒粒分明', s: { steelcut: 3, mi: 2 } },
        { t: '软软的，但还带点片感', s: { rolled: 3, instant: 1 } },
        { t: '绵软顺滑就好', s: { instant: 3, rolled: 1 } }
      ]
    },
    {
      q: '早上你通常有多少时间？',
      opts: [
        { t: '20 分钟以上，不着急', s: { mi: 2, steelcut: 3 } },
        { t: '5–10 分钟，刚刚好', s: { rolled: 3, steelcut: 1 } },
        { t: '3 分钟以内，越快越好', s: { instant: 4 } }
      ]
    }
  ];

  const RESULTS = {
    mi: {
      name: '燕麦米',
      img: 'assets/img/oat-mi.webp',
      why: '你愿意把燕麦当成一顿正经主食，也在意扎实的咀嚼感——保留完整谷粒的燕麦米最对味。它需要多花一点时间，但煮出来的饭粒饱满、麦香最足。',
      tips: '和大米按 1 : 3 同煮，提前泡 2 小时；一次多煮一些分装冷冻，吃前复热，工作日也能吃上杂粮饭。'
    },
    steelcut: {
      name: '钢切燕麦',
      img: 'assets/img/oat-steelcut.webp',
      why: '你愿意为口感多等二十分钟。钢切燕麦煮后颗粒分明、弹牙有嚼劲，是做咸燕麦粥的绝佳底子，也适合周末慢慢煮一锅。',
      tips: '1 : 3 的水比，小火煮 20–30 分钟并不时搅拌；加一撮盐，再配上蘑菇和鸡蛋，就是一碗咸香主食。'
    },
    rolled: {
      name: '传统燕麦片',
      img: 'assets/img/oat-rolled.webp',
      why: '你最看重「什么都能做」。传统燕麦片煮粥、做饼、烤燕麦、隔夜燕麦都在行，软中带片感，是最不容易买错、也最耐吃的一种。',
      tips: '牛奶 1 : 3 小火煮 5 分钟就是一碗牛奶燕麦粥；想换口味，压碎后拌鸡蛋和香蕉泥，平底锅煎成燕麦饼。'
    },
    instant: {
      name: '即食燕麦片',
      img: 'assets/img/oat-instant.webp',
      why: '你的早晨讲究效率。即食燕麦片热水一冲、焖 3–5 分钟就能吃，口感绵软，也最容易搭配酸奶和水果带着走。',
      tips: '选配料表只有「燕麦」、包装标明「可冲泡」的纯即食燕麦片；加一勺坚果碎或半根香蕉，饱腹感更久。'
    }
  };
  const RESULT_ORDER = ['rolled', 'instant', 'steelcut', 'mi'];

  const quizBody = $('#quizBody');
  const quizResult = $('#quizResult');
  const quizQ = $('#quizQ');
  const quizOptions = $('#quizOptions');
  const quizStep = $('#quizStep');
  const quizDots = $('#quizDots');
  const quizRestart = $('#quizRestart');
  const qrImg = $('#qrImg'), qrName = $('#qrName'), qrWhy = $('#qrWhy'), qrTips = $('#qrTips'), qrLink = $('#qrLink');

  let qIndex = 0;
  let scores = { mi: 0, steelcut: 0, rolled: 0, instant: 0 };
  let quizLocked = false;

  function renderQuestion() {
    if (!quizQ) return;
    const item = QUESTIONS[qIndex];
    quizQ.textContent = item.q;
    quizStep.textContent = '第 ' + (qIndex + 1) + ' / ' + QUESTIONS.length + ' 题';
    Array.from(quizDots.children).forEach(function (dot, i) {
      dot.classList.toggle('on', i === qIndex);
      dot.classList.toggle('done', i < qIndex);
    });
    quizOptions.innerHTML = '';
    item.opts.forEach(function (opt, i) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.innerHTML = '<span class="opt-key">' + 'ABC'.charAt(i) + '</span><span>' + opt.t + '</span>';
      btn.addEventListener('click', function () {
        if (quizLocked) return;
        quizLocked = true;
        btn.classList.add('is-picked');
        Object.keys(opt.s).forEach(function (k) { scores[k] += opt.s[k]; });
        window.setTimeout(function () {
          quizLocked = false;
          qIndex += 1;
          if (qIndex < QUESTIONS.length) {
            renderQuestion();
          } else {
            showResult();
          }
        }, 260);
      });
      quizOptions.appendChild(btn);
    });
  }

  function showResult() {
    let best = RESULT_ORDER[0];
    RESULT_ORDER.forEach(function (k) {
      if (scores[k] > scores[best]) best = k;
    });
    const r = RESULTS[best];
    qrImg.src = r.img;
    qrImg.alt = r.name;
    qrName.textContent = r.name;
    qrWhy.textContent = r.why;
    qrTips.textContent = r.tips;
    if (qrLink) qrLink.setAttribute('href', '#cook');
    quizBody.hidden = true;
    quizResult.hidden = false;
  }

  function resetQuiz() {
    qIndex = 0;
    scores = { mi: 0, steelcut: 0, rolled: 0, instant: 0 };
    quizLocked = false;
    quizResult.hidden = true;
    quizBody.hidden = false;
    renderQuestion();
  }

  if (quizBody && quizOptions) {
    renderQuestion();
    if (quizRestart) quizRestart.addEventListener('click', resetQuiz);
  }

  /* =====================================================
     7. Nutrition facts panel
     ===================================================== */
  const FACTS = {
    100: { energy: 377, protein: 15, fat: 7, carbs: 62, fiber: 10, beta: 4 },
    40: { energy: 151, protein: 6, fat: 2.8, carbs: 24.8, fiber: 4, beta: 1.6 }
  };
  const segBtns = $$('.seg-btn');
  const barRows = $$('#bars .bar-row');

  function fmt(v) {
    return Number.isInteger(v) ? String(v) : v.toFixed(1);
  }

  function setServing(serving) {
    const data = FACTS[serving];
    if (!data) return;
    segBtns.forEach(function (b) {
      const on = b.getAttribute('data-serving') === String(serving);
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    barRows.forEach(function (row, i) {
      const key = row.getAttribute('data-key');
      const max = parseFloat(row.getAttribute('data-max'));
      const val = data[key];
      const fill = $('.bar-track i', row);
      const num = $('.bar-val b', row);
      const pct = Math.max(4, Math.min(100, (val / max) * 100));
      if (fill) {
        if (reduceMotion) {
          fill.style.setProperty('--w', pct + '%');
        } else {
          fill.style.setProperty('--w', '0%');
          window.setTimeout(function () { fill.style.setProperty('--w', pct + '%'); }, 40 + i * 50);
        }
      }
      if (num) num.textContent = fmt(val);
    });
  }

  segBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setServing(btn.getAttribute('data-serving'));
    });
  });

  /* =====================================================
     8. Section 03 — Cook ladder
     ===================================================== */
  const COOK = [
    {
      name: '燕麦米',
      depth: '加工程度 ① · 整粒',
      img: 'assets/img/spoon-1.webp',
      alt: '木勺里的燕麦米',
      modes: [{ label: '泡', note: '不适用', on: false }, { label: '煮', note: '40–50 分钟', on: true }],
      desc: '保留完整谷粒，口感扎实，通常需要煮得久一些。煮饭时和大米一起下锅；想煮粥，提前浸泡会让谷粒更容易开花。',
      time: '浸泡 2–4 小时；煮 40–50 分钟',
      ratio: '煮饭 1 : 1.5–2 ｜ 煮粥 1 : 6–8',
      texture: '颗粒饱满、扎实有嚼劲',
      best: '杂粮饭、燕麦焖饭',
      tip: '和大米按 1 : 3 左右同煮，淘洗后先泡 2 小时，煮出来软糯不夹生。'
    },
    {
      name: '钢切燕麦',
      depth: '加工程度 ② · 切成小段',
      img: 'assets/img/spoon-2.webp',
      alt: '木勺里的钢切燕麦',
      modes: [{ label: '泡', note: '不能只泡', on: false }, { label: '煮', note: '20–30 分钟', on: true }],
      desc: '燕麦米被切成 2–3 小段，不再压片。它入味更快，煮成粥依然粒粒分明，是最有「嚼头」的一种，拿来做咸粥尤其出彩。',
      time: '煮 20–30 分钟（浸泡可缩短）',
      ratio: '1 : 3–4',
      texture: '颗粒感强、弹牙、麦香浓',
      best: '咸燕麦粥、菌菇芝士燕麦粥',
      tip: '小火煮并不时搅拌防粘底；加一撮盐，咸口更出彩。'
    },
    {
      name: '传统燕麦片',
      depth: '加工程度 ③ · 蒸软压片',
      img: 'assets/img/spoon-3.webp',
      alt: '木勺里的传统燕麦片',
      modes: [{ label: '泡', note: '可做隔夜', on: true }, { label: '煮', note: '5–10 分钟', on: true }],
      desc: '燕麦粒经蒸软后压成大而完整的片。比整粒容易煮软，却仍保留片状口感，煮粥、做饼、烤燕麦都合适，是最全能的一种。',
      time: '煮 5–10 分钟',
      ratio: '1 : 2–3（牛奶或水）',
      texture: '软中带片感、粥体绵稠',
      best: '牛奶燕麦粥、香蕉燕麦饼、隔夜燕麦',
      tip: '水开后再下燕麦，小火 5 分钟并搅拌；做煎饼时压碎拌入鸡蛋和香蕉泥。'
    },
    {
      name: '即食燕麦片',
      depth: '加工程度 ④ · 压薄预熟',
      img: 'assets/img/spoon-4.webp',
      alt: '木勺里的即食燕麦片',
      modes: [{ label: '泡', note: '3–5 分钟', on: true }, { label: '煮', note: '微波 1–2 分钟', on: true }],
      desc: '压得更薄、切得更碎，并经过预熟处理，吸水很快。热水一冲、焖上几分钟就能吃，口感绵软，早上最省事。',
      time: '沸水冲泡 3–5 分钟；微波 1–2 分钟',
      ratio: '1 : 2–2.5',
      texture: '绵软顺滑、吸水快',
      best: '冲泡早餐、酸奶燕麦杯',
      tip: '选包装标明「可冲泡」、配料只有燕麦的纯即食燕麦片；别焖太久，口感会过烂。'
    }
  ];

  const railStops = $$('.rail-stop');
  const railFill = $('#railFill');
  const cookPanel = $('#cookPanel');
  const cookPhoto = $('.cook-photo');
  const cookInfo = $('.cook-info');
  const cookImg = $('#cookImg'), cookDepth = $('#cookDepth'), cookName = $('#cookName');
  const cookModes = $('#cookModes'), cookDesc = $('#cookDesc'), cookTime = $('#cookTime');
  const cookRatio = $('#cookRatio'), cookTexture = $('#cookTexture'), cookBest = $('#cookBest'), cookTip = $('#cookTip');

  function renderCook(idx, animate) {
    const c = COOK[idx];
    if (!c) return;
    railStops.forEach(function (stop, i) {
      stop.classList.toggle('is-active', i === idx);
      stop.classList.toggle('is-done', i < idx);
      stop.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
    });
    if (railFill) railFill.style.width = (idx / (COOK.length - 1)) * 100 + '%';

    cookImg.src = c.img;
    cookImg.alt = c.alt;
    cookDepth.textContent = c.depth;
    cookName.textContent = c.name;
    cookModes.innerHTML = c.modes.map(function (m) {
      return '<span class="mode ' + (m.on ? 'mode--on' : 'mode--off') + '">' + m.label + '<b>' + m.note + '</b></span>';
    }).join('');
    cookDesc.textContent = c.desc;
    cookTime.textContent = c.time;
    cookRatio.textContent = c.ratio;
    cookTexture.textContent = c.texture;
    cookBest.textContent = c.best;
    cookTip.textContent = c.tip;

    if (animate && !reduceMotion) {
      cookInfo.classList.remove('is-swapping');
      cookPhoto.classList.remove('is-swapping');
      void cookInfo.offsetWidth;
      cookInfo.classList.add('is-swapping');
      cookPhoto.classList.add('is-swapping');
    }
  }

  railStops.forEach(function (stop, i) {
    stop.addEventListener('click', function () { renderCook(i, true); });
  });
  if (cookPanel) renderCook(0, false);

  /* =====================================================
     9. FAQ accordion
     ===================================================== */
  const faqItems = $$('.faq-item');
  faqItems.forEach(function (item) {
    const btn = $('.faq-q', item);
    const ans = $('.faq-a', item);
    if (!btn || !ans) return;
    btn.addEventListener('click', function () {
      const isOpen = item.classList.contains('is-open');
      const list = item.parentElement;
      // close siblings for a tidy accordion
      $$('.faq-item.is-open', list).forEach(function (other) {
        if (other !== item) {
          other.classList.remove('is-open');
          const ob = $('.faq-q', other);
          if (ob) ob.setAttribute('aria-expanded', 'false');
        }
      });
      item.classList.toggle('is-open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* =====================================================
     10. Section 05 — Label reading game
     ===================================================== */
  const packs = $$('.pack');
  const lgFeedback = $('#lgFeedback');
  const lgReset = $('#lgReset');
  const LG = {
    a: {
      good: true,
      title: '选得对！这就是纯燕麦片',
      verdict: '配料只有「燕麦」——纯燕麦片，稳了。',
      feedback: 'A 的配料表里只有「燕麦」两个字，没有额外的糖、油和香精，这就是我们要找的<b>纯燕麦片</b>。煮粥、做饼、烤燕麦，都靠它。'
    },
    b: {
      good: false,
      title: '再想想～这款不是纯燕麦片',
      verdict: '小麦粉、白砂糖排在最前，还有植脂末和香精。',
      feedback: 'B 的配料里排在最前面的是<b>小麦粉和白砂糖</b>，后面还有植脂末、麦芽糊精、食用香精——它更像一款冲调麦片饮品，燕麦可能只是配角。'
    }
  };
  let lgDone = false;

  packs.forEach(function (pack) {
    pack.addEventListener('click', function () {
      if (lgDone) return;
      lgDone = true;
      const key = pack.getAttribute('data-pack');
      const info = LG[key];
      packs.forEach(function (p) {
        const k = p.getAttribute('data-pack');
        const isPicked = p === pack;
        p.classList.add('is-answered');
        p.setAttribute('aria-pressed', isPicked ? 'true' : 'false');
        if (p.getAttribute('data-pack') === 'a') p.classList.add('is-correct');
        if (p.getAttribute('data-pack') === 'b') p.classList.add('is-wrong');
        const verdict = $('[data-verdict]', p);
        if (verdict) verdict.textContent = LG[k].verdict;
        if (!isPicked) p.classList.add('is-dimmed');
      });
      if (!info.good) {
        pack.classList.remove('is-dimmed');
        pack.classList.add('shake');
        window.setTimeout(function () { pack.classList.remove('shake'); }, 500);
      }
      if (lgFeedback) {
        lgFeedback.hidden = false;
        lgFeedback.classList.toggle('is-bad', !info.good);
        lgFeedback.innerHTML = '<p class="fb-title"><i>' + (info.good ? '✓' : '!') + '</i>' + info.title + '</p><p>' + info.feedback + '</p>';
      }
      if (lgReset) lgReset.hidden = false;
    });
  });

  if (lgReset) {
    lgReset.addEventListener('click', function () {
      lgDone = false;
      packs.forEach(function (p) {
        p.classList.remove('is-answered', 'is-correct', 'is-wrong', 'is-dimmed', 'shake');
        p.setAttribute('aria-pressed', 'false');
        const verdict = $('[data-verdict]', p);
        if (verdict) verdict.textContent = '';
      });
      if (lgFeedback) { lgFeedback.hidden = true; lgFeedback.innerHTML = ''; }
      lgReset.hidden = true;
    });
  }

  /* =====================================================
     11. Section 06 — Bowl builder
     ===================================================== */
  const BOWL = {
    base: {
      rolled: { name: '传统燕麦片', suffix: '燕麦粥', kcal: 150, pro: 6, fiber: 4, how: '取 40 g 传统燕麦片，加约 200 ml 牛奶或水，小火煮 5 分钟至绵稠' },
      instant: { name: '即食燕麦片', suffix: '冲泡燕麦', kcal: 148, pro: 5.5, fiber: 3.8, how: '取 40 g 即食燕麦片，冲入约 200 ml 沸水，焖 3–5 分钟' },
      overnight: { name: '隔夜燕麦', suffix: '隔夜燕麦', kcal: 150, pro: 6, fiber: 4, how: '取 40 g 传统燕麦片，加约 150 ml 牛奶或酸奶拌匀，密封冷藏一夜' }
    },
    protein: {
      yogurt: { name: '无糖酸奶', suffix: '酸奶', amount: '无糖酸奶 100 g', kcal: 70, pro: 4, fiber: 0, how: '拌入无糖酸奶 100 g' },
      milk: { name: '纯牛奶', suffix: '牛奶', amount: '纯牛奶 200 ml', kcal: 120, pro: 6.6, fiber: 0, how: '倒入纯牛奶 200 ml' },
      soy: { name: '无糖豆浆', suffix: '豆浆', amount: '无糖豆浆 250 ml', kcal: 80, pro: 7, fiber: 1.5, how: '倒入无糖豆浆 250 ml' },
      egg: { name: '水煮蛋', suffix: '鸡蛋', amount: '水煮蛋 1 个', kcal: 70, pro: 6, fiber: 0, how: '配一个水煮蛋，对半切开摆上' }
    },
    fruit: {
      strawberry: { name: '草莓', amount: '草莓 80 g（约 5 颗）', kcal: 32, pro: 0.6, fiber: 1.6, how: '草莓 80 g 切片' },
      blueberry: { name: '蓝莓', amount: '蓝莓 50 g', kcal: 29, pro: 0.4, fiber: 1.2, how: '蓝莓 50 g 洗净' },
      banana: { name: '香蕉', amount: '香蕉半根（约 60 g）', kcal: 55, pro: 0.7, fiber: 1.2, how: '香蕉半根切片' },
      apple: { name: '苹果', amount: '苹果半个（约 80 g）', kcal: 42, pro: 0.2, fiber: 1.9, how: '苹果半个切丁' },
      none: { name: '', amount: '', kcal: 0, pro: 0, fiber: 0, how: '' }
    },
    nut: {
      walnut: { name: '核桃', amount: '核桃仁 10 g', kcal: 65, pro: 1.5, fiber: 0.7, how: '核桃仁 10 g 掰碎' },
      almond: { name: '杏仁', amount: '杏仁 10 g（约 8 粒）', kcal: 58, pro: 2.1, fiber: 1.2, how: '杏仁 10 g' },
      chia: { name: '奇亚籽', amount: '奇亚籽 5 g（约 1 小勺）', kcal: 24, pro: 0.8, fiber: 1.7, how: '奇亚籽 5 g' },
      flax: { name: '亚麻籽', amount: '亚麻籽粉 5 g', kcal: 27, pro: 0.9, fiber: 1.4, how: '亚麻籽粉 5 g' },
      none: { name: '', amount: '', kcal: 0, pro: 0, fiber: 0, how: '' }
    },
    sweet: {
      none: { name: '', suffix: '', kcal: 0, how: '不加糖，吃原味' },
      honey: { name: '蜂蜜', suffix: '蜂蜜', kcal: 15, how: '淋上蜂蜜 5 g（约 1 小勺）' },
      maple: { name: '枫糖', suffix: '枫糖', kcal: 13, how: '淋上枫糖 5 g（约 1 小勺）' }
    }
  };

  const state = { base: 'rolled', protein: 'yogurt', fruit: 'strawberry', nut: 'walnut', sweet: 'none' };
  const bowlName = $('#bowlName');
  const covEls = $$('.cov');
  const covMsg = $('#covMsg');
  const statKcal = $('#statKcal'), statPro = $('#statPro'), statFiber = $('#statFiber');
  const bowlSteps = $('#bowlSteps');

  const displayed = { kcal: 0, pro: 0, fiber: 0 };

  function animateNum(el, to, decimals) {
    if (!el) return;
    const from = 0;
    if (reduceMotion) {
      el.textContent = decimals ? to.toFixed(decimals) : Math.round(to);
      return;
    }
    const start = performance.now();
    const dur = 520;
    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = from + (to - from) * eased;
      el.textContent = decimals ? v.toFixed(decimals) : Math.round(v);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function renderBowl(animateStats) {
    const base = BOWL.base[state.base];
    const protein = BOWL.protein[state.protein];
    const fruit = BOWL.fruit[state.fruit];
    const nut = BOWL.nut[state.nut];
    const sweet = BOWL.sweet[state.sweet];

    // name
    const prefix = [fruit.name, nut.name].filter(Boolean).join('') || '原味';
    bowlName.textContent = prefix + ' · ' + protein.suffix + base.suffix;

    // coverage
    const hasFruit = state.fruit !== 'none';
    const hasNut = state.nut !== 'none';
    const covMap = { grain: true, protein: true, fruit: hasFruit, nut: hasNut };
    covEls.forEach(function (el) {
      el.classList.toggle('is-on', !!covMap[el.getAttribute('data-cov')]);
    });
    const count = Object.keys(covMap).filter(function (k) { return covMap[k]; }).length;
    if (covMsg) {
      if (count === 4) covMsg.textContent = '四类食物已凑齐，这一碗搭配得很完整。';
      else if (count === 3) covMsg.textContent = !hasFruit ? '差一类水果——加几颗莓果或半根香蕉，就凑齐四类了。' : '差一类坚果种子——撒一小把核桃或奇亚籽，就凑齐四类了。';
      else covMsg.textContent = '再加一类水果和一类坚果种子，就是完整的一碗四类食物。';
    }

    // stats
    const kcal = Math.round(base.kcal + protein.kcal + fruit.kcal + nut.kcal + sweet.kcal);
    const pro = base.pro + protein.pro + fruit.pro + nut.pro;
    const fiber = base.fiber + protein.fiber + fruit.fiber + nut.fiber;
    animateNum(statKcal, kcal, 0);
    animateNum(statPro, pro, 1);
    animateNum(statFiber, fiber, 1);

    // steps
    let proteinHow = protein.how;
    if (state.base === 'overnight') {
      if (state.protein === 'milk') proteinHow = '第二天取出，再倒入纯牛奶 200 ml 调开至喜欢的稠度';
      else if (state.protein === 'soy') proteinHow = '第二天取出，倒入无糖豆浆 250 ml 拌匀';
      else if (state.protein === 'yogurt') proteinHow = '第二天取出，拌入无糖酸奶 100 g';
    }
    const steps = [base.how + '。', proteinHow + '。'];
    const toppings = [];
    if (fruit.how) toppings.push(fruit.how);
    if (nut.how) toppings.push(nut.how);
    let third = '';
    if (toppings.length) {
      third = toppings.join('、') + '，' + sweet.how + '。';
    } else {
      third = sweet.how + '，原味也很好。';
    }
    steps.push(third);
    if (bowlSteps) {
      bowlSteps.innerHTML = steps.map(function (s) { return '<li class="is-new">' + s + '</li>'; }).join('');
    }
  }

  $$('.builder .chips').forEach(function (group) {
    const key = group.getAttribute('data-group');
    $$('.chip', group).forEach(function (chip) {
      chip.addEventListener('click', function () {
        const val = chip.getAttribute('data-val');
        if (state[key] === val) return;
        state[key] = val;
        $$('.chip', group).forEach(function (c) {
          const on = c === chip;
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        renderBowl(true);
      });
    });
  });
  if (bowlSteps) renderBowl(false);

  /* =====================================================
     12. Section 07 — Poster lightbox
     ===================================================== */
  const POSTERS = [
    { src: 'assets/img/poster-1.webp', alt: '长图一：燕麦到底怎么选，四种燕麦的区别', cap: '01 / 燕麦到底怎么选？', file: '四季食养记-燕麦长图01-怎么选.webp' },
    { src: 'assets/img/poster-2.webp', alt: '长图二：小小燕麦，藏着哪些营养', cap: '02 / 小小燕麦，藏着哪些营养？', file: '四季食养记-燕麦长图02-营养.webp' },
    { src: 'assets/img/poster-3.webp', alt: '长图三：同样是燕麦，为什么有的泡有的煮', cap: '03 / 为什么有的泡、有的煮？', file: '四季食养记-燕麦长图03-泡与煮.webp' },
    { src: 'assets/img/poster-4.webp', alt: '长图四：吃燕麦常见的四个疑问', cap: '04 / 吃燕麦常见的 4 个疑问', file: '四季食养记-燕麦长图04-疑问.webp' }
  ];
  const lightbox = $('#lightbox');
  const lbImg = $('#lbImg'), lbCap = $('#lbCap'), lbDownload = $('#lbDownload');
  const lbClose = $('#lbClose'), lbPrev = $('#lbPrev'), lbNext = $('#lbNext');
  let lbIndex = 0;
  let lastFocus = null;

  function renderLightbox() {
    const p = POSTERS[lbIndex];
    lbImg.src = p.src;
    lbImg.alt = p.alt;
    lbCap.textContent = p.cap;
    lbDownload.setAttribute('href', p.src);
    lbDownload.setAttribute('download', p.file);
    // restart zoom animation
    const fig = lbImg.parentElement;
    if (fig && !reduceMotion) {
      fig.style.animation = 'none';
      void fig.offsetWidth;
      fig.style.animation = '';
    }
  }
  function openLightbox(i) {
    if (!lightbox) return;
    lastFocus = document.activeElement;
    lbIndex = (i + POSTERS.length) % POSTERS.length;
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }
  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function stepLightbox(dir) {
    lbIndex = (lbIndex + dir + POSTERS.length) % POSTERS.length;
    renderLightbox();
  }

  $$('.poster').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openLightbox(parseInt(btn.getAttribute('data-poster'), 10) || 0);
    });
  });
  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', function () { stepLightbox(-1); });
  if (lbNext) lbNext.addEventListener('click', function () { stepLightbox(1); });
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  /* =====================================================
     13. Smooth anchor offset (in case scroll-padding unsupported)
     ===================================================== */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const headerH = (header ? header.offsetHeight : 72);
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 14;
      window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? 'auto' : 'smooth' });
      if (history.pushState) history.pushState(null, '', id);
    });
  });

  /* init */
  onScroll();
})();
