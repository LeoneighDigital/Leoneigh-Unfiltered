/* ============================================================
   VISUAL ARCHIVE — SHARED DATA + FULL PAGE
   ============================================================ */

/* Single source of truth for both the Hub [03.5] preview and #/visuals */
var VISUAL_ENTRIES = [
  {
    id: '001',
    title: 'ENTRY 001 // CONTACT SHEET',
    meta: 'BATCH: 2026.01 // LOC: PRETORIA, ZA // FRAMES: 06 // GRADE: COOL SLATE ARCHIVE',
    pathBase: 'assets/archive/entry-001/',
    ext: '.jpeg',
    frames: [
      { id: '01', title: 'SARTORIAL // Optical & Silhouette Study 01', cat: 'SARTORIAL' },
      { id: '02', title: 'MOVEMENT // Overhead Line & Kinetic Framing', cat: 'MOVEMENT' },
      { id: '03', title: 'DIRECTION // Three-Quarter Profile & Texture', cat: 'DIRECTION' },
      { id: '04', title: 'SARTORIAL // Optical & Off-Duty Study 02', cat: 'SARTORIAL' },
      { id: '05', title: 'VOCAL LAB // Studio Mood & Direct Gaze', cat: 'DIRECTION' },
      { id: '06', title: 'UNFILTERED // Candid Motion Outtake', cat: 'UNFILTERED' }
    ]
  },
  {
    id: '002',
    title: 'ENTRY 002 // CONTACT SHEET',
    meta: 'BATCH: 2026.12 // LOC: PRETORIA, ZA // FRAMES: 06 // GRADE: HIGH-CONTRAST MONO',
    pathBase: 'assets/visuals/entry-002/frm-',
    ext: '.jpeg',
    frames: [
      { id: '01', title: 'SARTORIAL // Optical & Headphone Study', cat: 'SARTORIAL' },
      { id: '02', title: 'DIRECTION // Over-Shoulder Gaze & Ring Catchlight', cat: 'DIRECTION' },
      { id: '03', title: 'VOCAL LAB // Handheld Mic & Dry Capture', cat: 'VOCAL LAB' },
      { id: '04', title: 'MOVEMENT // Cable Symmetry & Posture Line', cat: 'MOVEMENT' },
      { id: '05', title: 'SARTORIAL // Mobile Rig Gear Flat-Lay', cat: 'SARTORIAL' },
      { id: '06', title: 'UNFILTERED // Night Ring-Light Setup BTS', cat: 'UNFILTERED' }
    ]
  }
];

/* Build a single archive card (shared with Hub.js) */
function buildArchiveCard(entry, frame) {
  var src = entry.pathBase + frame.id + entry.ext;
  return '<div class="archive-card" data-entry="' + entry.id + '" data-category="' + frame.cat + '" data-src="' + src + '" data-title="' + frame.title + '">' +
    '<div class="archive-img-wrap">' +
      '<img src="' + src + '" alt="' + frame.title + '" loading="lazy">' +
      '<div class="archive-reticle tl"></div><div class="archive-reticle tr"></div><div class="archive-reticle bl"></div><div class="archive-reticle br"></div>' +
      '<div class="archive-overlay"><span>FRM // ' + frame.id + '</span><span>4:5 // RAW GRADE</span></div>' +
    '</div>' +
    '<div class="archive-caption">' + frame.title + '</div>' +
  '</div>';
}

/* Build heading + meta + grid for a single entry (shared with Hub.js) */
function buildArchiveEntryHTML(entry) {
  var cards = entry.frames.map(function (f) { return buildArchiveCard(entry, f); }).join('');
  return '<div class="section-heading">' + entry.title + '</div>' +
    '<div class="section-sub">' + entry.meta + '</div>' +
    '<div class="archive-grid">' + cards + '</div>';
}

function renderVisuals() {
  var app = document.getElementById('app');

  // Derive filter pills from categories actually present in the data
  var catSet = {};
  VISUAL_ENTRIES.forEach(function (e) {
    e.frames.forEach(function (f) { catSet[f.cat] = true; });
  });
  var catOrder = ['SARTORIAL', 'DIRECTION', 'MOVEMENT', 'VOCAL LAB', 'UNFILTERED'];
  var cats = catOrder.filter(function (c) { return catSet[c]; });

  var totalFrames = VISUAL_ENTRIES.reduce(function (n, e) { return n + e.frames.length; }, 0);
  var totalLabel = String(totalFrames).padStart(2, '0');

  var filterHTML = '<div class="filter-pills" id="visual-filters">' +
    '<button class="filter-pill active" data-filter="ALL">ALL ENTRIES [' + totalLabel + ']</button>' +
    cats.map(function (c) {
      return '<button class="filter-pill" data-filter="' + c + '">' + c + '</button>';
    }).join('') +
  '</div>';

  var entriesHTML = VISUAL_ENTRIES.map(buildArchiveEntryHTML).join('');

  app.innerHTML =
    '<section class="section">' +
      '<div class="section-label">DISCIPLINE: VISUAL DIRECTION & SARTORIAL ARCHIVE // CONTACT SHEETS</div>' +
      '<div class="section-heading">VISUAL & SARTORIAL ARCHIVE</div>' +
      filterHTML +
      entriesHTML +
    '</section>';

  // Filtering Logic
  var filterBtns = app.querySelectorAll('.filter-pill');
  var cards = app.querySelectorAll('.archive-card');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      var filter = btn.getAttribute('data-filter');

      cards.forEach(function (card) {
        if (filter === 'ALL' || card.getAttribute('data-category') === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}