/* Sin dependencias. El vídeo de YouTube no se carga hasta que la persona pulsa reproducir. */
(function () {
  'use strict';
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.video-play');
    if (b) {
      var box = b.closest('.video');
      var id = box.getAttribute('data-yt');
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
      f.title = 'Videoclip: ' + (box.getAttribute('data-title') || '');
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.setAttribute('allowfullscreen', '');
      f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      box.innerHTML = '';
      box.appendChild(f);
      return;
    }
    var s = e.target.closest('[data-share]');
    if (s) {
      var data = { title: s.getAttribute('data-title'), url: s.getAttribute('data-url') || location.href };
      if (navigator.share) {
        navigator.share(data).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(data.url).then(function () {
          var l = s.querySelector('span');
          var old = l.textContent;
          l.textContent = 'Enlace copiado';
          setTimeout(function () { l.textContent = old; }, 1800);
        });
      }
    }
  });

  var fl = document.querySelector('[data-filter]');
  if (fl) {
    fl.hidden = false;
    var q = fl.querySelector('[data-q]');
    var list = document.querySelector('[data-list]');
    var items = Array.prototype.slice.call(list.children);
    var out = fl.querySelector('[data-count]');
    var tag = '';
    var norm = function (t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
    var apply = function () {
      var term = norm(q.value.trim());
      var n = 0;
      items.forEach(function (li) {
        var ok = (!term || norm(li.getAttribute('data-title')).indexOf(term) > -1) &&
                 (!tag || (' ' + li.getAttribute('data-tags') + ' ').indexOf(' ' + tag + ' ') > -1);
        li.hidden = !ok;
        if (ok) n++;
      });
      out.textContent = n + (n === 1 ? ' videoclip' : ' videoclips');
    };
    q.addEventListener('input', apply);
    fl.addEventListener('click', function (e) {
      var c = e.target.closest('[data-tag]');
      if (!c) return;
      tag = c.getAttribute('data-tag');
      fl.querySelectorAll('[data-tag]').forEach(function (x) { x.classList.toggle('is-on', x === c); });
      apply();
    });
    apply();
  }
})();
