/**
 * MIRVIKA JEWELLERS — THE MIRVIKA OFFER™
 * ============================================================
 * Offer modal, single-product offers, bag-level offers,
 * all response states, and WhatsApp CTA generation.
 */

let _currentOfferProduct = null;
let _currentOfferAttempt = 0;
let _currentCounterPrice = null;
let _offerMode = 'single'; // 'single' | 'bag'

// ============================================================
// Open / Close Modal
// ============================================================

function openOfferModal(productId) {
  _currentOfferProduct = getProductById(productId);
  _currentOfferAttempt = 0;
  _currentCounterPrice = null;
  _offerMode = 'single';

  if (!_currentOfferProduct) return;

  // Reset UI
  resetOfferModal();

  // Populate product preview
  document.getElementById('offer-product-img').src  = _currentOfferProduct.images[0];
  document.getElementById('offer-product-img').alt  = _currentOfferProduct.name;
  document.getElementById('offer-product-name').textContent   = _currentOfferProduct.name;
  document.getElementById('offer-product-listed').innerHTML   =
    `Listed price: <strong>${formatPrice(_currentOfferProduct.price)}</strong>`;

  document.getElementById('offer-input').value = '';
  document.getElementById('offer-input').placeholder = Math.round(_currentOfferProduct.price * 0.92).toLocaleString('en-IN');

  // Show modal
  const modal = document.getElementById('offer-modal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('offer-input')?.focus(), 300);
}

function openBagOfferModal() {
  const cart = cartGet();
  if (!cart.length) {
    showToast('Your bag is empty.', 'error');
    return;
  }

  _offerMode = 'bag';
  _currentOfferAttempt = 0;
  _currentCounterPrice = null;

  resetOfferModal();

  // Build bag summary for preview
  const items = cart.map(item => {
    const p = getProductById(item.productId);
    return p ? { product: p, quantity: item.quantity } : null;
  }).filter(Boolean);

  const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const count = items.reduce((s, i) => s + i.quantity, 0);

  // Update preview area for bag
  document.getElementById('offer-product-img').src = items[0]?.product.images[0] || '';
  document.getElementById('offer-product-img').alt = 'Your Mirvika Bag';
  document.getElementById('offer-product-name').textContent  = `${count} piece${count !== 1 ? 's' : ''} in your bag`;
  document.getElementById('offer-product-listed').innerHTML  =
    `Listed total: <strong>${formatPrice(total)}</strong>`;

  document.getElementById('offer-modal-heading').textContent = 'Make an offer for your bag.';
  document.getElementById('offer-input').value = '';
  document.getElementById('offer-input').placeholder = Math.round(total * 0.90).toLocaleString('en-IN');

  const modal = document.getElementById('offer-modal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('offer-input')?.focus(), 300);
}

function closeOfferModal() {
  const modal = document.getElementById('offer-modal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

function resetOfferModal() {
  document.getElementById('offer-modal-heading').textContent = 'Love it? Name your price.';
  document.getElementById('offer-response').classList.remove('visible', 'offer-response--accepted', 'offer-response--counter', 'offer-response--too-low');
  document.getElementById('offer-response').innerHTML = '';

  const form = document.getElementById('offer-form-area');
  if (form) form.style.display = 'block';

  const acceptBtn = document.getElementById('offer-accept-counter-btn');
  if (acceptBtn) acceptBtn.style.display = 'none';

  const whatsappBtn = document.getElementById('offer-whatsapp-btn');
  if (whatsappBtn) whatsappBtn.style.display = 'none';

  const sendBtn = document.getElementById('offer-send-btn');
  if (sendBtn) sendBtn.style.display = 'flex';
}

// ============================================================
// Send Offer
// ============================================================

function sendOffer() {
  const input = document.getElementById('offer-input');
  const offerAmount = parseInt(input?.value?.replace(/\D/g, ''), 10);

  if (!offerAmount || offerAmount <= 0) {
    input.style.borderColor = 'var(--error)';
    setTimeout(() => input.style.borderColor = '', 1200);
    showToast('Please enter your offer amount.', 'error');
    return;
  }

  _currentOfferAttempt++;

  let result;
  if (_offerMode === 'bag') {
    const cart = cartGet();
    const items = cart.map(item => {
      const p = getProductById(item.productId);
      return p ? { product: p, quantity: item.quantity } : null;
    }).filter(Boolean);
    result = evaluateBagOffer(items, offerAmount);
  } else {
    result = evaluateOffer(_currentOfferProduct, offerAmount, _currentOfferAttempt);
  }

  // Record in history
  offerHistoryAdd({
    productId: _currentOfferProduct?.id || 'bag',
    offerMode: _offerMode,
    offeredPrice: offerAmount,
    status: result.status,
    counterPrice: result.counterPrice,
    lockedPrice: result.lockedPrice,
  });

  renderOfferResponse(result, offerAmount);
}

// ============================================================
// Render Offer Response
// ============================================================

function renderOfferResponse(result, offerAmount) {
  const responseEl = document.getElementById('offer-response');
  const sendBtn    = document.getElementById('offer-send-btn');
  const acceptBtn  = document.getElementById('offer-accept-counter-btn');
  const waBtn      = document.getElementById('offer-whatsapp-btn');
  const formArea   = document.getElementById('offer-form-area');

  responseEl.className = 'offer-response visible';

  if (result.status === 'accepted') {
    responseEl.classList.add('offer-response--accepted');
    const lockedPrice = result.lockedPrice || offerAmount;
    responseEl.innerHTML = `
      <span class="offer-response__icon">✓</span>
      <div class="offer-response__title">Your offer has been accepted.</div>
      <div class="offer-response__message">${result.message}</div>
      <div class="offer-response__price">${formatPrice(lockedPrice)}</div>
      <div style="font-size:var(--text-xs);color:var(--text-muted);margin-top:8px">Price locked for this session</div>
    `;

    // Apply locked price to cart/bag
    if (_offerMode === 'bag') {
      cartSetBagLockedPrice(lockedPrice);
    } else {
      cartSetLockedPrice(_currentOfferProduct.id, lockedPrice);
    }

    // Hide form, show WhatsApp
    if (formArea) formArea.style.display = 'none';
    if (sendBtn)  sendBtn.style.display  = 'none';
    if (acceptBtn) acceptBtn.style.display = 'none';
    if (waBtn) {
      waBtn.style.display = 'flex';
      waBtn.onclick = () => {
        const cart = cartGet();
        if (cart.length === 0 && _currentOfferProduct) {
          // Add product to bag first if not already there
          cartAdd(_currentOfferProduct.id, 1, lockedPrice);
        }
        const items = cartGet().map(item => {
          const p = getProductById(item.productId);
          return p ? { product: p, quantity: item.quantity, lockedPrice: item.lockedPrice } : null;
        }).filter(Boolean);
        const url = generateWhatsAppURL(items, _offerMode === 'bag' ? lockedPrice : null);
        window.open(url, '_blank');
      };
    }

    updateBadges();

  } else if (result.status === 'counter') {
    _currentCounterPrice = result.counterPrice;
    responseEl.classList.add('offer-response--counter');
    responseEl.innerHTML = `
      <span class="offer-response__icon">💬</span>
      <div class="offer-response__title">We're very close.</div>
      <div class="offer-response__message">${result.message}</div>
      <div class="offer-response__price">${formatPrice(result.counterPrice)}</div>
    `;

    // Show accept counter button
    if (acceptBtn) {
      acceptBtn.style.display = 'flex';
      acceptBtn.textContent = `Accept ${formatPrice(result.counterPrice)}`;
    }
    if (sendBtn) {
      sendBtn.textContent = 'Try another offer';
    }

  } else if (result.status === 'too-low') {
    responseEl.classList.add('offer-response--too-low');
    responseEl.innerHTML = `
      <span class="offer-response__icon">↑</span>
      <div class="offer-response__title">A little below where we can go.</div>
      <div class="offer-response__message">${result.message}</div>
    `;

    const input = document.getElementById('offer-input');
    if (input) input.value = '';
  }
}

// ============================================================
// Accept Counter Offer
// ============================================================

function acceptCounterOfferUI() {
  if (!_currentCounterPrice) return;
  const result = acceptCounterOffer(_currentCounterPrice);
  renderOfferResponse(result, _currentCounterPrice);
}

// ============================================================
// Input formatting — live price format
// ============================================================

function handleOfferInput(e) {
  const raw = e.target.value.replace(/\D/g, '');
  e.target.value = raw;
}

// ============================================================
// Init Offer Modal
// ============================================================

function initOfferModal() {
  // Close on backdrop click
  const backdrop = document.querySelector('.offer-modal__backdrop');
  if (backdrop) backdrop.addEventListener('click', closeOfferModal);

  // Close button
  const closeBtn = document.querySelector('.offer-modal__close');
  if (closeBtn) closeBtn.addEventListener('click', closeOfferModal);

  // Send offer button
  const sendBtn = document.getElementById('offer-send-btn');
  if (sendBtn) sendBtn.addEventListener('click', sendOffer);

  // Accept counter button
  const acceptBtn = document.getElementById('offer-accept-counter-btn');
  if (acceptBtn) acceptBtn.addEventListener('click', acceptCounterOfferUI);

  // Enter key in input
  const input = document.getElementById('offer-input');
  if (input) {
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendOffer(); });
    input.addEventListener('input', handleOfferInput);
  }

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeOfferModal();
  });
}

document.addEventListener('DOMContentLoaded', initOfferModal);
