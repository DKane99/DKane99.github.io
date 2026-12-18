/* DKane99 V7 */
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  /* theme: saved choice wins, otherwise follow system */
  var saved = null;
  try { saved = localStorage.getItem('dk-theme'); } catch (e) {}
  if (saved) root.dataset.theme = saved;
  else root.dataset.theme = 'light';

  var themeBtn = document.getElementById('themeBtn');
  function paintThemeBtn() { if (themeBtn) themeBtn.textContent = root.dataset.theme === 'light' ? '深色' : '浅色'; }
  paintThemeBtn();
  if (themeBtn) themeBtn.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('dk-theme', root.dataset.theme); } catch (e) {}
    paintThemeBtn();
  });

  /* mobile menu */
  var menuBtn = document.getElementById('menuBtn');
  var navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) menuBtn.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  /* reveal on scroll */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('show'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('show'); });
  }

  /* command palette */
  var command = document.getElementById('command');
  var search = document.getElementById('commandSearch');
  function openCommand() {
    if (!command) return;
    command.classList.add('open');
    if (search) { search.value = ''; filterCommands(''); setTimeout(function () { search.focus(); }, 30); }
  }
  function closeCommand() { if (command) command.classList.remove('open'); }
  window.openCommand = openCommand;
  var commandBtn = document.getElementById('commandBtn');
  if (commandBtn) commandBtn.addEventListener('click', openCommand);
  if (command) command.addEventListener('click', function (e) { if (e.target === command) closeCommand(); });
  document.addEventListener('keydown', function (e) {
    var typing = /INPUT|TEXTAREA/.test(document.activeElement && document.activeElement.tagName || '');
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCommand(); }
    else if (e.key === '/' && !typing) { e.preventDefault(); openCommand(); }
    else if (e.key === 'Escape') closeCommand();
  });
  function filterCommands(q) {
    document.querySelectorAll('.command-item').forEach(function (item) {
      item.style.display = item.textContent.toLowerCase().indexOf(q.toLowerCase()) > -1 ? '' : 'none';
    });
  }
  if (search) search.addEventListener('input', function () { filterCommands(search.value); });
  document.querySelectorAll('.command-item').forEach(function (item) {
    item.addEventListener('click', function () { window.location.href = item.dataset.go; });
  });

  /* snippet filter */
  document.querySelectorAll('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.dataset.filter;
      document.querySelectorAll('[data-tags]').forEach(function (card) {
        card.style.display = (f === 'all' || card.dataset.tags.split(' ').indexOf(f) > -1) ? '' : 'none';
      });
    });
  });

  /* copy code */
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var pre = btn.parentElement.querySelector('pre');
      if (!pre || !navigator.clipboard) return;
      navigator.clipboard.writeText(pre.textContent).then(function () {
        btn.textContent = '已复制';
        setTimeout(function () { btn.textContent = '复制'; }, 1200);
      });
    });
  });

  /* footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
