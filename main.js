/* =========================================================
   مدارس النبيل الأهلية — سكربت الواجهة
   وحدات مستقلة: القائمة، التمرير، التنقل النشط، الحركات،
   المعرض، الأخبار، النموذج، العودة للأعلى
   ========================================================= */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- السنة في التذييل ---------- */
  var yearEl = $('#year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* ---------- شريط التقدّم + تثبيت الهيدر + زر الأعلى ---------- */
  var header = $('#header'), prog = $('#progress'), topBtn = $('#top');
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) { header.classList.toggle('is-stuck', y > 8); }
    if (topBtn) { topBtn.classList.toggle('is-on', y > 600); }
    if (prog) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  /* ---------- قائمة الهاتف ---------- */
  var burger = $('#burger'), drawer = $('#drawer');
  function setDrawer(open) {
    if (!burger || !drawer) { return; }
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      setDrawer(burger.getAttribute('aria-expanded') !== 'true');
    });
    $$('a', drawer).forEach(function (a) {
      a.addEventListener('click', function () { setDrawer(false); });
    });
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer) { setDrawer(false); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawer(false);
        burger.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024) { setDrawer(false); }
    });
  }

  /* ---------- التنقل النشط ---------- */
  var navLinks = $$('.nav a, .drawer__p a[href^="#"]');
  var sections = $$('main section[id]');
  if ('IntersectionObserver' in window && sections.length) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) { return; }
        var id = '#' + en.target.id;
        navLinks.forEach(function (l) {
          l.classList.toggle('is-active', l.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { navObs.observe(s); });
  }

  /* ---------- حركات الظهور ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    var revObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { revObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- معرض الصور ---------- */
  var tiles = $$('.tile'), lb = $('#lb'), lbStage = $('#lbStage');
  var lbCap = $('#lbCap'), lbCount = $('#lbCount'), lbX = $('#lbX');
  var idx = 0, lastFocus = null;

  function renderSlide() {
    if (!tiles.length || !lbStage) { return; }
    var t = tiles[idx];
    var hue = t.style.getPropertyValue('--h') || '215';
    lbStage.style.setProperty('--h', hue);
    var img = t.querySelector('img');
    var old = lbStage.querySelector('img');
    if (old) { old.remove(); }
    if (img) {
      var clone = document.createElement('img');
      clone.src = img.currentSrc || img.src;
      clone.alt = img.alt || '';
      lbStage.insertBefore(clone, lbStage.firstChild);
    }
    if (lbCap) { lbCap.textContent = t.getAttribute('data-label') || ''; }
    if (lbCount) { lbCount.textContent = (idx + 1) + ' / ' + tiles.length; }
  }
  function openLB(i) {
    idx = i;
    lastFocus = document.activeElement;
    renderSlide();
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (lbX) { lbX.focus(); }
  }
  function closeLB() {
    lb.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocus) { lastFocus.focus(); }
  }
  function step(d) {
    idx = (idx + d + tiles.length) % tiles.length;
    renderSlide();
  }
  if (tiles.length && lb) {
    tiles.forEach(function (t, i) {
      t.addEventListener('click', function () { openLB(i); });
    });
    lbX.addEventListener('click', closeLB);
    $('#lbPrev').addEventListener('click', function () { step(-1); });
    $('#lbNext').addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) { closeLB(); } });

    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) { return; }
      if (e.key === 'Escape') { closeLB(); }
      else if (e.key === 'ArrowRight') { step(-1); }
      else if (e.key === 'ArrowLeft') { step(1); }
      else if (e.key === 'Tab') {
        var f = $$('button', lb);
        if (!f.length) { return; }
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    var startX = 0;
    lb.addEventListener('touchstart', function (e) {
      startX = e.changedTouches[0].clientX;
    }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) { step(dx > 0 ? -1 : 1); }
    }, { passive: true });
  }

  /* ---------- الأخبار ---------- */
  var NEWS = [
    {
      t: 'انطلاق العام الدراسي',
      d: 'خبر مدرسي',
      p: 'تنطلق الاستعدادات لبداية العام الدراسي عبر تهيئة الصفوف وتوزيع الطلاب وتنظيم الجدول الدراسي، بما يضمن انطلاقة هادئة ومنظّمة. ويُطلب من أولياء الأمور متابعة قنوات التواصل الرسمية للمدرسة لأي تحديثات تخص المواعيد والمتطلبات.'
    },
    {
      t: 'الأنشطة الصفية واللاصفية',
      d: 'نشاط',
      p: 'تُنفَّذ حزمة أنشطة صفية ولاصفية موجّهة لتنمية مهارات الطالب وإخراج طاقته في مسارات مفيدة: أعمال جماعية، ومشاركات ثقافية، وأنشطة رياضية. وتُعرض نتائج الأنشطة على مستوى المدرسة لتعزيز ثقة الطالب بعمله.'
    },
    {
      t: 'التواصل مع أولياء الأمور',
      d: 'شراكة',
      p: 'تعتبر المدرسة الأسرة شريكاً أساسياً؛ لذلك تُنظَّم قنوات تواصل منتظمة لمتابعة المستوى الدراسي والسلوك، ويُستقبل كل ولي أمر في أوقات محددة، ويُوثَّق الاتفاق على خطوات المتابعة بين الطرفين.'
    }
  ];
  var dlg = $('#dlg');
  $$('[data-news]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var n = NEWS[Number(btn.getAttribute('data-news'))];
      if (!n || !dlg) { return; }
      $('#dlgT').textContent = n.t;
      $('#dlgD').textContent = n.d;
      $('#dlgP').textContent = n.p;
      if (typeof dlg.showModal === 'function') { dlg.showModal(); }
      else { dlg.setAttribute('open', ''); }
    });
  });
  if (dlg) {
    $('#dlgX').addEventListener('click', function () {
      if (typeof dlg.close === 'function') { dlg.close(); }
      else { dlg.removeAttribute('open'); }
    });
  }

  /* ---------- نموذج الاستفسار ---------- */
  var form = $('#form'), stat = $('#fstat');
  function markError(el, isBad) {
    var field = el.closest('.field');
    if (field) { field.classList.toggle('has-err', isBad); }
    return isBad;
  }
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = $('#f-name'), p = $('#f-phone'), s = $('#f-stage'), m = $('#f-msg');
      var bad = false;
      bad = markError(n, n.value.trim().length < 3) || bad;
      bad = markError(p, !/^[0-9+\s-]{7,}$/.test(p.value.trim())) || bad;
      bad = markError(s, !s.value) || bad;
      bad = markError(m, m.value.trim().length < 10) || bad;

      stat.className = 'form__status is-on';
      if (bad) {
        stat.classList.add('no');
        stat.textContent = 'يرجى تصحيح الحقول المظلّلة قبل الإرسال.';
        var first = form.querySelector('.has-err input, .has-err select, .has-err textarea');
        if (first) { first.focus(); }
        return;
      }

      var text = 'استفسار من موقع مدارس النبيل الأهلية\n'
        + 'الاسم: ' + n.value.trim() + '\n'
        + 'الهاتف: ' + p.value.trim() + '\n'
        + 'المرحلة: ' + s.value + '\n'
        + 'الاستفسار: ' + m.value.trim();

      stat.classList.add('ok');
      stat.textContent = 'تم تجهيز رسالتك، وسيُفتح واتساب في نافذة جديدة.';
      window.open('https://wa.me/967781933339?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });

    $$('input, select, textarea', form).forEach(function (el) {
      el.addEventListener('input', function () {
        var f = el.closest('.field');
        if (f) { f.classList.remove('has-err'); }
      });
    });
  }
})();
