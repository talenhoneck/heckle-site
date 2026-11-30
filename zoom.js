// Click a screenshot to see it full size. Esc or a click closes it.
(function () {
  var overlay = null;
  function close() {
    if (overlay) { overlay.remove(); overlay = null; }
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (overlay) { close(); return; }
    if (t && t.tagName === 'IMG' && t.classList.contains('shot')) {
      overlay = document.createElement('div');
      overlay.className = 'zoom-overlay';
      var big = document.createElement('img');
      big.src = t.src;
      big.alt = t.alt;
      overlay.appendChild(big);
      document.body.appendChild(overlay);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
  });
})();
