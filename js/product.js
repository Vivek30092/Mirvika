/**
 * MIRVIKA JEWELLERS — PRODUCT DETAIL PAGE
 * Renders a single product from URL query parameter ?id=MJ001
 */

let _product = null;
let _activeGalleryIndex = 0;

// ============================================================
// Init
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  const params  = new URLSearchParams(window.location.search);
  const id      = params.get('id');
  _product = getProductById(id);

  if (!_product) {
    document.getElementById('product-main').innerHTML = `
      <div style="text-align:center;padding:var(--space-24)">
        <div style="font-size:3rem;margin-bottom:var(--space-4)">◇</div>
        <h1 style="font-family:var(--font-serif);font-weight:300;color:var(--text-primary)">Product not found.</h1>
        <p style="color:var(--text-muted);margin:var(--space-4) 0">That piece may have moved or is no longer available.</p>
        <a href="shop.html?cat=all" class="btn btn--outline">Browse All Jewellery</a>
      </div>`;
    return;
  }

  // SEO
  document.getElementById('page-title').textContent = `${_product.name} — Mirvika Jewellers`;
  document.getElementById('page-desc')?.setAttribute('content', _product.description);

  renderProduct(_product);
  renderRelated(_product);
});

// ============================================================
// Render Product
// ============================================================

function renderProduct(product) {
  const main = document.getElementById('product-main');
  if (!main) return;

  const inWishlist = wishlistHas(product.id);

  main.innerHTML = `
  <div class="product-detail__inner">

    <!-- Gallery -->
    <div class="gallery">
      <div class="gallery__main" onclick="openImageZoom()" aria-label="Product image — click to zoom">
        <img src="${product.images[0]}" alt="${product.name}" class="gallery__main-img" id="gallery-main-img" loading="eager">
      </div>
      <div class="gallery__thumbs" role="list" aria-label="Product image thumbnails">
        ${product.images.map((img, i) => `
          <div class="gallery__thumb ${i === 0 ? 'active' : ''}" 
            onclick="switchGalleryImg(${i}, '${img}')" 
            role="listitem"
            aria-label="View image ${i + 1}"
            tabindex="0">
            <img src="${img}" alt="${product.name} view ${i + 1}" loading="lazy">
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Product Info -->
    <div class="product-info">
      <!-- Breadcrumb -->
      <nav class="product-info__breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Home</a>
        <span>›</span>
        <a href="shop.html?cat=${product.category}">${product.category}</a>
        <span>›</span>
        <span aria-current="page">${product.name}</span>
      </nav>

      <div class="product-info__cat">${product.category} · ${product.collection}</div>

      <h1 class="product-info__name">${product.name}</h1>
      <p class="product-info__subtitle">${product.description}</p>

      <!-- Price -->
      <div class="product-info__price-row">
        <div class="product-info__price" id="product-displayed-price">${formatPrice(product.price)}</div>
        ${product.isBestseller ? '<span class="product-info__offer-badge">Bestseller</span>' : ''}
        ${product.isNew ? '<span class="product-info__offer-badge">New</span>' : ''}
      </div>

      <!-- Offer CTA area -->
      <div class="product-cta-area">
        <div class="product-cta-area__headline">Love it? Name your price.</div>
        <div class="product-cta-area__subtext">Make a personal offer. We'll respond instantly.</div>
        <button class="btn btn--gold btn--full btn--lg" onclick="openOfferModal('${product.id}')" id="make-offer-btn">
          Make an Offer
        </button>
        <button class="btn btn--primary btn--full" onclick="addProductToBag('${product.id}')">
          Add to Bag
        </button>
        <button class="btn-wishlist ${inWishlist ? 'active' : ''}" 
          onclick="toggleWishlistProduct('${product.id}', this)"
          aria-label="Add to wishlist"
          style="width:auto;border-radius:var(--radius-sm);padding:0 var(--space-4);height:40px;width:100%;border-radius:var(--radius-sm);display:flex;align-items:center;justify-content:center;gap:var(--space-2);font-family:var(--font-sans);font-size:var(--text-xs);letter-spacing:0.1em;text-transform:uppercase;font-weight:500">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="16" height="16"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <span id="wishlist-btn-text">${inWishlist ? 'Saved to Wishlist' : 'Add to Wishlist'}</span>
        </button>
      </div>

      <!-- Trust mini strip -->
      <div style="display:flex;gap:var(--space-4);flex-wrap:wrap;padding:var(--space-3) 0;border-top:1px solid var(--border-subtle)">
        <div style="display:flex;align-items:center;gap:var(--space-2);font-size:var(--text-xs);color:var(--text-muted)">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          Quality Assured
        </div>
        <div style="display:flex;align-items:center;gap:var(--space-2);font-size:var(--text-xs);color:var(--text-muted)">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z"/></svg>
          Gift Wrapping
        </div>
        <div style="display:flex;align-items:center;gap:var(--space-2);font-size:var(--text-xs);color:var(--text-muted)">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
          Delivery: 5–7 days
        </div>
      </div>

      <!-- Product Tabs -->
      <div>
        <div class="product-tabs" role="tablist">
          <button class="product-tab active" role="tab" aria-selected="true" onclick="switchTab(0, this)">Details</button>
          <button class="product-tab" role="tab" aria-selected="false" onclick="switchTab(1, this)">Care Guide</button>
          <button class="product-tab" role="tab" aria-selected="false" onclick="switchTab(2, this)">Delivery & Returns</button>
        </div>

        <div class="product-tab-panel active" id="tab-0">
          <table class="product-spec-table">
            <tbody>
              <tr><td>Material</td><td>${product.material}</td></tr>
              <tr><td>Purity</td><td>${product.purity}</td></tr>
              <tr><td>Weight</td><td>${product.weight}</td></tr>
              <tr><td>Stone</td><td>${product.stone}</td></tr>
              <tr><td>Dimensions</td><td>${product.dimensions}</td></tr>
              <tr><td>SKU</td><td>${product.sku}</td></tr>
              <tr><td>Availability</td><td>${product.stock ? 'In Stock' : 'Available on order'}</td></tr>
            </tbody>
          </table>
        </div>

        <div class="product-tab-panel" id="tab-1">
          <p>To keep your Mirvika piece looking its finest:</p>
          <ul style="list-style:disc;padding-left:1.25rem;margin-top:var(--space-3);display:flex;flex-direction:column;gap:var(--space-2);color:var(--text-body)">
            <li>Store in the provided pouch or jewellery box when not worn.</li>
            <li>Avoid contact with perfume, lotions and chemicals.</li>
            <li>Remove before swimming, bathing or exercising.</li>
            <li>Clean gently with a soft, lint-free cloth.</li>
            <li>For deep cleaning, use a soft toothbrush with mild soapy water. Rinse and dry thoroughly.</li>
          </ul>
        </div>

        <div class="product-tab-panel" id="tab-2">
          <p style="margin-bottom:var(--space-3)"><strong>Delivery:</strong> 5–7 business days across India. Express delivery available on request via WhatsApp.</p>
          <p style="margin-bottom:var(--space-3)"><strong>Returns:</strong> We accept returns within 7 days of delivery for unworn, undamaged items in original packaging. Contact us on WhatsApp to initiate.</p>
          <p><strong>Exchange:</strong> Lifetime exchange at current gold rate. Contact us for details.</p>
        </div>
      </div>

      <!-- See it on you section -->
      <div style="border:1px solid var(--border-subtle);border-radius:var(--radius-lg);padding:var(--space-5);display:flex;align-items:center;gap:var(--space-4);background:var(--cream)">
        <img src="assets/images/lifestyle_model.jpg" alt="See it worn" style="width:64px;height:64px;border-radius:50%;object-fit:cover;object-position:top">
        <div>
          <div style="font-family:var(--font-serif);font-size:var(--text-md);color:var(--text-primary)">See it on you.</div>
          <div style="font-size:var(--text-xs);color:var(--text-muted);margin-bottom:var(--space-2)">Not sure how it looks when worn? Talk to a consultant.</div>
          <a href="https://wa.me/91XXXXXXXXXX?text=Hello%20Mirvika%2C%20I%27d%20like%20to%20see%20how%20${encodeURIComponent(product.name)}%20looks%20when%20worn." target="_blank" rel="noopener" class="btn btn--ghost" style="padding:0;font-size:var(--text-xs)">Chat on WhatsApp →</a>
        </div>
      </div>
    </div>

  </div>`;

  initReveal();
}

// ============================================================
// Gallery Switch
// ============================================================

function switchGalleryImg(index, src) {
  _activeGalleryIndex = index;
  const mainImg = document.getElementById('gallery-main-img');
  if (mainImg) {
    mainImg.style.opacity = '0';
    setTimeout(() => {
      mainImg.src = src;
      mainImg.style.opacity = '1';
      mainImg.style.transition = 'opacity 0.35s ease';
    }, 150);
  }
  document.querySelectorAll('.gallery__thumb').forEach((t, i) => {
    t.classList.toggle('active', i === index);
  });
}

// ============================================================
// Tabs
// ============================================================

function switchTab(index, btn) {
  document.querySelectorAll('.product-tab').forEach((t, i) => {
    t.classList.toggle('active', i === index);
    t.setAttribute('aria-selected', i === index ? 'true' : 'false');
  });
  document.querySelectorAll('.product-tab-panel').forEach((p, i) => {
    p.classList.toggle('active', i === index);
  });
}

// ============================================================
// Wishlist + Bag Actions
// ============================================================

function toggleWishlistProduct(productId, btn) {
  const isNow = wishlistToggle(productId);
  btn.classList.toggle('active', isNow);
  const textEl = document.getElementById('wishlist-btn-text');
  if (textEl) textEl.textContent = isNow ? 'Saved to Wishlist' : 'Add to Wishlist';
  updateBadges();
  showToast(isNow ? 'Added to your wishlist ♡' : 'Removed from wishlist');
}

function addProductToBag(productId) {
  cartAdd(productId, 1);
  updateBadges();
  showToast('Added to your bag.');
  // Open bag drawer
  document.getElementById('bag-drawer')?.classList.add('open');
  document.getElementById('main-overlay')?.classList.add('active');
  document.body.style.overflow = 'hidden';
  renderBagDrawer();
}

// ============================================================
// Related Products
// ============================================================

function renderRelated(product) {
  const grid = document.getElementById('related-grid');
  if (!grid) return;

  const related = PRODUCTS
    .filter(p => p.id !== product.id && (p.category === product.category || p.collection === product.collection))
    .slice(0, 4);

  if (related.length === 0) {
    document.getElementById('related-section')?.style.setProperty('display', 'none');
    return;
  }

  grid.innerHTML = related.map(p => buildProductCard(p)).join('');
  initReveal();
}

// ============================================================
// Simple image zoom (CSS-based)
// ============================================================

function openImageZoom() {
  const src = document.getElementById('gallery-main-img')?.src;
  if (!src) return;

  const overlay = document.createElement('div');
  overlay.style.cssText = `position:fixed;inset:0;z-index:500;background:rgba(20,18,16,0.92);display:flex;align-items:center;justify-content:center;cursor:zoom-out;padding:var(--space-8)`;
  overlay.innerHTML = `<img src="${src}" alt="Zoomed product view" style="max-width:90vw;max-height:90vh;object-fit:contain;border-radius:var(--radius-md)">`;
  overlay.addEventListener('click', () => overlay.remove());
  document.body.appendChild(overlay);
  document.addEventListener('keydown', function esc(e) {
    if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', esc); }
  });
}
