/**
 * MIRVIKA JEWELLERS — SHOP PAGE
 * Handles filtering, sorting, and URL parameter driven display.
 */

let _currentProducts = [...PRODUCTS];
let _currentSort = 'recommended';

// ============================================================
// URL Parameter Parsing
// ============================================================

function parseShopParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    cat:        params.get('cat'),
    new:        params.get('new'),
    bestseller: params.get('bestseller'),
    occasion:   params.get('occasion'),
    collection: params.get('collection'),
    query:      params.get('q'),
  };
}

function setShopHeading(params) {
  const label   = document.getElementById('shop-label');
  const heading = document.getElementById('shop-heading');
  const sub     = document.getElementById('shop-sub');
  if (!heading) return;

  if (params.query) {
    if (label) label.textContent = 'Search Results';
    heading.textContent = `"${params.query}"`;
    if (sub) sub.textContent = '';
  } else if (params.new === '1') {
    if (label) label.textContent = 'Just Arrived';
    heading.textContent = 'New Arrivals';
    if (sub) sub.textContent = 'The freshest pieces from our ateliers.';
  } else if (params.bestseller === '1') {
    if (label) label.textContent = 'Most Loved';
    heading.textContent = 'Bestsellers';
    if (sub) sub.textContent = 'Our most adored pieces, loved for good reason.';
  } else if (params.occasion === 'Gift') {
    if (label) label.textContent = 'Perfect Gifts';
    heading.textContent = 'Jewellery Made for Giving';
    if (sub) sub.textContent = 'Thoughtful pieces for every someone special.';
  } else if (params.cat && params.cat !== 'all') {
    if (label) label.textContent = 'Category';
    heading.textContent = params.cat;
    if (sub) sub.textContent = `Explore our ${params.cat} collection.`;
  } else {
    if (label) label.textContent = 'All Jewellery';
    heading.textContent = 'The Mirvika Collection';
    if (sub) sub.textContent = 'Explore every piece. Make an offer on any.';
  }
}

// ============================================================
// Filter Functions
// ============================================================

function getActiveFilters() {
  const cats    = [...document.querySelectorAll('[data-filter="cat"]:checked')].map(c => c.value).filter(v => v !== 'All');
  const prices  = [...document.querySelectorAll('[data-filter="price"]:checked')].map(c => c.value);
  const mats    = [...document.querySelectorAll('[data-filter="mat"]:checked')].map(c => c.value);
  const occs    = [...document.querySelectorAll('[data-filter="occ"]:checked')].map(c => c.value);
  return { cats, prices, mats, occs };
}

function applyFilters() {
  const { cats, prices, mats, occs } = getActiveFilters();
  const params = parseShopParams();

  let results = [...PRODUCTS];

  // URL-driven filters
  if (params.query) results = searchProducts(params.query);
  if (params.new === '1') results = results.filter(p => p.isNew);
  if (params.bestseller === '1') results = results.filter(p => p.isBestseller);
  if (params.occasion) results = results.filter(p => p.occasion.includes(params.occasion));
  if (params.cat && params.cat !== 'all') results = results.filter(p => p.category === params.cat);
  if (params.collection) results = results.filter(p => p.collection === params.collection);

  // Sidebar filters
  if (cats.length > 0)  results = results.filter(p => cats.includes(p.category));
  if (mats.length > 0)  results = results.filter(p => mats.some(m => p.material.includes(m)));
  if (occs.length > 0)  results = results.filter(p => occs.some(o => p.occasion.includes(o)));
  if (prices.length > 0) {
    results = results.filter(p => prices.some(range => {
      const [min, max] = range.split('-').map(Number);
      return p.price >= min && p.price <= max;
    }));
  }

  _currentProducts = results;
  applySortAndRender();
  renderActiveFilterBadges({ cats, prices, mats, occs });
}

function applySortAndRender() {
  let sorted = [..._currentProducts];
  switch (_currentSort) {
    case 'newest':      sorted = sorted.filter(p => p.isNew).concat(sorted.filter(p => !p.isNew)); break;
    case 'bestselling': sorted = sorted.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0)); break;
    case 'price-asc':   sorted = sorted.sort((a, b) => a.price - b.price); break;
    case 'price-desc':  sorted = sorted.sort((a, b) => b.price - a.price); break;
  }
  renderGrid(sorted);
}

function applySort(value) {
  _currentSort = value;
  applySortAndRender();
}

function renderGrid(products) {
  const grid    = document.getElementById('products-grid');
  const noProds = document.getElementById('no-products');
  const count   = document.getElementById('products-count');

  if (!grid) return;

  if (products.length === 0) {
    grid.innerHTML = '';
    if (noProds) noProds.style.display = 'block';
  } else {
    if (noProds) noProds.style.display = 'none';
    grid.innerHTML = products.map(p => buildProductCard(p)).join('');
    initReveal();
  }

  if (count) count.textContent = `Showing ${products.length} piece${products.length !== 1 ? 's' : ''}`;
}

function renderActiveFilterBadges({ cats, prices, mats, occs }) {
  const container = document.getElementById('active-filters');
  if (!container) return;

  const all = [...cats, ...prices.map(p => {
    const [min, max] = p.split('-').map(Number);
    return max === 999999 ? '₹30,000+' : `₹${min/1000}K–₹${max/1000}K`;
  }), ...mats, ...occs];

  container.innerHTML = all.map(tag => `
    <span style="display:inline-flex;align-items:center;gap:6px;background:rgba(184,148,94,0.1);border:1px solid var(--border-gold);padding:3px 10px;border-radius:var(--radius-full);font-size:var(--text-xs);color:var(--gold-deep)">
      ${tag}
    </span>
  `).join('');
}

function clearAllFilters() {
  document.querySelectorAll('[data-filter]').forEach(el => el.checked = false);
  const allCat = document.querySelector('[data-filter="cat"][value="All"]');
  if (allCat) allCat.checked = true;
  applyFilters();
}

// ============================================================
// Filter Group Toggle
// ============================================================

function toggleFilterGroup(titleEl) {
  const group = titleEl.closest('.filter-group');
  group.classList.toggle('collapsed');
}

// ============================================================
// Mobile Filter Sheet
// ============================================================

function toggleFilterSheet() {
  const sheet = document.getElementById('filter-sheet');
  if (!sheet) return;
  sheet.classList.toggle('open');
  document.getElementById('main-overlay')?.classList.toggle('active', sheet.classList.contains('open'));
}

// ============================================================
// Responsive: Show/hide mobile filter trigger
// ============================================================

function handleResize() {
  const trigger = document.getElementById('filter-sheet-trigger');
  if (!trigger) return;
  if (window.innerWidth < 768) {
    trigger.style.display = 'inline-flex';
    const sidebar = document.getElementById('filter-sidebar');
    if (sidebar) sidebar.style.display = 'none';
  } else {
    trigger.style.display = 'none';
    const sidebar = document.getElementById('filter-sidebar');
    if (sidebar) sidebar.style.display = 'block';
  }
}

// ============================================================
// Init
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const params = parseShopParams();
  setShopHeading(params);

  // Pre-check category filter from URL
  if (params.cat && params.cat !== 'all') {
    const catInput = document.querySelector(`[data-filter="cat"][value="${params.cat}"]`);
    if (catInput) {
      catInput.checked = true;
      const allInput = document.querySelector('[data-filter="cat"][value="All"]');
      if (allInput) allInput.checked = false;
    }
  }

  applyFilters();
  handleResize();
  window.addEventListener('resize', handleResize);
});
