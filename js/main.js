/* 俞强律师官网 · 交互脚本 */
(function () {
  var navIn = document.getElementById('navIn');
  var toggle = document.getElementById('navToggle');
  if (navIn && toggle) {
    toggle.addEventListener('click', function () {
      navIn.classList.toggle('open');
    });
    navIn.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { navIn.classList.remove('open'); }
    });
    document.addEventListener('click', function (e) {
      if (!navIn.contains(e.target) && !toggle.contains(e.target)) {
        navIn.classList.remove('open');
      }
    });
  }

  /* 锚点定位时留出吸顶导航的高度 */
  function offsetAnchor() {
    if (location.hash && location.hash.length > 1) {
      var el = document.querySelector(location.hash);
      if (el) { window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 72, behavior: 'auto' }); }
    }
  }
  window.addEventListener('hashchange', offsetAnchor);
  window.addEventListener('load', offsetAnchor);
})();
