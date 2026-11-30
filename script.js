/* ============================================================
   1. LANGUE + THEME + NAVIGATION
   ============================================================ */
(function () {
  var d = document, h = d.documentElement;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function setLang(l) {
    h.lang = l; set('lang', l);
    var langBtn = d.getElementById('lang');
    if (langBtn) langBtn.textContent = l === 'fr' ? 'EN' : 'FR';
    d.title = l === 'fr' ? 'Daouda Ba – Portfolio' : 'Daouda Ba – Portfolio (EN)';
  }
  function setTheme(t) {
    h.setAttribute('data-theme', t); set('theme', t);
  }

  setLang(get('lang') || ((navigator.language || 'fr').slice(0, 2) === 'fr' ? 'fr' : 'en'));
  setTheme(get('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

  var langBtn = d.getElementById('lang');
  if (langBtn) langBtn.onclick = function () { setLang(h.lang === 'fr' ? 'en' : 'fr'); };

  var themeBtn = d.getElementById('theme');
  if (themeBtn) themeBtn.onclick = function () {
    setTheme(h.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  };

  var nav = d.getElementById('nav'), b = d.getElementById('burger');
  if (b && nav) {
    b.onclick = function () {
      var o = nav.classList.toggle('open');
      b.setAttribute('aria-expanded', o);
    };
    nav.onclick = function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        b.setAttribute('aria-expanded', false);
      }
    };
  }

  var yr = d.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();

/* ============================================================
   2. LIGHTBOX GALERIE
   ============================================================ */
(function () {
  var d = document, h = d.documentElement;
  var lb = d.createElement('div');
  lb.className = 'lb';
  lb.hidden = true;
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Galerie / Gallery');
  lb.innerHTML =
    '<button class="lb-x" type="button" aria-label="Fermer / Close">×</button>' +
    '<button class="lb-p" type="button" aria-label="Précédent / Previous">‹</button>' +
    '<img alt="">' +
    '<button class="lb-n" type="button" aria-label="Suivant / Next">›</button>' +
    '<p></p>';
  d.body.appendChild(lb);

  var img = lb.querySelector('img');
  var cap = lb.querySelector('p');
  var items = [], i = 0, from = null;

  function show() {
    var b = items[i];
    img.src = b.getAttribute('data-src');
    var label = b.getAttribute('data-' + h.lang) || '';
    img.alt = label;
    cap.textContent = label + ' (' + (i + 1) + '/' + items.length + ')';
  }
  function open(b) {
    items = Array.prototype.slice.call(b.parentNode.children);
    i = items.indexOf(b);
    from = b;
    show();
    lb.hidden = false;
    d.body.style.overflow = 'hidden';
    lb.querySelector('.lb-x').focus();
  }
  function close() {
    lb.hidden = true;
    d.body.style.overflow = '';
    if (from) from.focus();
  }
  function go(n) {
    i = (i + n + items.length) % items.length;
    show();
  }

  d.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.gal button');
    if (b) open(b);
  });
  lb.onclick = function (e) {
    if (e.target === lb || e.target.classList.contains('lb-x')) close();
    else if (e.target.classList.contains('lb-p')) go(-1);
    else if (e.target.classList.contains('lb-n')) go(1);
  };
  d.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === 'ArrowRight') go(1);
  });
})();

/* ============================================================
   3. ANIMATIONS AU SCROLL (Apparition fluide)
   ============================================================ */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var reveals = document.querySelectorAll('.reveal');
    
    if (!('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('active'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(function (el) { observer.observe(el); });
  });
})();