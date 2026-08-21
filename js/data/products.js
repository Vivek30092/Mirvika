/**
 * MIRVIKA JEWELLERS — PRODUCT DATA
 * ============================================================
 * Central product dataset. Replace with your actual product data.
 * All product information should be maintained here.
 *
 * Fields:
 *   id            - unique product identifier
 *   sku           - stock keeping unit code
 *   name          - display name
 *   category      - main category (Rings, Earrings, etc.)
 *   collection    - collection name
 *   description   - short description
 *   longDesc      - long description for product page
 *   price         - listed price (INR)
 *   minOfferPrice - minimum acceptable offer price (MVP: client-side)
 *   images        - array of image paths [primary, secondary, ...]
 *   material      - primary metal
 *   purity        - gold purity (e.g. "18K", "22K")
 *   weight        - weight in grams
 *   stone         - stone description
 *   dimensions    - size/dimensions string
 *   stock         - in stock boolean
 *   tags          - array of tags for search and filtering
 *   occasion      - array of occasions
 *   isBestseller  - featured in bestsellers
 *   isNew         - show "new" badge
 *   bargainingEnabled - allow price negotiation
 */

const PRODUCTS = [
  {
    id: 'MJ001',
    sku: 'MJ-RNG-001',
    name: 'Aurelia Solitaire Ring',
    category: 'Rings',
    collection: 'Timeless Edit',
    description: '18K gold ring with a brilliant-cut lab-grown diamond.',
    longDesc: 'The Aurelia Solitaire Ring is a testament to quiet luxury. Set in polished 18K champagne gold, it features a brilliant-cut lab-grown stone that catches every light beautifully. Classic in proportion, personal in feeling — designed to be worn every day and treasured forever.',
    price: 18900,
    minOfferPrice: 16500,
    images: [
      'assets/images/prod_aurelia_ring.jpg',
      'assets/images/col_rings.jpg',
    ],
    material: '18K Gold',
    purity: '18K (750)',
    weight: '3.2g',
    stone: 'Lab-grown Diamond, 0.5ct, VS1, F',
    dimensions: 'Available in sizes 5–18',
    stock: true,
    tags: ['ring', 'solitaire', 'gold', 'diamond', 'lab-grown', 'engagement', 'everyday', 'minimal'],
    occasion: ['Everyday', 'Wedding', 'Anniversary'],
    isBestseller: true,
    isNew: false,
    bargainingEnabled: true,
  },
  {
    id: 'MJ002',
    sku: 'MJ-ERG-001',
    name: 'Mira Pearl Drop Earrings',
    category: 'Earrings',
    collection: 'Mira Edit',
    description: 'Gold earrings with elongated freshwater pearl drops.',
    longDesc: 'The Mira Pearl Drop Earrings bring softness and grace to any occasion. Hammered gold discs hold luminous freshwater pearls suspended on delicate chains, creating gentle movement with every step. Understated, elegant, entirely yours.',
    price: 12900,
    minOfferPrice: 11000,
    images: [
      'assets/images/prod_mira_earrings.jpg',
      'assets/images/col_earrings.jpg',
    ],
    material: '18K Gold',
    purity: '18K (750)',
    weight: '2.8g per pair',
    stone: 'Freshwater Pearl, AAA Grade',
    dimensions: 'Drop length: 45mm',
    stock: true,
    tags: ['earrings', 'pearl', 'drop', 'gold', 'bridal', 'elegant', 'party'],
    occasion: ['Wedding', 'Party', 'Anniversary'],
    isBestseller: true,
    isNew: true,
    bargainingEnabled: true,
  },
  {
    id: 'MJ003',
    sku: 'MJ-BRC-001',
    name: 'Celeste Tennis Bracelet',
    category: 'Bracelets',
    collection: 'Celestial',
    description: 'Classic diamond tennis bracelet in 18K champagne gold.',
    longDesc: 'The Celeste Tennis Bracelet is our most loved piece — and for good reason. A continuous line of brilliant-cut lab-grown diamonds set in 18K gold, it sits perfectly against the wrist and complements everything from everyday wear to the most special of occasions.',
    price: 24900,
    minOfferPrice: 21500,
    images: [
      'assets/images/prod_celeste_bracelet.jpg',
      'assets/images/col_bracelets.jpg',
    ],
    material: '18K Gold',
    purity: '18K (750)',
    weight: '7.4g',
    stone: 'Lab-grown Diamonds, 2.0ct total, VS2, G',
    dimensions: 'Length: 17cm (adjustable)',
    stock: true,
    tags: ['bracelet', 'tennis', 'diamond', 'gold', 'lab-grown', 'party', 'wedding'],
    occasion: ['Wedding', 'Party', 'Everyday'],
    isBestseller: true,
    isNew: false,
    bargainingEnabled: true,
  },
  {
    id: 'MJ004',
    sku: 'MJ-PND-001',
    name: 'Liora Emerald Pendant',
    category: 'Pendants',
    collection: 'Celestial',
    description: 'Colombian emerald pendant with diamond halo, 18K gold.',
    longDesc: "The Liora Emerald Pendant is a bold yet refined statement piece. A vivid Colombian emerald is embraced by a crown of sparkling diamonds, suspended from a fine 18K gold chain. Whether worn alone or layered, it brings an unmistakable richness to any neckline.",
    price: 34500,
    minOfferPrice: 30000,
    images: [
      'assets/images/prod_liora_pendant.jpg',
      'assets/images/col_pendants.jpg',
    ],
    material: '18K Gold',
    purity: '18K (750)',
    weight: '4.1g (pendant only)',
    stone: 'Colombian Emerald 1.2ct, Diamond Halo 0.3ct',
    dimensions: 'Pendant: 18mm × 14mm; Chain: 45cm',
    stock: true,
    tags: ['pendant', 'necklace', 'emerald', 'diamond', 'gold', 'statement', 'party', 'gift'],
    occasion: ['Party', 'Wedding', 'Gift'],
    isBestseller: false,
    isNew: true,
    bargainingEnabled: true,
  },
  {
    id: 'MJ005',
    sku: 'MJ-NCK-001',
    name: 'Elara Gold Chain',
    category: 'Chains',
    collection: 'Timeless Edit',
    description: 'Delicate 18K gold trace chain, everyday luxury.',
    longDesc: 'Simplicity at its finest. The Elara Gold Chain is crafted from 18K gold in a fine trace link that lies beautifully against the neck. Perfect worn alone or as the base for your favourite pendant — a piece you will reach for every single morning.',
    price: 8900,
    minOfferPrice: 7500,
    images: [
      'assets/images/col_necklaces.jpg',
      'assets/images/hero_necklace.jpg',
    ],
    material: '18K Gold',
    purity: '18K (750)',
    weight: '2.6g',
    stone: 'None',
    dimensions: '45cm standard length',
    stock: true,
    tags: ['chain', 'necklace', 'gold', 'minimal', 'everyday', 'layering'],
    occasion: ['Everyday', 'Gift'],
    isBestseller: false,
    isNew: false,
    bargainingEnabled: true,
  },
  {
    id: 'MJ006',
    sku: 'MJ-ERG-002',
    name: 'Amara Diamond Hoops',
    category: 'Earrings',
    collection: 'Mira Edit',
    description: 'Diamond pavé hoop earrings in 18K rose-toned gold.',
    longDesc: 'The Amara Diamond Hoops are the kind of earrings you never want to take off. Pavé-set lab-grown diamonds line the outer face of each hoop, creating a continuous shimmer in motion. A modern classic — refined enough for occasions, relaxed enough for every day.',
    price: 16500,
    minOfferPrice: 14200,
    images: [
      'assets/images/prod_amara_hoops.jpg',
      'assets/images/col_earrings.jpg',
    ],
    material: '18K Gold',
    purity: '18K (750)',
    weight: '3.5g per pair',
    stone: 'Lab-grown Diamond pavé, 0.45ct total',
    dimensions: 'Diameter: 22mm',
    stock: true,
    tags: ['earrings', 'hoops', 'diamond', 'gold', 'everyday', 'party', 'pavé'],
    occasion: ['Everyday', 'Party'],
    isBestseller: true,
    isNew: false,
    bargainingEnabled: true,
  },
  {
    id: 'MJ007',
    sku: 'MJ-BNG-001',
    name: 'Noor Heritage Bangle',
    category: 'Bangles',
    collection: 'Heritage',
    description: 'Hand-engraved 22K gold bangle with ruby accents.',
    longDesc: 'The Noor Heritage Bangle draws from centuries of Indian jewellery craftsmanship. Each piece is hand-engraved by master artisans, with delicate floral and paisley motifs running the full circumference. Rubies are hand-set at intervals, adding warmth to the antique gold surface. A piece that connects you to tradition.',
    price: 29900,
    minOfferPrice: 26000,
    images: [
      'assets/images/prod_noor_bangle.jpg',
      'assets/images/col_bangles.jpg',
    ],
    material: '22K Gold',
    purity: '22K (916)',
    weight: '18.5g',
    stone: 'Natural Ruby cabochons (8 stones)',
    dimensions: 'Inner diameter: 2.4 inches (adjustable)',
    stock: true,
    tags: ['bangle', 'gold', 'ruby', 'indian', 'heritage', 'wedding', 'classic', 'traditional'],
    occasion: ['Wedding', 'Festival', 'Gift'],
    isBestseller: true,
    isNew: false,
    bargainingEnabled: true,
  },
  {
    id: 'MJ008',
    sku: 'MJ-RNG-002',
    name: 'Zara Sapphire Ring',
    category: 'Rings',
    collection: 'Celestial',
    description: 'Oval blue sapphire cocktail ring with diamond halo, 18K gold.',
    longDesc: 'The Zara Sapphire Ring is an instant heirloom. A deep cornflower-blue oval sapphire sits within a double row of brilliant diamonds, set in 18K gold with a pavé band. It commands attention effortlessly — the kind of ring that makes people ask.',
    price: 42000,
    minOfferPrice: 37000,
    images: [
      'assets/images/prod_zara_ring.jpg',
      'assets/images/col_rings.jpg',
    ],
    material: '18K Gold',
    purity: '18K (750)',
    weight: '4.8g',
    stone: 'Ceylon Sapphire 2.1ct, Diamond halo 0.5ct',
    dimensions: 'Available in sizes 5–18',
    stock: true,
    tags: ['ring', 'sapphire', 'diamond', 'gold', 'cocktail', 'statement', 'party', 'wedding'],
    occasion: ['Party', 'Wedding', 'Anniversary'],
    isBestseller: false,
    isNew: true,
    bargainingEnabled: true,
  },
  {
    id: 'MJ009',
    sku: 'MJ-NCK-002',
    name: 'Celeste Layered Necklace',
    category: 'Necklaces',
    collection: 'Celestial',
    description: 'Sculptural gold necklace with layered crescent motifs.',
    longDesc: 'The Celeste Layered Necklace is a sculptural delight — interlocking crescent shapes fall in tiers, creating beautiful movement and dimension. Crafted in 18K gold with a matte finish for an editorial, modern feel. Where jewellery becomes art.',
    price: 21500,
    minOfferPrice: 18500,
    images: [
      'assets/images/col_necklaces.jpg',
      'assets/images/hero_necklace.jpg',
    ],
    material: '18K Gold',
    purity: '18K (750)',
    weight: '9.2g',
    stone: 'None',
    dimensions: 'Length: 42cm + extender',
    stock: true,
    tags: ['necklace', 'gold', 'layered', 'statement', 'minimal', 'party', 'contemporary'],
    occasion: ['Party', 'Everyday'],
    isBestseller: false,
    isNew: true,
    bargainingEnabled: true,
  },
  {
    id: 'MJ010',
    sku: 'MJ-BRC-002',
    name: 'Heritage Kada',
    category: 'Bangles',
    collection: 'Heritage',
    description: 'Wide 22K gold kada with Mughal-inspired enamel work.',
    longDesc: 'A celebration of Mughal artistry. The Heritage Kada features wide 22K gold bands with hand-applied meenakari enamel in deep jewel tones, executed by artisans who have practised this craft for generations. Wear it as a single statement piece or stacked.',
    price: 38500,
    minOfferPrice: 34000,
    images: [
      'assets/images/col_bangles.jpg',
      'assets/images/prod_noor_bangle.jpg',
    ],
    material: '22K Gold',
    purity: '22K (916)',
    weight: '32g',
    stone: 'Meenakari enamel (traditional technique)',
    dimensions: 'Width: 28mm; Inner diameter: 2.5 inches',
    stock: true,
    tags: ['bangle', 'kada', 'gold', 'enamel', 'mughal', 'heritage', 'wedding', 'statement'],
    occasion: ['Wedding', 'Festival', 'Gift'],
    isBestseller: false,
    isNew: false,
    bargainingEnabled: true,
  },
  {
    id: 'MJ011',
    sku: 'MJ-PND-002',
    name: 'Liora Star Pendant',
    category: 'Pendants',
    collection: 'Timeless Edit',
    description: 'Celestial star pendant with diamond centre, 18K gold.',
    longDesc: 'The Liora Star Pendant is a modern talisman. A delicately crafted eight-pointed star in 18K gold holds a single brilliant diamond at its centre, catching the light from every angle. Lightweight and wearable every day, meaningful enough for forever.',
    price: 13500,
    minOfferPrice: 11500,
    images: [
      'assets/images/col_pendants.jpg',
      'assets/images/prod_liora_pendant.jpg',
    ],
    material: '18K Gold',
    purity: '18K (750)',
    weight: '2.1g',
    stone: 'Lab-grown Diamond 0.15ct, VS1',
    dimensions: 'Star: 15mm; Chain: 45cm',
    stock: true,
    tags: ['pendant', 'necklace', 'star', 'diamond', 'gold', 'minimal', 'everyday', 'gift'],
    occasion: ['Everyday', 'Gift'],
    isBestseller: false,
    isNew: false,
    bargainingEnabled: true,
  },
  {
    id: 'MJ012',
    sku: 'MJ-ERG-003',
    name: 'Vintage Chandelier Earrings',
    category: 'Earrings',
    collection: 'Heritage',
    description: 'Ornate chandelier earrings inspired by Mughal jewellery.',
    longDesc: 'An ode to old-world grandeur. These chandelier earrings draw inspiration from Mughal court jewellery, with tier upon tier of hand-set stones in sapphire blue and deep ruby, hung from an elaborate gold frame. Perfect for weddings, performances, and moments that call for something truly spectacular.',
    price: 22800,
    minOfferPrice: 19500,
    images: [
      'assets/images/col_earrings.jpg',
      'assets/images/prod_mira_earrings.jpg',
    ],
    material: '18K Gold',
    purity: '18K (750)',
    weight: '12g per pair',
    stone: 'Sapphire & Ruby, semi-precious, 3.2ct total',
    dimensions: 'Drop length: 80mm',
    stock: true,
    tags: ['earrings', 'chandelier', 'gold', 'sapphire', 'ruby', 'wedding', 'statement', 'heritage'],
    occasion: ['Wedding', 'Party', 'Festival'],
    isBestseller: true,
    isNew: false,
    bargainingEnabled: true,
  }
];

// ============================================================
// Helper Utilities
// ============================================================

/** Format price in Indian format ₹XX,XX,XXX */
function formatPrice(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

/** Get a product by ID */
function getProductById(id) {
  return PRODUCTS.find(p => p.id === id) || null;
}

/** Get bestseller products */
function getBestsellers() {
  return PRODUCTS.filter(p => p.isBestseller);
}

/** Get new arrivals */
function getNewArrivals() {
  return PRODUCTS.filter(p => p.isNew);
}

/** Get products by category */
function getByCategory(category) {
  return PRODUCTS.filter(p => p.category.toLowerCase() === category.toLowerCase());
}

/** Search products by query (name, tags, category, collection) */
function searchProducts(query) {
  const q = query.toLowerCase().trim();
  if (!q) return PRODUCTS;
  return PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.collection.toLowerCase().includes(q) ||
    p.tags.some(t => t.includes(q)) ||
    p.description.toLowerCase().includes(q)
  );
}

/** Filter products */
function filterProducts({ category, minPrice, maxPrice, material, occasion, stock } = {}) {
  return PRODUCTS.filter(p => {
    if (category && category !== 'All' && p.category !== category) return false;
    if (minPrice !== undefined && p.price < minPrice) return false;
    if (maxPrice !== undefined && p.price > maxPrice) return false;
    if (material && !p.material.includes(material)) return false;
    if (occasion && !p.occasion.includes(occasion)) return false;
    if (stock !== undefined && p.stock !== stock) return false;
    return true;
  });
}

/** Get recommended products based on quiz answers */
function getRecommendations({ occasion, style, budget }) {
  let results = [...PRODUCTS];

  // Filter by budget
  const budgetMap = {
    'Under ₹5,000':      { max: 5000 },
    '₹5,000–₹15,000':   { min: 5000, max: 15000 },
    '₹15,000–₹30,000':  { min: 15000, max: 30000 },
    '₹30,000+':          { min: 30000 },
  };
  const budgetRange = budgetMap[budget];
  if (budgetRange) {
    if (budgetRange.max) results = results.filter(p => p.price <= budgetRange.max);
    if (budgetRange.min) results = results.filter(p => p.price >= budgetRange.min);
  }

  // Filter by occasion
  if (occasion && occasion !== 'All') {
    const matching = results.filter(p => p.occasion.includes(occasion));
    if (matching.length > 0) results = matching;
  }

  // Style preference affects tag weighting — boost matching products
  const styleTagMap = {
    'Minimal':      ['minimal', 'everyday', 'simple'],
    'Classic':      ['classic', 'solitaire', 'heritage', 'timeless'],
    'Statement':    ['statement', 'chandelier', 'cocktail', 'bold'],
    'Contemporary': ['contemporary', 'modern', 'pavé', 'layered'],
  };
  const styleTags = styleTagMap[style] || [];
  results.sort((a, b) => {
    const aScore = a.tags.filter(t => styleTags.includes(t)).length;
    const bScore = b.tags.filter(t => styleTags.includes(t)).length;
    return bScore - aScore;
  });

  return results.slice(0, 4);
}

/** Get categories list */
const CATEGORIES = ['Rings', 'Earrings', 'Necklaces', 'Bracelets', 'Bangles', 'Chains', 'Pendants'];

/** Get collections */
const COLLECTIONS = {
  'Timeless Edit': 'Classic pieces for every day.',
  'Celestial':     'Statement designs that shine.',
  'Mira Edit':     'Contemporary forms, pure craftsmanship.',
  'Heritage':      'Traditional Indian artistry, reimagined.',
};

// Export for use in other modules
if (typeof module !== 'undefined') {
  module.exports = { PRODUCTS, formatPrice, getProductById, getBestsellers, getNewArrivals, getByCategory, searchProducts, filterProducts, getRecommendations, CATEGORIES, COLLECTIONS };
}
