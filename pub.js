// 20/12/2026 : pubs en tête. Sur téléphone (écran étroit), la version verticale ; le bouton remet le son depuis le début.
(function () {
  var etroit = window.matchMedia('(max-width: 700px)').matches;
  document.querySelectorAll('video[data-large]').forEach(function (v) {
    if (etroit) { v.poster = v.dataset.hauteAffiche; v.src = v.dataset.haute; v.closest('.pub-tete').classList.add('haute'); }
    else { v.poster = v.dataset.largeAffiche; v.src = v.dataset.large; }
  });
  document.querySelectorAll('.son-pub').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.parentElement.querySelector('video');
      v.muted = false; v.loop = false; v.controls = true; v.currentTime = 0; v.play(); b.remove();
    });
  });
})();
