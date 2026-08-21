/**
 * MIRVIKA JEWELLERS — BARGAINING CONFIGURATION
 * ============================================================
 * Centralised bargaining logic for The Mirvika Offer™.
 *
 * IMPORTANT — MVP NOTE:
 * In this MVP, minOfferPrice is stored in products.js and
 * evaluation happens client-side. This is acceptable for a
 * prototype, but minimum prices are visible in the source.
 *
 * PRODUCTION MIGRATION:
 * Replace `evaluateOffer()` and `evaluateBagOffer()` with API
 * calls to your backend. The frontend UI does NOT need to change.
 *
 * Backend endpoint contract (future):
 *   POST /api/offers/evaluate
 *   Body: { productId, offerAmount, sessionId }
 *   Response: { status, message, counterPrice, lockedPrice }
 */

// ============================================================
// Global Bargaining Configuration
// ============================================================

const BARGAINING_CONFIG = {
  // Maximum number of offer attempts per product per session
  maxAttempts: 4,

  // Thresholds (as fraction of listed price)
  thresholds: {
    // Offer ≥ this fraction → accepted immediately
    acceptableRatio: 0.92,

    // Offer between this and acceptable → counter offer
    nearMissRatio: 0.80,

    // Offer below nearMiss → counter with minimum
    tooLowRatio: 0.75,
    // Below tooLowRatio → decline (too low to counter)
  },

  // Counter offer strategy: how much above minimum to counter at
  counterOfferBuffer: 0.04,   // counter at minPrice + 4% of minPrice

  // Bag-level offer thresholds (slightly more generous)
  bagThresholds: {
    acceptableRatio: 0.90,
    nearMissRatio:   0.78,
    tooLowRatio:     0.72,
  },

  // Response messages (premium wording)
  messages: {
    accepted: [
      "That's a wonderful offer. We'd love to make it happen.",
      "Your offer feels right to us. Consider it done.",
      "We think that's a beautiful number. It's yours.",
    ],
    counter: [
      "We're very close. Here's what we can do.",
      "We'd love to meet you there. Let us offer something close.",
      "You have excellent taste in both jewellery and numbers. Almost there.",
    ],
    tooLow: [
      "That's a little below where we can go, but we appreciate the offer.",
      "We'd love to work with you — try something a little closer.",
      "We're not quite able to reach that, but please try again.",
    ],
    finalAccepted: [
      "Your offer has been accepted. The piece is waiting for you.",
    ],
  },
};

// ============================================================
// Core Evaluation Function
// ============================================================

/**
 * Evaluate a customer's offer on a single product.
 *
 * @param {Object} product     - Product object from products.js
 * @param {number} offerAmount - Customer's offered price
 * @param {number} attempt     - Attempt number (1-indexed)
 * @returns {{ status, message, counterPrice, lockedPrice }}
 *
 * Status values:
 *   'accepted'   - offer accepted, proceed to WhatsApp
 *   'counter'    - counter offer made
 *   'too-low'    - offer too low, customer should try again
 *   'error'      - invalid input
 */
function evaluateOffer(product, offerAmount, attempt = 1) {
  const listed = product.price;
  const minPrice = product.minOfferPrice;
  const cfg = BARGAINING_CONFIG;
  const thresholds = cfg.thresholds;

  // Validate
  if (!offerAmount || offerAmount <= 0) {
    return { status: 'error', message: 'Please enter a valid offer amount.' };
  }

  if (offerAmount > listed) {
    return { status: 'error', message: 'Your offer is above the listed price — no need to pay more!' };
  }

  const ratio = offerAmount / listed;

  // Acceptable (≥ acceptable threshold OR above minimum)
  if (offerAmount >= listed * thresholds.acceptableRatio || offerAmount >= minPrice * 1.02) {
    return {
      status: 'accepted',
      message: randomMessage(cfg.messages.accepted),
      counterPrice: null,
      lockedPrice: offerAmount,
    };
  }

  // Near miss — counter offer
  if (ratio >= thresholds.nearMissRatio) {
    const counterPrice = Math.round(minPrice * (1 + cfg.counterOfferBuffer));
    return {
      status: 'counter',
      message: randomMessage(cfg.messages.counter),
      counterPrice,
      lockedPrice: null,
    };
  }

  // Too low, but counter with minimum if above absolute floor
  if (ratio >= thresholds.tooLowRatio) {
    const counterPrice = Math.round(minPrice * (1 + cfg.counterOfferBuffer));
    return {
      status: 'counter',
      message: "We can't quite reach that, but here's our best offer.",
      counterPrice,
      lockedPrice: null,
    };
  }

  // Too low to counter
  return {
    status: 'too-low',
    message: randomMessage(cfg.messages.tooLow),
    counterPrice: null,
    lockedPrice: null,
  };
}

/**
 * Accept a counter offer (customer clicks "Accept Counter").
 * @param {number} counterPrice - The counter price shown
 * @returns {{ status, lockedPrice, message }}
 */
function acceptCounterOffer(counterPrice) {
  return {
    status: 'accepted',
    message: randomMessage(BARGAINING_CONFIG.messages.finalAccepted),
    lockedPrice: counterPrice,
  };
}

// ============================================================
// Bag-Level Offer Evaluation
// ============================================================

/**
 * Evaluate an offer on the entire shopping bag.
 *
 * @param {Array}  bagItems   - Array of { product, quantity }
 * @param {number} offerAmount - Customer's total offer
 * @returns {{ status, message, counterPrice, lockedPrice, savings }}
 */
function evaluateBagOffer(bagItems, offerAmount) {
  const cfg = BARGAINING_CONFIG;
  const bagThresholds = cfg.bagThresholds;

  // Calculate totals
  const listedTotal = bagItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const minTotal    = bagItems.reduce((sum, item) => sum + item.product.minOfferPrice * item.quantity, 0);

  if (!offerAmount || offerAmount <= 0) {
    return { status: 'error', message: 'Please enter a valid offer amount.' };
  }

  if (offerAmount > listedTotal) {
    return { status: 'error', message: 'Your offer is above the listed total — no need to pay more!' };
  }

  const ratio = offerAmount / listedTotal;
  const savings = listedTotal - offerAmount;

  // Accepted
  if (offerAmount >= listedTotal * bagThresholds.acceptableRatio || offerAmount >= minTotal * 1.02) {
    return {
      status: 'accepted',
      message: "We love your offer. Consider the whole bag yours at this price.",
      counterPrice: null,
      lockedPrice: offerAmount,
      savings,
    };
  }

  // Near miss counter
  if (ratio >= bagThresholds.nearMissRatio) {
    const counterPrice = Math.round(minTotal * (1 + cfg.counterOfferBuffer));
    return {
      status: 'counter',
      message: "We like your style. How about we meet here?",
      counterPrice,
      lockedPrice: null,
      savings: listedTotal - counterPrice,
    };
  }

  // Too low counter
  if (ratio >= bagThresholds.tooLowRatio) {
    const counterPrice = Math.round(minTotal * (1 + cfg.counterOfferBuffer * 1.5));
    return {
      status: 'counter',
      message: "We'd love to help you take everything home. Here's the best we can offer for the full bag.",
      counterPrice,
      lockedPrice: null,
      savings: listedTotal - counterPrice,
    };
  }

  // Too low
  return {
    status: 'too-low',
    message: "That's a little below where we can go for the whole bag. Please try a higher offer.",
    counterPrice: null,
    lockedPrice: null,
    savings: 0,
  };
}

// ============================================================
// WhatsApp Message Generator
// ============================================================

const WHATSAPP_NUMBER = '+91XXXXXXXXXX'; // Replace with actual WhatsApp Business number

/**
 * Generate a pre-filled WhatsApp message for an accepted offer.
 *
 * @param {Array}  bagItems   - Array of { product, quantity, lockedPrice? }
 * @param {number|null} lockedBagPrice - Total locked price (for bag offers)
 * @returns {string} WhatsApp URL
 */
function generateWhatsAppURL(bagItems, lockedBagPrice = null) {
  const listedTotal = bagItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const agreedTotal = lockedBagPrice || bagItems.reduce((sum, item) => {
    const price = item.lockedPrice || item.product.price;
    return sum + price * item.quantity;
  }, 0);

  let lines = ['Hello Mirvika Jewellers,\n\nI would like to purchase the following:'];
  lines.push('');

  bagItems.forEach(item => {
    const agreedPrice = item.lockedPrice || (lockedBagPrice ? null : item.product.price);
    lines.push(`*${item.product.name}*`);
    lines.push(`  Category: ${item.product.category}`);
    lines.push(`  Quantity: ${item.quantity}`);
    lines.push(`  Listed price: ${formatPrice(item.product.price)}`);
    if (agreedPrice && !lockedBagPrice) {
      lines.push(`  Agreed price: ${formatPrice(agreedPrice)}`);
    }
    lines.push('');
  });

  lines.push(`Listed total: ${formatPrice(listedTotal)}`);
  lines.push(`Agreed total: *${formatPrice(agreedTotal)}*`);
  lines.push('');
  lines.push('Please help me complete this order. Thank you!');

  const message = lines.join('\n');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encoded}`;
}

// ============================================================
// Utility
// ============================================================

function randomMessage(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Re-use from products.js
function formatPrice(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}
