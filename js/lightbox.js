/* ============================================================
   LIGHTBOX MODAL — ENTRY-SCOPED NAVIGATION
   ============================================================ */
(function () {
  var backdrop = document.getElementById('visual-lightbox');
  if (!backdrop) return;

  var imgEl = document.getElementById('lightbox-img');
  var titleEl = document.getElementById('lightbox-title');
  var indexEl = document.getElementById('lightbox-index');
  var btnPrev = document.getElementById('lightbox-prev');
  var btnNext = document.getElementById('lightbox-next');
  var btnClose = document.getElementById('lightbox-close');

  var currentIndex = 0;
  var currentCards = [];

  // Collect only visible cards from the same entry (respects active filter)
  function getVisibleCardsInEntry(entryId) {
    var all = Array.prototype.slice.call(
      document.querySelectorAll('.archive-card[data-entry="' + entryId + '"]')
    );
    return all.filter(function (c) { return c.offsetParent !== null; });
  }

  function setImageFromCard(card) {
    imgEl.src = card.getAttribute('data-src') || '';
    titleEl.textContent = card.getAttribute('data-title') || '';
  }

  function updateIndexText() {
    var total = currentCards.length;
    var frm = String(currentIndex + 1).padStart(2, '0');
    indexEl.textContent = 'FRM ' + frm + ' OF ' + String(total).padStart(2, '0');
    btnPrev.style.opacity = currentIndex === 0 ? '0.3' : '1';
    btnNext.style.opacity = currentIndex === total - 1 ? '0.3' : '1';
  }

  function openLightbox(card) {
    var entryId = card.getAttribute('data-entry') || '';
    currentCards = getVisibleCardsInEntry(entryId);
    currentIndex = currentCards.indexOf(card);

    // Fallback if the clicked card isn't in the visible set (shouldn't happen)
    if (currentIndex < 0) {
      currentCards = [card];
      currentIndex = 0;
    }

    setImageFromCard(card);
    updateIndexText();
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  function navigate(dir) {
    if (dir === 'prev' && currentIndex > 0) {
      currentIndex--;
    } else if (dir === 'next' && currentIndex < currentCards.length - 1) {
      currentIndex++;
    } else {
      return;
    }
    setImageFromCard(currentCards[currentIndex]);
    updateIndexText();
  }

  // Delegated open: works for both Hub preview and #/visuals
  document.addEventListener('click', function (e) {
    var card = e.target.closest('.archive-card');
    if (!card) return;
    openLightbox(card);
  });

  btnPrev.addEventListener('click', function () { navigate('prev'); });
  btnNext.addEventListener('click', function () { navigate('next'); });
  btnClose.addEventListener('click', closeLightbox);

  // Click outside to close
  backdrop.addEventListener('click', function (e) {
    if (e.target === backdrop) closeLightbox();
  });

  // Keyboard nav — self-guarded, safe to keep attached for the life of the page
  document.addEventListener('keydown', function (e) {
    if (!backdrop.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigate('prev');
    if (e.key === 'ArrowRight') navigate('next');
  });

  // Close the lightbox on any SPA route change (independent of registerCleanup,
  // which is loaded after this file in index.html)
  window.addEventListener('hashchange', closeLightbox);
})();