(function () {
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  var box = document.querySelector('.lightbox');
  if (box) {
    var img = box.querySelector('img');
    var cap = box.querySelector('p');
    var close = function () { box.classList.remove('open'); img.src = ''; };
    document.querySelectorAll('.gallery button[data-full]').forEach(function (b) {
      b.addEventListener('click', function () {
        img.src = b.getAttribute('data-full');
        var c = b.parentNode.querySelector('figcaption');
        img.alt = c ? c.textContent : '';
        cap.textContent = c ? c.textContent : '';
        box.classList.add('open');
        box.querySelector('button').focus();
      });
    });
    box.addEventListener('click', function (e) { if (e.target === box || e.target.tagName === 'BUTTON') close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }
})();
