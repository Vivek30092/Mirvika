/**
 * MIRVIKA JEWELLERS — UI (Shared Interface Components)
 * ============================================================
 * Handles: sticky header, mobile nav, bag drawer, search overlay,
 * toast notifications, reveal animations, and cart count badges.
 */

// ============================================================
// Header
// ============================================================

function initHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  // Sticky shadow on scroll
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// ============================================================
// Mobile Navigation
// ============================================================

function initMobileNav() {
  const btn     = document.getElementById('hamburger-btn');
  const nav     = document.getElementById('mobile-nav');
  const close   = document.getElementById('mobile-nav-close');
  const overlay = document.getElementById('main-overlay');

  if (!btn || !nav) return;

  function openNav() {
    nav.style.display = 'flex';
    requestAnimationFrame(() => nav.classList.add('open'));
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    nav.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => { nav.style.display = 'none'; }, 500);
  }

  btn.addEventListener('click', openNav);
  if (close) close.addEventListener('click', closeNav);
  if (overlay) overlay.addEventListener('click', closeNav);
}

// ============================================================
// Bag Drawer
// ============================================================

function initBagDrawer() {
  const drawer   = document.getElementById('bag-drawer');
  const overlay  = document.getElementById('main-overlay');
  const triggers = document.querySelectorAll('[data-open-bag]');
  const closeBtns= document.querySelectorAll('[data-close-bag]');

  if (!drawer) return;

  function openBag() {
    drawer.classList.add('open');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderBagDrawer();
  }

  function closeBag() {
    drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  triggers.forEach(t => t.addEventListener('click', openBag));
  closeBtns.forEach(t => t.addEventListener('click', closeBag));
  if (overlay) overlay.addEventListener('click', closeBag);
}

function renderBagDrawer() {
  const body     = document.getElementById('bag-drawer-body');
  const countEl  = document.getElementById('bag-drawer-count');
  const totalEl  = document.getElementById('bag-drawer-total');
  const emptyEl  = document.getElementById('bag-drawer-empty');
  const footerEl = document.getElementById('bag-drawer-footer');

  if (!body) return;

  const cart = cartGet();
  const count = cartCount();

  if (countEl) countEl.textContent = count > 0 ? `(${count})` : '';

  if (count === 0) {
    body.innerHTML = '';
    if (emptyEl) emptyEl.style.display = 'flex';
    if (footerEl) footerEl.style.display = 'none';
    return;
  }

  if (emptyEl) emptyEl.style.display = 'none';
  if (footerEl) footerEl.style.display = 'block';

  const bagLockedPrice = cartGetBagLockedPrice();

  body.innerHTML = cart.map(item => {
    const product = getProductById(item.productId);
    if (!product) return '';
    const displayPrice = item.lockedPrice || product.price;
    const isOffer = item.lockedPrice && item.lockedPrice < product.price;
    return `
    <div class="bag-item" data-item-id="${product.id}">
      <img src="${product.images[0]}" alt="${product.name}" class="bag-item__img" loading="lazy">
      <div class="bag-item__info">
        <div class="bag-item__name">${product.name}</div>
        <div class="bag-item__meta">${product.material}</div>
        <div class="bag-item__price-row">
          <div class="bag-item__price ${isOffer ? 'offer-accepted' : ''}">${formatPrice(displayPrice)}</div>
          ${isOffer ? `<span class="badge-pill badge-pill--offer" style="font-size:10px">Offer price</span>` : ''}
        </div>
        <div class="bag-item__actions">
          <div class="bag-item__qty">
            <button class="qty-btn" onclick="changeQty('${product.id}', -1)">−</button>
            <span class="qty-value">${item.quantity}</span>
            <button class="qty-btn" onclick="changeQty('${product.id}', 1)">+</button>
          </div>
          <button class="bag-item__remove" onclick="removeFromBag('${product.id}')">Remove</button>
          <button class="bag-item__remove" onclick="moveToWishlist('${product.id}')" style="margin-left:auto">Save for later</button>
        </div>
      </div>
    </div>`;
  }).join('');

  // Total
  const listedTotal = cartTotal(PRODUCTS);
  if (totalEl) {
    if (bagLockedPrice) {
      totalEl.innerHTML = `
        <span style="text-decoration:line-through;color:var(--text-faint)">${formatPrice(cartGet().reduce((s,i)=>{const p=getProductById(i.productId);return s+(p?p.price*i.quantity:0);},0))}</span>
        &nbsp;<span style="color:var(--success)">${formatPrice(bagLockedPrice)}</span>`;
    } else {
      totalEl.textContent = formatPrice(listedTotal);
    }
  }
}

function changeQty(productId, delta) {
  const cart = cartGet();
  const item = cart.find(i => i.productId === productId);
  if (!item) return;
  const newQty = item.quantity + delta;
  if (newQty <= 0) {
    cartRemove(productId);
  } else {
    cartUpdateQty(productId, newQty);
  }
  renderBagDrawer();
  updateBadges();
}

function removeFromBag(productId) {
  cartRemove(productId);
  cartClearBagLockedPrice();
  renderBagDrawer();
  updateBadges();
  showToast('Item removed from your bag.');
}

function moveToWishlist(productId) {
  wishlistToggle(productId);
  cartRemove(productId);
  renderBagDrawer();
  updateBadges();
  showToast('Saved to your wishlist ♡');
}

// ============================================================
// Badge Updates
// ============================================================

function updateBadges() {
  // Cart badge
  const count = cartCount();
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });

  // Wishlist badge
  const wCount = wishlistCount();
  document.querySelectorAll('.wishlist-badge').forEach(el => {
    el.textContent = wCount;
    el.style.display = wCount > 0 ? 'flex' : 'none';
  });
}

// ============================================================
// Search Overlay
// ============================================================

function initSearch() {
  const overlay    = document.getElementById('search-overlay');
  const input      = document.getElementById('search-input');
  const triggers   = document.querySelectorAll('[data-open-search]');

  if (!overlay || !input) return;

  function openSearch() {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => input.focus(), 200);
  }

  function closeSearch() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    input.value = '';
    renderSearchResults([]);
  }

  triggers.forEach(t => t.addEventListener('click', openSearch));

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSearch();
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      openSearch();
    }
  });

  let searchTimer;
  input.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      const results = searchProducts(input.value);
      renderSearchResults(results.slice(0, 8));
    }, 180);
  });
}

function renderSearchResults(results) {
  const container = document.getElementById('search-results');
  if (!container) return;

  if (results.length === 0) {
    container.innerHTML = document.getElementById('search-input')?.value
      ? '<div class="search-no-results">No pieces found. Try another search.</div>'
      : '';
    return;
  }

  container.innerHTML = results.map(p => `
    <div class="search-result-item" onclick="window.location.href='product.html?id=${p.id}'">
      <img src="${p.images[0]}" alt="${p.name}" class="search-result-img" loading="lazy">
      <div>
        <div class="search-result-name">${p.name}</div>
        <div style="font-size:var(--text-xs);color:var(--text-faint)">${p.category} · ${p.material}</div>
      </div>
      <div class="search-result-price">${formatPrice(p.price)}</div>
    </div>
  `).join('');
}

// ============================================================
// Toast Notifications
// ============================================================

function showToast(message, type = 'default', duration = 3000) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type !== 'default' ? `toast--${type}` : ''}`;
  toast.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="16" height="16">
      <circle cx="12" cy="12" r="10" stroke-width="1.5"/>
      <path d="M12 7v5l3 3" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.35s ease';
    setTimeout(() => toast.remove(), 350);
  }, duration);
}

// ============================================================
// Intersection Observer — Reveal Animations
// ============================================================

function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

// ============================================================
// Hero image load animation
// ============================================================

function initHeroImg() {
  const img = document.querySelector('.hero__img');
  if (!img) return;
  if (img.complete) {
    img.classList.add('loaded');
  } else {
    img.addEventListener('load', () => img.classList.add('loaded'));
  }
}

// ============================================================
// Product card builders
// ============================================================

function buildProductCard(product, opts = {}) {
  const inWishlist = wishlistHas(product.id);
  const hasOffer   = product.bargainingEnabled;

  return `
  <div class="product-card reveal" data-product-id="${product.id}">
    <div class="product-card__media">
      <img src="${product.images[0]}" alt="${product.name}" class="product-card__img product-card__img--primary" loading="lazy">
      ${product.images[1] ? `<img src="${product.images[1]}" alt="${product.name} alternate" class="product-card__img product-card__img--secondary" loading="lazy">` : ''}

      <div class="product-card__badges">
        ${product.isNew ? '<span class="badge-pill badge-pill--new">New</span>' : ''}
        ${product.isBestseller ? '<span class="badge-pill badge-pill--bestseller">Bestseller</span>' : ''}
        ${hasOffer ? '<span class="badge-pill badge-pill--offer">Offer</span>' : ''}
      </div>

      <button class="product-card__wishlist btn-wishlist ${inWishlist ? 'active' : ''}"
        aria-label="Add to wishlist"
        onclick="toggleWishlistCard(event, '${product.id}', this)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>

      <div class="product-card__quick-view" onclick="window.location.href='product.html?id=${product.id}'">
        Quick View
      </div>
    </div>

    <div class="product-card__body">
      <div class="product-card__category">${product.category}</div>
      <a href="product.html?id=${product.id}" class="product-card__name">${product.name}</a>
      <div class="product-card__meta">${product.material}</div>
      <div class="product-card__price">
        <span class="price-current">${formatPrice(product.price)}</span>
      </div>
      <div class="product-card__actions">
        <button class="btn btn--primary" onclick="addToBagFromCard('${product.id}')">Add to Bag</button>
        ${hasOffer ? `<button class="btn btn--outline" onclick="openOfferModal('${product.id}')">Make an Offer</button>` : ''}
      </div>
    </div>
  </div>`;
}

function toggleWishlistCard(event, productId, btn) {
  event.stopPropagation();
  const isNow = wishlistToggle(productId);
  btn.classList.toggle('active', isNow);
  updateBadges();
  showToast(isNow ? 'Added to your wishlist ♡' : 'Removed from wishlist');
}

function addToBagFromCard(productId) {
  cartAdd(productId, 1);
  updateBadges();
  showToast('Added to your bag.');
}

// ============================================================
// Announcement Bar Rotation
// ============================================================

function initAnnouncementBar() {
  const items = document.querySelectorAll('#announcement-bar .bar-item');
  if (items.length <= 1) return;

  // Simple CSS opacity cycle on mobile
  let current = 0;
  setInterval(() => {
    if (window.innerWidth < 640) {
      items[current].style.display = 'none';
      current = (current + 1) % items.length;
      items[current].style.display = 'flex';
    } else {
      items.forEach(i => i.style.display = 'flex');
    }
  }, 4000);
}

// ============================================================
// Newsletter
// ============================================================

function initNewsletter() {
  const forms = document.querySelectorAll('.newsletter-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (!input || !input.value) return;
      const successEl = form.closest('section')?.querySelector('.newsletter-success');
      form.style.display = 'none';
      if (successEl) successEl.style.display = 'block';
      showToast('Thank you for joining us ♡', 'success');
    });
  });
}

// ============================================================
// Init All
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initBagDrawer();
  initSearch();
  initReveal();
  initHeroImg();
  initNewsletter();
  initAnnouncementBar();
  updateBadges();

  // Re-render bag drawer on cart updates
  document.addEventListener('mirvika:cart-updated', () => {
    updateBadges();
    if (document.getElementById('bag-drawer')?.classList.contains('open')) {
      renderBagDrawer();
    }
  });

  document.addEventListener('mirvika:wishlist-updated', updateBadges);
});
