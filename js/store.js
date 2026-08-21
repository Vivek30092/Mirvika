/**
 * MIRVIKA JEWELLERS — STORE (LocalStorage)
 * ============================================================
 * State management abstraction for cart, wishlist, and preferences.
 * All data persists in localStorage for the MVP.
 *
 * Future migration: replace localStorage calls with API calls
 * while keeping the same public interface.
 */

const STORE_KEYS = {
  CART:         'mirvika_cart',
  WISHLIST:     'mirvika_wishlist',
  OFFER_HISTORY:'mirvika_offers',
  PREFERENCES:  'mirvika_prefs',
};

// ============================================================
// CART
// ============================================================

/**
 * Get full cart array.
 * @returns {Array} [{ productId, quantity, lockedPrice, timestamp }]
 */
function cartGet() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEYS.CART)) || [];
  } catch { return []; }
}

/**
 * Save cart array.
 */
function cartSave(items) {
  localStorage.setItem(STORE_KEYS.CART, JSON.stringify(items));
  dispatchCartUpdate();
}

/**
 * Add product to cart.
 * @param {string} productId
 * @param {number} quantity
 * @param {number|null} lockedPrice - accepted offer price (null = listed)
 */
function cartAdd(productId, quantity = 1, lockedPrice = null) {
  const cart = cartGet();
  const existing = cart.find(i => i.productId === productId);
  if (existing) {
    existing.quantity += quantity;
    if (lockedPrice !== null) existing.lockedPrice = lockedPrice;
  } else {
    cart.push({
      productId,
      quantity,
      lockedPrice,
      timestamp: Date.now(),
    });
  }
  cartSave(cart);
}

/**
 * Remove product from cart.
 */
function cartRemove(productId) {
  const cart = cartGet().filter(i => i.productId !== productId);
  cartSave(cart);
}

/**
 * Update quantity for an item.
 */
function cartUpdateQty(productId, quantity) {
  const cart = cartGet();
  const item = cart.find(i => i.productId === productId);
  if (item) {
    if (quantity <= 0) {
      return cartRemove(productId);
    }
    item.quantity = quantity;
    cartSave(cart);
  }
}

/**
 * Set a locked price (accepted offer) for a cart item.
 */
function cartSetLockedPrice(productId, lockedPrice) {
  const cart = cartGet();
  const item = cart.find(i => i.productId === productId);
  if (item) {
    item.lockedPrice = lockedPrice;
    cartSave(cart);
  }
}

/**
 * Set a bag-level locked price.
 */
function cartSetBagLockedPrice(lockedPrice) {
  const prefs = prefsGet();
  prefs.bagLockedPrice = lockedPrice;
  prefs.bagLockedAt = Date.now();
  prefsSave(prefs);
  dispatchCartUpdate();
}

/**
 * Get bag-level locked price.
 */
function cartGetBagLockedPrice() {
  const prefs = prefsGet();
  return prefs.bagLockedPrice || null;
}

/**
 * Clear bag-level locked price.
 */
function cartClearBagLockedPrice() {
  const prefs = prefsGet();
  delete prefs.bagLockedPrice;
  delete prefs.bagLockedAt;
  prefsSave(prefs);
}

/**
 * Clear entire cart.
 */
function cartClear() {
  cartSave([]);
  cartClearBagLockedPrice();
}

/**
 * Get cart item count (total quantity).
 */
function cartCount() {
  return cartGet().reduce((sum, i) => sum + i.quantity, 0);
}

/**
 * Get cart total (using locked prices where available).
 * @param {Array} products - full products array to look up prices
 */
function cartTotal(products) {
  const cart = cartGet();
  return cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.productId);
    if (!product) return sum;
    const price = item.lockedPrice || product.price;
    return sum + price * item.quantity;
  }, 0);
}

// ============================================================
// WISHLIST
// ============================================================

/**
 * Get full wishlist array of product IDs.
 */
function wishlistGet() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEYS.WISHLIST)) || [];
  } catch { return []; }
}

function wishlistSave(ids) {
  localStorage.setItem(STORE_KEYS.WISHLIST, JSON.stringify(ids));
  dispatchWishlistUpdate();
}

/**
 * Add product to wishlist.
 */
function wishlistAdd(productId) {
  const list = wishlistGet();
  if (!list.includes(productId)) {
    list.push(productId);
    wishlistSave(list);
  }
}

/**
 * Remove product from wishlist.
 */
function wishlistRemove(productId) {
  wishlistSave(wishlistGet().filter(id => id !== productId));
}

/**
 * Toggle wishlist status.
 * @returns {boolean} true if now in wishlist
 */
function wishlistToggle(productId) {
  const list = wishlistGet();
  if (list.includes(productId)) {
    wishlistRemove(productId);
    return false;
  } else {
    wishlistAdd(productId);
    return true;
  }
}

/**
 * Check if product is in wishlist.
 */
function wishlistHas(productId) {
  return wishlistGet().includes(productId);
}

/**
 * Get wishlist count.
 */
function wishlistCount() {
  return wishlistGet().length;
}

// ============================================================
// OFFER HISTORY (future feature scaffold)
// ============================================================

/**
 * Record an offer attempt.
 * @param {Object} offer - { productId, offeredPrice, status, counterPrice, lockedPrice }
 */
function offerHistoryAdd(offer) {
  try {
    const history = JSON.parse(localStorage.getItem(STORE_KEYS.OFFER_HISTORY)) || [];
    history.unshift({ ...offer, timestamp: Date.now() });
    // Keep last 50 offers
    localStorage.setItem(STORE_KEYS.OFFER_HISTORY, JSON.stringify(history.slice(0, 50)));
  } catch {}
}

/**
 * Get offer history.
 */
function offerHistoryGet() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEYS.OFFER_HISTORY)) || [];
  } catch { return []; }
}

// ============================================================
// PREFERENCES
// ============================================================

function prefsGet() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEYS.PREFERENCES)) || {};
  } catch { return {}; }
}

function prefsSave(prefs) {
  localStorage.setItem(STORE_KEYS.PREFERENCES, JSON.stringify(prefs));
}

// ============================================================
// CUSTOM EVENTS (for cross-component reactivity)
// ============================================================

function dispatchCartUpdate() {
  document.dispatchEvent(new CustomEvent('mirvika:cart-updated'));
}

function dispatchWishlistUpdate() {
  document.dispatchEvent(new CustomEvent('mirvika:wishlist-updated'));
}
