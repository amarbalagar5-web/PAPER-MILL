export const CATEGORIES = [
  {
    id: 'copier',
    name: 'Copier Paper',
    description: 'High-whiteness smooth sheets engineered for crisp laser and inkjet output.',
    image: './assets/products/cat-copier-paper.jpg',
    imageAlt: 'Unwrapped ream and stacked bright white A4 copier paper on travertine stone',
    hoverSpecs: '75–90 GSM · 500 Sheets / Ream',
    hoverUses: 'Office laser, high-speed duplex printing',
  },
  {
    id: 'art',
    name: 'Art Paper',
    description: 'Acid-free cold-pressed textured cotton rag for watercolor and printmaking.',
    image: './assets/products/cat-art-paper.jpg',
    imageAlt: 'Heavyweight cold-pressed textured art paper with deckle edges on warm limestone',
    hoverSpecs: '300 GSM · 100% Cotton Rag',
    hoverUses: 'Watercolor, gouache, archival intaglio',
  },
  {
    id: 'glossy',
    name: 'Glossy Paper',
    description: 'Mirror-smooth coated finish delivering vivid color depth and sharp detail.',
    image: './assets/products/cat-glossy-paper.jpg',
    imageAlt: 'Fanned smooth high-gloss photographic sheets reflecting soft studio light',
    hoverSpecs: '200–260 GSM · Cast Coated',
    hoverUses: 'Photography, lookbooks, art brochures',
  },
  {
    id: 'matte',
    name: 'Matte Paper',
    description: 'Velvety non-glare coated surface for refined editorial spreads and portfolios.',
    image: './assets/images/hero-cotton-paper.jpg',
    imageAlt: 'Velvety matte ivory paper sheets stacked cleanly in soft natural daylight',
    hoverSpecs: '170–250 GSM · Zero Glare',
    hoverUses: 'Exhibition monographs, design portfolios',
  },
  {
    id: 'kraft',
    name: 'Kraft Paper',
    description: 'Unbleached high-tensile natural fiber sheets and rolls for sustainable packaging.',
    image: './assets/products/cat-kraft-paper.jpg',
    imageAlt: 'Natural brown kraft paper sheets beside a wound kraft roll on pale stone',
    hoverSpecs: '80–220 GSM · Virgin Pine Pulp',
    hoverUses: 'Botanical wrapping, mailers, hang tags',
  },
  {
    id: 'cardstock',
    name: 'Cardstock Paper',
    description: 'Dense structural boards with clean cut edges for invitations and box making.',
    image: './assets/products/cat-cardstock-paper.jpg',
    imageAlt: 'Stepped stack of thick cardstock sheets in cream, sand, oat, and charcoal',
    hoverSpecs: '300–450 GSM · Rigid Core',
    hoverUses: 'Foil stamping, luxury packaging, menus',
  },
  {
    id: 'ivory',
    name: 'Ivory Paper',
    description: 'Warm cream stationery stock milled for formal correspondence and letterpress.',
    image: './assets/images/hero-atelier-stationery.jpg',
    imageAlt: 'Warm ivory folded stationery cards and linen-bound archival notebooks',
    hoverSpecs: '120–240 GSM · Natural Cream',
    hoverUses: 'Calligraphy, wedding suites, stationery',
  },
  {
    id: 'drawing',
    name: 'Drawing Paper',
    description: 'Medium-tooth archival sheets that hold graphite, charcoal, and ink cleanly.',
    image: './assets/products/cat-art-paper.jpg',
    imageAlt: 'Textured fine-tooth drawing paper sheets arranged on stone',
    hoverSpecs: '160–220 GSM · Medium Tooth',
    hoverUses: 'Graphite, charcoal, technical ink pens',
  },
  {
    id: 'butter',
    name: 'Butter Paper',
    description: 'Silky translucent glassine and parchment sheets for interleaving and tracing.',
    image: './assets/products/cat-butter-paper.jpg',
    imageAlt: 'Semi-transparent butter paper sheets softly catching natural backlight',
    hoverSpecs: '45–60 GSM · Acid-Free Glassine',
    hoverUses: 'Artwork interleaving, tracing, bakery wrap',
  },
  {
    id: 'bond',
    name: 'Bond Paper',
    description: 'Crisp cotton-blend archival sheets built for legal deeds, ledgers, and letterheads.',
    image: './assets/images/hero-mill-rolls.jpg',
    imageAlt: 'Wrapped archival bond paper reams and studio rolls in alabaster and sand',
    hoverSpecs: '90–115 GSM · 25% Cotton Blend',
    hoverUses: 'Executive letterheads, certificates, contracts',
  },
];

export const CATALOG_PRODUCTS = [
  {
    id: 'premium-a4-copier',
    categoryId: 'copier',
    paperType: 'Copier Paper',
    name: 'Premium A4 Copier Paper',
    gsm: 80,
    paperSize: 'A4',
    dimensionsMm: '210 × 297 mm',
    paperFinish: 'Smooth',
    sheetQuantity: 500,
    price: 14,
    originalPrice: 18,
    rating: 4.8,
    reviewCount: 214,
    releaseOrder: 4,
    salesCount: 980,
    description:
      'Ultra-bright, dust-free mill sheets calibrated for sharp duplex laser and high-speed inkjet printing.',
    image: './assets/products/cat-copier-paper.jpg',
  },
  {
    id: 'glossy-photo-150',
    categoryId: 'glossy',
    paperType: 'Glossy Paper',
    name: 'Glossy Photo Paper',
    gsm: 150,
    paperSize: 'A4',
    dimensionsMm: '210 × 297 mm',
    paperFinish: 'Glossy',
    sheetQuantity: 100,
    price: 22,
    originalPrice: 28,
    rating: 4.9,
    reviewCount: 168,
    releaseOrder: 6,
    salesCount: 740,
    description:
      'Instant-dry cast-coated photographic sheets engineered for rich color saturation and gallery contrast.',
    image: './assets/products/cat-glossy-paper.jpg',
  },
  {
    id: 'matte-art-170',
    categoryId: 'matte',
    paperType: 'Matte Paper',
    name: 'Matte Art Paper',
    gsm: 170,
    paperSize: 'A4',
    dimensionsMm: '210 × 297 mm',
    paperFinish: 'Matte',
    sheetQuantity: 100,
    price: 26,
    originalPrice: 32,
    rating: 4.8,
    reviewCount: 142,
    releaseOrder: 7,
    salesCount: 620,
    description:
      'Velvety non-reflective mineral coating designed for architectural lookbooks, portfolios, and fine art prints.',
    image: './assets/images/hero-cotton-paper.jpg',
  },
  {
    id: 'premium-cardstock-250',
    categoryId: 'cardstock',
    paperType: 'Cardstock Paper',
    name: 'Premium Cardstock',
    gsm: 250,
    paperSize: 'A4',
    dimensionsMm: '210 × 297 mm',
    paperFinish: 'Matte',
    sheetQuantity: 50,
    price: 32,
    originalPrice: 40,
    rating: 4.9,
    reviewCount: 193,
    releaseOrder: 5,
    salesCount: 810,
    description:
      'Solid-core structural board with crisp die-cut edges tailored for invitations, menus, and luxury sleeves.',
    image: './assets/products/cat-cardstock-paper.jpg',
  },
  {
    id: 'kraft-paper-120',
    categoryId: 'kraft',
    paperType: 'Kraft Paper',
    name: 'Kraft Paper',
    gsm: 120,
    paperSize: 'A3',
    dimensionsMm: '297 × 420 mm',
    paperFinish: 'Textured',
    sheetQuantity: 100,
    price: 24,
    originalPrice: 30,
    rating: 4.7,
    reviewCount: 119,
    releaseOrder: 3,
    salesCount: 530,
    description:
      'Unbleached virgin pine-pulp sheets featuring high tensile tear strength and organic warm fiber texture.',
    image: './assets/products/cat-kraft-paper.jpg',
  },
  {
    id: 'ivory-paper-300',
    categoryId: 'ivory',
    paperType: 'Ivory Paper',
    name: 'Ivory Paper',
    gsm: 300,
    paperSize: 'A4',
    dimensionsMm: '210 × 297 mm',
    paperFinish: 'Textured',
    sheetQuantity: 40,
    price: 38,
    originalPrice: 46,
    rating: 5.0,
    reviewCount: 156,
    releaseOrder: 8,
    salesCount: 670,
    description:
      'Heavyweight warm cream archival cotton-blend stock suited for blind debossing, letterpress, and certificates.',
    image: './assets/images/hero-atelier-stationery.jpg',
  },
  {
    id: 'cotton-art-300',
    categoryId: 'art',
    paperType: 'Art Paper',
    name: 'Cold-Pressed Cotton Art Paper',
    gsm: 300,
    paperSize: 'A3',
    dimensionsMm: '297 × 420 mm',
    paperFinish: 'Textured',
    sheetQuantity: 25,
    price: 48,
    originalPrice: 58,
    rating: 4.9,
    reviewCount: 98,
    releaseOrder: 9,
    salesCount: 410,
    description:
      'Mould-made 100% cotton rag sheets with subtle deckle edges for watercolor washes and intaglio printing.',
    image: './assets/products/cat-art-paper.jpg',
  },
  {
    id: 'drawing-sketch-180',
    categoryId: 'drawing',
    paperType: 'Drawing Paper',
    name: 'Fine-Tooth Drawing Paper',
    gsm: 180,
    paperSize: 'A3',
    dimensionsMm: '297 × 420 mm',
    paperFinish: 'Textured',
    sheetQuantity: 40,
    price: 28,
    originalPrice: 34,
    rating: 4.8,
    reviewCount: 131,
    releaseOrder: 2,
    salesCount: 490,
    description:
      'Acid-free medium-tooth surface built for crisp graphite shading, charcoal layering, and technical ink.',
    image: './assets/products/cat-art-paper.jpg',
  },
  {
    id: 'butter-glassine-55',
    categoryId: 'butter',
    paperType: 'Butter Paper',
    name: 'Archival Butter Paper',
    gsm: 55,
    paperSize: 'A4',
    dimensionsMm: '210 × 297 mm',
    paperFinish: 'Smooth',
    sheetQuantity: 100,
    price: 19,
    originalPrice: 24,
    rating: 4.7,
    reviewCount: 84,
    releaseOrder: 1,
    salesCount: 360,
    description:
      'Smooth semi-transparent glassine parchment ideal for artwork interleaving, architectural tracing, and wrap.',
    image: './assets/products/cat-butter-paper.jpg',
  },
  {
    id: 'executive-bond-100',
    categoryId: 'bond',
    paperType: 'Bond Paper',
    name: 'Executive Cotton Bond Paper',
    gsm: 100,
    paperSize: 'A4',
    dimensionsMm: '210 × 297 mm',
    paperFinish: 'Smooth',
    sheetQuantity: 250,
    price: 36,
    originalPrice: 44,
    rating: 4.9,
    reviewCount: 107,
    releaseOrder: 10,
    salesCount: 580,
    description:
      'Crisp 25% cotton archival bond sheets engineered for executive letterheads, legal deeds, and stationery.',
    image: './assets/images/hero-mill-rolls.jpg',
  },
  {
    id: 'architectural-a0-drawing',
    categoryId: 'drawing',
    paperType: 'Drawing Paper',
    name: 'Architectural A0 Drafting Paper',
    gsm: 200,
    paperSize: 'A0',
    dimensionsMm: '841 × 1189 mm',
    paperFinish: 'Matte',
    sheetQuantity: 20,
    price: 56,
    originalPrice: 68,
    rating: 4.9,
    reviewCount: 74,
    releaseOrder: 13,
    salesCount: 290,
    description:
      'Large-format archival drafting stock with low-glare matte grain built for elevations, blueprints, and studio plots.',
    image: './assets/products/cat-art-paper.jpg',
  },
  {
    id: 'studio-a1-glossy-proof',
    categoryId: 'glossy',
    paperType: 'Glossy Paper',
    name: 'Studio A1 Glossy Proofing Sheet',
    gsm: 160,
    paperSize: 'A1',
    dimensionsMm: '594 × 841 mm',
    paperFinish: 'Glossy',
    sheetQuantity: 25,
    price: 52,
    originalPrice: 64,
    rating: 4.8,
    reviewCount: 63,
    releaseOrder: 14,
    salesCount: 340,
    description:
      'Wide-format high-gloss microporous resin sheet engineered for exhibition posters and true-tone color proofs.',
    image: './assets/products/cat-glossy-paper.jpg',
  },
  {
    id: 'gallery-a2-cotton-rag',
    categoryId: 'art',
    paperType: 'Art Paper',
    name: 'Gallery A2 Textured Cotton Rag',
    gsm: 320,
    paperSize: 'A2',
    dimensionsMm: '420 × 594 mm',
    paperFinish: 'Textured',
    sheetQuantity: 15,
    price: 62,
    originalPrice: 76,
    rating: 5.0,
    reviewCount: 51,
    releaseOrder: 15,
    salesCount: 245,
    description:
      'Heavyweight mould-made cotton rag sheets in gallery A2 proportions for archival giclée editions and lithographs.',
    image: './assets/products/cat-art-paper.jpg',
  },
  {
    id: 'atelier-a5-parchment',
    categoryId: 'butter',
    paperType: 'Butter Paper',
    name: 'Atelier A5 Tracing Butter Paper',
    gsm: 65,
    paperSize: 'A5',
    dimensionsMm: '148 × 210 mm',
    paperFinish: 'Smooth',
    sheetQuantity: 150,
    price: 16,
    originalPrice: 20,
    rating: 4.8,
    reviewCount: 92,
    releaseOrder: 12,
    salesCount: 695,
    description:
      'Compact translucent butter paper pads tailored for invitation overlays, studio notes, and calligraphy guides.',
    image: './assets/products/cat-butter-paper.jpg',
  },
  {
    id: 'square-custom-matte-board',
    categoryId: 'matte',
    paperType: 'Matte Paper',
    name: 'Custom Square Matte Portfolio Stock',
    gsm: 240,
    paperSize: 'Custom',
    dimensionsMm: '250 × 250 mm',
    paperFinish: 'Matte',
    sheetQuantity: 50,
    price: 34,
    originalPrice: 42,
    rating: 4.9,
    reviewCount: 88,
    releaseOrder: 11,
    salesCount: 465,
    description:
      'Precision-trimmed square custom-dimension matte stock designed for square lookbooks, vinyl inserts, and print editions.',
    image: './assets/images/hero-cotton-paper.jpg',
  },
];

export const PRODUCTS = Object.fromEntries(
  CATALOG_PRODUCTS.map((product) => [product.id, product])
);

export const PRICING_PACKAGES = [
  {
    id: 'pkg-basic',
    tierLabel: 'Package 1 – Basic',
    name: 'Basic',
    fullTitle: 'Basic Paper Package',
    tagline: 'Everyday reliable copier stock calibrated for clean office and monochrome home printing.',
    sheetQuantity: 500,
    sheetLabel: '500 sheets',
    gsm: 70,
    dimensionsMm: '210 × 297 mm',
    price: 249,
    currency: 'INR',
    isPopular: false,
    badge: '',
    image: './assets/products/pkg-basic.jpg',
    imageAlt: 'Single wrapped 500-sheet ream of 70 GSM white A4 copier paper on travertine stone',
    features: [
      '500 sheets',
      '70 GSM',
      'A4 size – 210 × 297 mm',
      'Standard white copier paper',
    ],
    contents: [
      '1 × Sealed Ream (500 sheets total)',
      '70 GSM standard white copier paper grade',
      'A4 precision cut (210 × 297 mm)',
      'Jam-resistant curl-controlled finish for inkjet & laser printers',
      'Moisture-barrier protective kraft band and outer wrap',
    ],
  },
  {
    id: 'pkg-professional',
    tierLabel: 'Package 2 – Professional',
    name: 'Professional',
    fullTitle: 'Professional Paper Package',
    tagline: 'Dual-ream studio printing grade engineered for sharp double-sided color reports and client decks.',
    sheetQuantity: 1000,
    sheetLabel: '1,000 sheets',
    gsm: 80,
    dimensionsMm: '210 × 297 mm',
    price: 499,
    currency: 'INR',
    isPopular: true,
    badge: 'Most Popular',
    image: './assets/products/pkg-professional.jpg',
    imageAlt: 'Two stacked A4 80 GSM smooth printing paper reams beside fanned bright sheets',
    features: [
      '1,000 sheets',
      '80 GSM',
      'A4 size – 210 × 297 mm',
      'Premium smooth finish',
      'High-quality printing paper',
    ],
    contents: [
      '2 × Sealed Reams (1,000 sheets total)',
      '80 GSM premium smooth-calendered studio stock',
      'A4 precision cut (210 × 297 mm)',
      'High opacity for crisp duplex laser & inkjet printing',
      'Dust-free archival kraft packaging with corner protection',
    ],
  },
  {
    id: 'pkg-premium',
    tierLabel: 'Package 3 – Premium',
    name: 'Premium',
    fullTitle: 'Premium Paper Package',
    tagline: 'Five-ream high-brightness heavyweight reserve crafted for proposals, proofs, and high-impact color.',
    sheetQuantity: 2500,
    sheetLabel: '2,500 sheets',
    gsm: 100,
    dimensionsMm: '210 × 297 mm',
    price: 1199,
    currency: 'INR',
    isPopular: false,
    badge: '',
    image: './assets/products/pkg-premium.jpg',
    imageAlt: 'Five archival reams of 100 GSM high-brightness A4 paper in a sand supply box',
    features: [
      '2,500 sheets',
      '100 GSM',
      'A4 size – 210 × 297 mm',
      'Premium quality',
      'High brightness',
      'Professional printing finish',
    ],
    contents: [
      '5 × Sealed Reams (2,500 sheets total)',
      '100 GSM heavyweight luxury printing stock',
      'A4 precision cut (210 × 297 mm)',
      'High optical brightness (CIE 168) for rich color contrast',
      'Reinforced studio mill supply carton with humidity seal',
    ],
  },
];

export function getPricingPackageById(packageId) {
  return PRICING_PACKAGES.find((pkg) => pkg.id === packageId) || null;
}

export const AUTH_STORAGE_KEYS = {
  accounts: 'papercraft_accounts',
  session: 'papercraft_session',
  cart: 'papercraft_cart',
};

export function hashPassword(password) {
  const raw = String(password || '');
  let h1 = 0xdeadbeef ^ raw.length;
  let h2 = 0x41c6ce57 ^ raw.length;
  for (let i = 0; i < raw.length; i += 1) {
    const ch = raw.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `pc_${(h2 >>> 0).toString(16).padStart(8, '0')}${(h1 >>> 0).toString(16).padStart(8, '0')}`;
}

export const DEMO_STUDIO_ACCOUNT = {
  name: 'Elena Vance Studio',
  email: 'atelier@papercraft.example',
  passwordHash: hashPassword('Papercraft2026!'),
};

export function validateEmail(email) {
  const trimmed = String(email || '').trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateLoginCredentials({ email = '', password = '' } = {}) {
  const errors = {};
  const trimmedEmail = String(email).trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!validateEmail(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!String(password)) {
    errors.password = 'Please enter your password.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateRegistrationInput({
  name = '',
  email = '',
  password = '',
  confirmPassword = '',
} = {}) {
  const errors = {};
  const trimmedName = String(name).trim();
  const trimmedEmail = String(email).trim();
  const rawPassword = String(password);
  const rawConfirm = String(confirmPassword);

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name or studio name (at least 2 characters).';
  }
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!validateEmail(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (rawPassword.length < 6) {
    errors.password = 'Password must be at least 6 characters long.';
  }
  if (!rawConfirm || rawConfirm !== rawPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function registerAccount(accounts, { name = '', email = '', password = '' } = {}) {
  const normalizedEmail = String(email).trim().toLowerCase();
  const trimmedName = String(name).trim();
  const list = Array.isArray(accounts) ? accounts : [];

  const exists = list.some(
    (entry) => String(entry.email || '').toLowerCase() === normalizedEmail
  );
  if (exists) {
    return {
      ok: false,
      error: 'An account with this email already exists.',
      accounts: list,
    };
  }

  const created = {
    name: trimmedName,
    email: normalizedEmail,
    passwordHash: hashPassword(password),
  };

  return {
    ok: true,
    accounts: [...list, created],
    user: {
      name: created.name,
      email: created.email,
    },
  };
}

export function authenticateUser(accounts, { email = '', password = '' } = {}) {
  const normalizedEmail = String(email).trim().toLowerCase();
  const candidateHash = hashPassword(password);
  const list = Array.isArray(accounts) ? accounts : [];

  const matched = list.find(
    (entry) =>
      String(entry.email || '').toLowerCase() === normalizedEmail &&
      entry.passwordHash === candidateHash
  );

  if (!matched) {
    return {
      ok: false,
      error: 'Invalid email or password. Please check your credentials.',
    };
  }

  return {
    ok: true,
    user: {
      name: matched.name,
      email: matched.email,
    },
  };
}

export function calculateDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function filterProductsByCategory(products, categoryId) {
  if (!categoryId || categoryId === 'all') {
    return products;
  }
  return products.filter((product) => product.categoryId === categoryId);
}

export function matchesGsmRange(gsm, gsmRange) {
  if (!gsmRange || gsmRange === 'all') {
    return true;
  }
  if (gsmRange === '40-70') return gsm >= 40 && gsm <= 70;
  if (gsmRange === '80-120') return gsm >= 80 && gsm <= 120;
  if (gsmRange === '130-170') return gsm >= 130 && gsm <= 170;
  if (gsmRange === '180-250') return gsm >= 180 && gsm <= 250;
  if (gsmRange === '250+') return gsm >= 250;
  return true;
}

export function filterProducts(products, filters = {}) {
  const {
    categoryId = 'all',
    gsmRange = 'all',
    paperSize = 'all',
    paperFinish = 'all',
    maxPrice = Infinity,
  } = filters;

  const normalizedMaxPrice =
    typeof maxPrice === 'number' && !Number.isNaN(maxPrice) ? maxPrice : Infinity;

  return products.filter((product) => {
    if (categoryId && categoryId !== 'all' && product.categoryId !== categoryId) {
      return false;
    }
    if (!matchesGsmRange(product.gsm, gsmRange)) {
      return false;
    }
    if (paperSize && paperSize !== 'all' && product.paperSize !== paperSize) {
      return false;
    }
    if (paperFinish && paperFinish !== 'all' && product.paperFinish !== paperFinish) {
      return false;
    }
    if (product.price > normalizedMaxPrice) {
      return false;
    }
    return true;
  });
}

export function sortProducts(products, sortBy = 'featured') {
  const list = [...products];
  if (sortBy === 'price-asc') {
    return list.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
  }
  if (sortBy === 'price-desc') {
    return list.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
  }
  if (sortBy === 'new-arrivals') {
    return list.sort((a, b) => (b.releaseOrder || 0) - (a.releaseOrder || 0));
  }
  if (sortBy === 'best-selling') {
    return list.sort((a, b) => (b.salesCount || 0) - (a.salesCount || 0));
  }
  return list;
}

export function getCategoryById(categoryId) {
  return CATEGORIES.find((category) => category.id === categoryId) || null;
}

export function normalizeSlideIndex(index, totalSlides) {
  if (totalSlides <= 0) return 0;
  return ((index % totalSlides) + totalSlides) % totalSlides;
}

export function getNextSlideIndex(currentIndex, totalSlides) {
  return normalizeSlideIndex(currentIndex + 1, totalSlides);
}

export function getPrevSlideIndex(currentIndex, totalSlides) {
  return normalizeSlideIndex(currentIndex - 1, totalSlides);
}

export function addItemToCart(cartItems, product) {
  const existing = cartItems.find((item) => item.id === product.id);
  if (existing) {
    return cartItems.map((item) =>
      item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
    );
  }
  return [...cartItems, { ...product, quantity: 1 }];
}

export function updateCartItemQuantity(cartItems, productId, delta) {
  return cartItems
    .map((item) =>
      item.id === productId ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function getCartTotals(cartItems) {
  return cartItems.reduce(
    (totals, item) => ({
      count: totals.count + item.quantity,
      subtotal: totals.subtotal + item.price * item.quantity,
    }),
    { count: 0, subtotal: 0 }
  );
}

export function formatCurrency(amount, currency = 'USD') {
  const numeric = Number(amount);
  if (currency === 'INR') {
    const formatted = new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0,
    }).format(Math.round(numeric));
    return `₹${formatted}`;
  }
  return `$${numeric.toFixed(2)}`;
}

export function formatCartSubtotal(cartItems) {
  if (!cartItems || cartItems.length === 0) {
    return '$0.00';
  }
  const usdTotal = cartItems
    .filter((item) => (item.currency || 'USD') === 'USD')
    .reduce((sum, item) => sum + item.price * item.quantity, 0);
  const inrTotal = cartItems
    .filter((item) => item.currency === 'INR')
    .reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (inrTotal > 0 && usdTotal > 0) {
    return `${formatCurrency(usdTotal, 'USD')} + ${formatCurrency(inrTotal, 'INR')}`;
  }
  if (inrTotal > 0) {
    return formatCurrency(inrTotal, 'INR');
  }
  return formatCurrency(usdTotal, 'USD');
}

export function formatCopyrightYear(date = new Date()) {
  return String(date.getFullYear());
}

function createStarIcons(doc, rating) {
  const wrapper = doc.createElement('span');
  wrapper.className = 'rating-stars';
  wrapper.setAttribute('aria-hidden', 'true');
  const fullStars = Math.round(rating);

  for (let i = 0; i < 5; i += 1) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = doc.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '13');
    svg.setAttribute('height', '13');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', i < fullStars ? 'currentColor' : 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');

    const polygon = doc.createElementNS(svgNS, 'polygon');
    polygon.setAttribute(
      'points',
      '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2'
    );
    svg.appendChild(polygon);
    wrapper.appendChild(svg);
  }

  return wrapper;
}

function createCheckIcon(doc, className = 'pricing-feature-check') {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = doc.createElementNS(svgNS, 'svg');
  svg.setAttribute('class', className);
  svg.setAttribute('width', '16');
  svg.setAttribute('height', '16');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2.1');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  const polyline = doc.createElementNS(svgNS, 'polyline');
  polyline.setAttribute('points', '20 6 9 17 4 12');
  svg.appendChild(polyline);
  return svg;
}

export function initPapercraftApp(doc = document, win = window) {
  const yearEl = doc.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = formatCopyrightYear();
  }

  // Sticky Header Scroll State
  const header = doc.getElementById('site-header');
  if (header && win) {
    const syncHeaderScroll = () => {
      header.classList.toggle('is-scrolled', win.scrollY > 24);
    };
    syncHeaderScroll();
    win.addEventListener('scroll', syncHeaderScroll, { passive: true });
  }

  // Mobile Hamburger Navigation
  const navToggle = doc.getElementById('nav-toggle-btn');
  const mobileNav = doc.getElementById('mobile-nav');
  if (navToggle && mobileNav) {
    const setMenuOpen = (isOpen) => {
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
      );
      mobileNav.classList.toggle('is-open', isOpen);
      mobileNav.setAttribute('aria-hidden', String(!isOpen));
    };

    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
  }

  // Full-Width 3-Image Hero Carousel
  const carousel = doc.getElementById('hero-carousel');
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll('.hero-slide'));
    const dots = Array.from(carousel.querySelectorAll('.carousel-dot'));
    const prevBtn = doc.getElementById('hero-prev-btn');
    const nextBtn = doc.getElementById('hero-next-btn');
    const totalSlides = slides.length;

    let activeIndex = 0;
    let isHovered = false;
    let autoplayTimer = null;

    const prefersReducedMotion =
      typeof win.matchMedia === 'function' &&
      win.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const goToSlide = (targetIndex) => {
      const nextIndex = normalizeSlideIndex(targetIndex, totalSlides);
      if (nextIndex === activeIndex) return;

      const previousIndex = activeIndex;
      activeIndex = nextIndex;
      carousel.setAttribute('data-active-slide', String(activeIndex));

      slides.forEach((slide, idx) => {
        slide.classList.toggle('is-active', idx === activeIndex);
        slide.classList.toggle('is-leaving', idx === previousIndex);
      });

      dots.forEach((dot, idx) => {
        const selected = idx === activeIndex;
        dot.classList.toggle('is-active', selected);
        dot.setAttribute('aria-selected', String(selected));
      });
    };

    const stopAutoplay = () => {
      if (autoplayTimer !== null) {
        win.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    const startAutoplay = () => {
      stopAutoplay();
      if (prefersReducedMotion || isHovered || totalSlides <= 1) {
        return;
      }
      autoplayTimer = win.setInterval(() => {
        goToSlide(getNextSlideIndex(activeIndex, totalSlides));
      }, 5000);
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goToSlide(getPrevSlideIndex(activeIndex, totalSlides));
        startAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goToSlide(getNextSlideIndex(activeIndex, totalSlides));
        startAutoplay();
      });
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        goToSlide(idx);
        startAutoplay();
      });
    });

    carousel.addEventListener('mouseenter', () => {
      isHovered = true;
      carousel.setAttribute('data-paused', 'true');
      stopAutoplay();
    });

    carousel.addEventListener('mouseleave', () => {
      isHovered = false;
      carousel.setAttribute('data-paused', 'false');
      startAutoplay();
    });

    startAutoplay();
  }

  // Local Storage Helpers (Cart & Studio Auth Session)
  const readJsonStorage = (storage, key, fallback) => {
    if (!storage) return fallback;
    try {
      const raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const writeJsonStorage = (storage, key, value) => {
    if (!storage) return;
    try {
      storage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or sandbox restrictions cleanly
    }
  };

  const removeFromStorage = (storage, key) => {
    if (!storage) return;
    try {
      storage.removeItem(key);
    } catch {
      // Ignore storage restrictions cleanly
    }
  };

  const localStore = win && win.localStorage ? win.localStorage : null;
  const sessionStore = win && win.sessionStorage ? win.sessionStorage : null;

  const getStoredAccounts = () => {
    const saved = readJsonStorage(localStore, AUTH_STORAGE_KEYS.accounts, null);
    if (Array.isArray(saved) && saved.length > 0) {
      return saved;
    }
    const seeded = [DEMO_STUDIO_ACCOUNT];
    writeJsonStorage(localStore, AUTH_STORAGE_KEYS.accounts, seeded);
    return seeded;
  };

  const getActiveSession = () =>
    readJsonStorage(localStore, AUTH_STORAGE_KEYS.session, null) ||
    readJsonStorage(sessionStore, AUTH_STORAGE_KEYS.session, null);

  const saveActiveSession = (user, remember = true) => {
    const payload = {
      name: user.name,
      email: user.email,
      signedInAt: new Date().toISOString(),
    };
    if (remember) {
      writeJsonStorage(localStore, AUTH_STORAGE_KEYS.session, payload);
      removeFromStorage(sessionStore, AUTH_STORAGE_KEYS.session);
    } else {
      writeJsonStorage(sessionStore, AUTH_STORAGE_KEYS.session, payload);
      removeFromStorage(localStore, AUTH_STORAGE_KEYS.session);
    }
    return payload;
  };

  const clearActiveSession = () => {
    removeFromStorage(localStore, AUTH_STORAGE_KEYS.session);
    removeFromStorage(sessionStore, AUTH_STORAGE_KEYS.session);
  };

  // Header & Mobile Auth Sync
  const headerLoginLink = doc.getElementById('header-login-link');
  const headerUserBar = doc.getElementById('header-user-bar');
  const headerUserName = doc.getElementById('header-user-name');
  const headerLogoutBtn = doc.getElementById('header-logout-btn');
  const mobileLoginLink = doc.getElementById('mobile-login-link');
  const mobileLogoutBtn = doc.getElementById('mobile-logout-btn');

  const syncHeaderAuthState = () => {
    const session = getActiveSession();
    const isSignedIn = Boolean(session && session.email);

    if (headerLoginLink) headerLoginLink.hidden = isSignedIn;
    if (headerUserBar) headerUserBar.hidden = !isSignedIn;
    if (headerUserName) headerUserName.textContent = isSignedIn ? session.name : '';

    if (mobileLoginLink) mobileLoginLink.hidden = isSignedIn;
    if (mobileLogoutBtn) {
      mobileLogoutBtn.hidden = !isSignedIn;
      mobileLogoutBtn.textContent = isSignedIn ? `Sign Out (${session.name})` : 'Sign Out';
    }
  };

  const handleSignOut = () => {
    clearActiveSession();
    syncHeaderAuthState();
  };

  if (headerLogoutBtn) {
    headerLogoutBtn.addEventListener('click', handleSignOut);
  }
  if (mobileLogoutBtn) {
    mobileLogoutBtn.addEventListener('click', () => {
      handleSignOut();
      if (navToggle && mobileNav) {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
        mobileNav.setAttribute('aria-hidden', 'true');
      }
    });
  }

  syncHeaderAuthState();

  // Dedicated Login Page Controller (login.html)
  const loginForm = doc.getElementById('login-form');
  const registerForm = doc.getElementById('register-form');
  if (loginForm && registerForm) {
    const tabSignin = doc.getElementById('tab-signin');
    const tabRegister = doc.getElementById('tab-register');
    const authHeading = doc.getElementById('auth-heading');
    const authSubtitle = doc.getElementById('auth-subtitle');
    const authFormsContainer = doc.getElementById('auth-forms-container');
    const activeSessionCard = doc.getElementById('login-active-session');
    const sessionGreeting = doc.getElementById('session-greeting');
    const sessionEmailDisplay = doc.getElementById('session-email-display');
    const loginPageLogoutBtn = doc.getElementById('login-page-logout-btn');

    const loginEmailInput = doc.getElementById('login-email');
    const loginPasswordInput = doc.getElementById('login-password');
    const loginRememberInput = doc.getElementById('login-remember');
    const loginEmailErr = doc.getElementById('login-email-error');
    const loginPasswordErr = doc.getElementById('login-password-error');
    const loginAlert = doc.getElementById('login-form-alert');
    const demoFillBtn = doc.getElementById('demo-fill-btn');
    const toggleLoginPwBtn = doc.getElementById('toggle-login-password');

    const regNameInput = doc.getElementById('register-name');
    const regEmailInput = doc.getElementById('register-email');
    const regPasswordInput = doc.getElementById('register-password');
    const regConfirmInput = doc.getElementById('register-confirm');
    const regNameErr = doc.getElementById('register-name-error');
    const regEmailErr = doc.getElementById('register-email-error');
    const regPasswordErr = doc.getElementById('register-password-error');
    const regConfirmErr = doc.getElementById('register-confirm-error');
    const regAlert = doc.getElementById('register-form-alert');
    const toggleRegPwBtn = doc.getElementById('toggle-register-password');

    const setFieldError = (inputEl, errorEl, message) => {
      if (inputEl) {
        inputEl.setAttribute('aria-invalid', message ? 'true' : 'false');
      }
      if (errorEl) {
        errorEl.textContent = message || '';
        errorEl.hidden = !message;
      }
    };

    const clearAllAuthErrors = () => {
      setFieldError(loginEmailInput, loginEmailErr, '');
      setFieldError(loginPasswordInput, loginPasswordErr, '');
      setFieldError(regNameInput, regNameErr, '');
      setFieldError(regEmailInput, regEmailErr, '');
      setFieldError(regPasswordInput, regPasswordErr, '');
      setFieldError(regConfirmInput, regConfirmErr, '');
      if (loginAlert) {
        loginAlert.textContent = '';
        loginAlert.hidden = true;
      }
      if (regAlert) {
        regAlert.textContent = '';
        regAlert.hidden = true;
      }
    };

    const renderLoginPageSessionState = () => {
      const currentSession = getActiveSession();
      const signedIn = Boolean(currentSession && currentSession.email);
      if (activeSessionCard && authFormsContainer) {
        activeSessionCard.hidden = !signedIn;
        authFormsContainer.hidden = signedIn;
      }
      if (signedIn && sessionGreeting && sessionEmailDisplay) {
        sessionGreeting.textContent = `Welcome back, ${currentSession.name}`;
        sessionEmailDisplay.textContent = `Signed in as ${currentSession.email}. Your studio cart and account preferences remain active.`;
      }
    };

    const setAuthMode = (mode) => {
      const isRegister = mode === 'register';
      clearAllAuthErrors();
      if (tabSignin) {
        tabSignin.classList.toggle('is-active', !isRegister);
        tabSignin.setAttribute('aria-selected', String(!isRegister));
      }
      if (tabRegister) {
        tabRegister.classList.toggle('is-active', isRegister);
        tabRegister.setAttribute('aria-selected', String(isRegister));
      }
      loginForm.hidden = isRegister;
      registerForm.hidden = !isRegister;

      if (authHeading) {
        authHeading.textContent = isRegister ? 'Create your studio account' : 'Sign in to PAPERCRAFT';
      }
      if (authSubtitle) {
        authSubtitle.textContent = isRegister
          ? 'Register your design studio or office for streamlined archival ream orders.'
          : 'Enter your studio credentials below or create a new account to continue.';
      }
    };

    const wirePasswordToggle = (btn, input) => {
      if (!btn || !input) return;
      btn.addEventListener('click', () => {
        const nextType = input.type === 'password' ? 'text' : 'password';
        input.type = nextType;
        const showing = nextType === 'text';
        btn.textContent = showing ? 'Hide' : 'Show';
        btn.setAttribute('aria-pressed', String(showing));
        btn.setAttribute('aria-label', showing ? 'Hide password' : 'Show password');
      });
    };

    wirePasswordToggle(toggleLoginPwBtn, loginPasswordInput);
    wirePasswordToggle(toggleRegPwBtn, regPasswordInput);

    if (tabSignin) tabSignin.addEventListener('click', () => setAuthMode('signin'));
    if (tabRegister) tabRegister.addEventListener('click', () => setAuthMode('register'));

    if (demoFillBtn && loginEmailInput && loginPasswordInput) {
      demoFillBtn.addEventListener('click', () => {
        loginEmailInput.value = DEMO_STUDIO_ACCOUNT.email;
        loginPasswordInput.value = 'Papercraft2026!';
        clearAllAuthErrors();
      });
    }

    if (loginPageLogoutBtn) {
      loginPageLogoutBtn.addEventListener('click', () => {
        clearActiveSession();
        renderLoginPageSessionState();
      });
    }

    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearAllAuthErrors();

      const email = loginEmailInput ? loginEmailInput.value : '';
      const password = loginPasswordInput ? loginPasswordInput.value : '';
      const validation = validateLoginCredentials({ email, password });

      if (!validation.valid) {
        setFieldError(loginEmailInput, loginEmailErr, validation.errors.email);
        setFieldError(loginPasswordInput, loginPasswordErr, validation.errors.password);
        return;
      }

      const accounts = getStoredAccounts();
      const authResult = authenticateUser(accounts, { email, password });
      if (!authResult.ok) {
        if (loginAlert) {
          loginAlert.textContent = authResult.error;
          loginAlert.hidden = false;
        }
        return;
      }

      const remember = loginRememberInput ? loginRememberInput.checked : true;
      saveActiveSession(authResult.user, remember);
      if (win && win.location) {
        win.location.assign('./index.html');
      } else {
        renderLoginPageSessionState();
      }
    });

    registerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearAllAuthErrors();

      const name = regNameInput ? regNameInput.value : '';
      const email = regEmailInput ? regEmailInput.value : '';
      const password = regPasswordInput ? regPasswordInput.value : '';
      const confirmPassword = regConfirmInput ? regConfirmInput.value : '';

      const validation = validateRegistrationInput({
        name,
        email,
        password,
        confirmPassword,
      });

      if (!validation.valid) {
        setFieldError(regNameInput, regNameErr, validation.errors.name);
        setFieldError(regEmailInput, regEmailErr, validation.errors.email);
        setFieldError(regPasswordInput, regPasswordErr, validation.errors.password);
        setFieldError(regConfirmInput, regConfirmErr, validation.errors.confirmPassword);
        return;
      }

      const accounts = getStoredAccounts();
      const regResult = registerAccount(accounts, { name, email, password });
      if (!regResult.ok) {
        if (regAlert) {
          regAlert.textContent = regResult.error;
          regAlert.hidden = false;
        }
        return;
      }

      writeJsonStorage(localStore, AUTH_STORAGE_KEYS.accounts, regResult.accounts);
      saveActiveSession(regResult.user, true);
      if (win && win.location) {
        win.location.assign('./index.html');
      } else {
        renderLoginPageSessionState();
      }
    });

    renderLoginPageSessionState();
  }

  // Shopping Cart Drawer + Toast Notification State
  const storedCart = readJsonStorage(localStore, AUTH_STORAGE_KEYS.cart, []);
  let cartItems = Array.isArray(storedCart) ? storedCart : [];
  let toastTimer = null;

  const cartOpenBtn = doc.getElementById('cart-open-btn');
  const cartCloseBtn = doc.getElementById('cart-close-btn');
  const cartBackdrop = doc.getElementById('cart-backdrop');
  const cartDrawer = doc.getElementById('cart-drawer');
  const cartCountEl = doc.getElementById('cart-count');
  const cartEmptyMsg = doc.getElementById('cart-empty-msg');
  const cartItemsList = doc.getElementById('cart-items-list');
  const cartSubtotalEl = doc.getElementById('cart-subtotal');
  const cartBrowseLink = doc.getElementById('cart-browse-link');

  const cartToast = doc.getElementById('cart-toast');
  const cartToastMsg = doc.getElementById('cart-toast-message');
  const cartToastViewBtn = doc.getElementById('cart-toast-view-btn');

  const setCartOpen = (isOpen) => {
    if (!cartDrawer || !cartBackdrop || !cartOpenBtn) return;
    cartDrawer.classList.toggle('is-open', isOpen);
    cartDrawer.setAttribute('aria-hidden', String(!isOpen));
    cartBackdrop.hidden = !isOpen;
    cartOpenBtn.setAttribute('aria-expanded', String(isOpen));
  };

  const hideToastNotification = () => {
    if (!cartToast) return;
    cartToast.classList.remove('is-visible');
    cartToast.setAttribute('aria-hidden', 'true');
    if (toastTimer !== null) {
      win.clearTimeout(toastTimer);
      toastTimer = null;
    }
  };

  const scheduleToastDismiss = () => {
    if (toastTimer !== null) {
      win.clearTimeout(toastTimer);
    }
    toastTimer = win.setTimeout(() => {
      hideToastNotification();
    }, 5000);
  };

  const showToastNotification = (productName, itemQty) => {
    if (!cartToast || !cartToastMsg) return;
    cartToastMsg.textContent = `Added ${productName} to cart (Qty: ${itemQty})`;
    cartToast.classList.add('is-visible');
    cartToast.setAttribute('aria-hidden', 'false');
    scheduleToastDismiss();
  };

  if (cartToast) {
    cartToast.addEventListener('mouseenter', () => {
      if (toastTimer !== null) {
        win.clearTimeout(toastTimer);
        toastTimer = null;
      }
    });
    cartToast.addEventListener('mouseleave', () => {
      if (cartToast.classList.contains('is-visible')) {
        scheduleToastDismiss();
      }
    });
    cartToast.addEventListener('focusin', () => {
      if (toastTimer !== null) {
        win.clearTimeout(toastTimer);
        toastTimer = null;
      }
    });
    cartToast.addEventListener('focusout', () => {
      if (cartToast.classList.contains('is-visible')) {
        scheduleToastDismiss();
      }
    });
  }

  const animateCartCount = () => {
    if (!cartCountEl) return;
    cartCountEl.classList.remove('is-updated');
    void cartCountEl.offsetWidth;
    cartCountEl.classList.add('is-updated');
  };

  const handleAddToCart = (product) => {
    cartItems = addItemToCart(cartItems, product);
    renderCart();
    animateCartCount();
    const addedItem = cartItems.find((entry) => entry.id === product.id);
    showToastNotification(product.name, addedItem ? addedItem.quantity : 1);
  };

  const renderCart = () => {
    writeJsonStorage(localStore, AUTH_STORAGE_KEYS.cart, cartItems);
    const totals = getCartTotals(cartItems);
    if (cartCountEl) {
      cartCountEl.textContent = String(totals.count);
    }
    if (cartOpenBtn) {
      cartOpenBtn.setAttribute(
        'aria-label',
        `Open shopping cart, ${totals.count} ${totals.count === 1 ? 'item' : 'items'}`
      );
    }
    if (cartSubtotalEl) {
      cartSubtotalEl.textContent = formatCartSubtotal(cartItems);
    }
    if (!cartEmptyMsg || !cartItemsList) return;

    if (cartItems.length === 0) {
      cartEmptyMsg.hidden = false;
      cartItemsList.hidden = true;
      cartItemsList.innerHTML = '';
      return;
    }

    cartEmptyMsg.hidden = true;
    cartItemsList.hidden = false;
    cartItemsList.innerHTML = '';

    cartItems.forEach((item) => {
      const li = doc.createElement('li');
      li.className = 'cart-item-row';

      const info = doc.createElement('div');
      const nameEl = doc.createElement('p');
      nameEl.className = 'cart-item-name';
      nameEl.textContent = item.name;

      const priceEl = doc.createElement('p');
      priceEl.className = 'cart-item-price tabular';
      priceEl.textContent = `${formatCurrency(item.price, item.currency || 'USD')} · ${item.gsm} GSM`;

      info.append(nameEl, priceEl);

      const qtyControls = doc.createElement('div');
      qtyControls.className = 'cart-qty-controls';

      const minusBtn = doc.createElement('button');
      minusBtn.type = 'button';
      minusBtn.className = 'cart-qty-btn';
      minusBtn.setAttribute('aria-label', `Decrease quantity of ${item.name}`);
      minusBtn.textContent = '−';
      minusBtn.addEventListener('click', () => {
        cartItems = updateCartItemQuantity(cartItems, item.id, -1);
        renderCart();
      });

      const qtySpan = doc.createElement('span');
      qtySpan.className = 'tabular';
      qtySpan.textContent = String(item.quantity);

      const plusBtn = doc.createElement('button');
      plusBtn.type = 'button';
      plusBtn.className = 'cart-qty-btn';
      plusBtn.setAttribute('aria-label', `Increase quantity of ${item.name}`);
      plusBtn.textContent = '+';
      plusBtn.addEventListener('click', () => {
        cartItems = updateCartItemQuantity(cartItems, item.id, 1);
        renderCart();
      });

      qtyControls.append(minusBtn, qtySpan, plusBtn);
      li.append(info, qtyControls);
      cartItemsList.append(li);
    });
  };

  if (cartOpenBtn) {
    cartOpenBtn.addEventListener('click', () => setCartOpen(true));
  }
  if (cartCloseBtn) {
    cartCloseBtn.addEventListener('click', () => setCartOpen(false));
  }
  if (cartBackdrop) {
    cartBackdrop.addEventListener('click', () => setCartOpen(false));
  }
  if (cartBrowseLink) {
    cartBrowseLink.addEventListener('click', () => setCartOpen(false));
  }
  if (cartToastViewBtn) {
    cartToastViewBtn.addEventListener('click', () => {
      hideToastNotification();
      setCartOpen(true);
    });
  }

  // Product Details Modal
  let modalProduct = null;
  const productModal = doc.getElementById('product-modal');
  const modalBackdrop = doc.getElementById('product-modal-backdrop');
  const modalCloseBtn = doc.getElementById('product-modal-close');
  const modalImg = doc.getElementById('modal-product-img');
  const modalType = doc.getElementById('modal-product-type');
  const modalName = doc.getElementById('modal-product-name');
  const modalRating = doc.getElementById('modal-product-rating');
  const modalPrice = doc.getElementById('modal-product-price');
  const modalOriginal = doc.getElementById('modal-product-original');
  const modalDiscount = doc.getElementById('modal-product-discount');
  const modalDesc = doc.getElementById('modal-product-desc');
  const modalSpecGsm = doc.getElementById('modal-spec-gsm');
  const modalSpecDim = doc.getElementById('modal-spec-dim');
  const modalSpecQty = doc.getElementById('modal-spec-qty');
  const modalSpecType = doc.getElementById('modal-spec-type');
  const modalAddBtn = doc.getElementById('modal-add-to-cart');

  const closeProductModal = () => {
    if (!productModal || !modalBackdrop) return;
    productModal.classList.remove('is-open');
    productModal.setAttribute('aria-hidden', 'true');
    modalBackdrop.hidden = true;
  };

  const openProductModal = (product) => {
    if (!productModal || !modalBackdrop) return;
    modalProduct = product;
    const discount = calculateDiscountPercent(product.price, product.originalPrice);

    if (modalImg) {
      modalImg.src = product.image;
      modalImg.alt = product.name;
    }
    if (modalType) modalType.textContent = `${product.paperType} · ${product.paperFinish}`;
    if (modalName) modalName.textContent = product.name;
    if (modalPrice) modalPrice.textContent = formatCurrency(product.price);
    if (modalOriginal) modalOriginal.textContent = formatCurrency(product.originalPrice);
    if (modalDiscount) modalDiscount.textContent = `${discount}% off`;
    if (modalDesc) modalDesc.textContent = product.description;
    if (modalSpecGsm) modalSpecGsm.textContent = `${product.gsm} GSM`;
    if (modalSpecDim) {
      modalSpecDim.textContent = product.paperSize
        ? `${product.paperSize} (${product.dimensionsMm})`
        : product.dimensionsMm;
    }
    if (modalSpecQty) modalSpecQty.textContent = `${product.sheetQuantity} Sheets`;
    if (modalSpecType) modalSpecType.textContent = `${product.paperType} · ${product.paperFinish}`;

    if (modalRating) {
      modalRating.innerHTML = '';
      const stars = createStarIcons(doc, product.rating);
      const val = doc.createElement('span');
      val.className = 'rating-value tabular';
      val.textContent = product.rating.toFixed(1);
      const count = doc.createElement('span');
      count.className = 'tabular';
      count.textContent = `(${product.reviewCount} reviews)`;
      modalRating.append(stars, val, count);
    }

    modalBackdrop.hidden = false;
    productModal.classList.add('is-open');
    productModal.setAttribute('aria-hidden', 'false');
  };

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProductModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', closeProductModal);
  }
  if (modalAddBtn) {
    modalAddBtn.addEventListener('click', () => {
      if (modalProduct) {
        handleAddToCart(modalProduct);
        closeProductModal();
      }
    });
  }

  // Package Contents Modal
  let modalPackage = null;
  const packageModal = doc.getElementById('package-modal');
  const pkgModalBackdrop = doc.getElementById('package-modal-backdrop');
  const pkgModalCloseBtn = doc.getElementById('package-modal-close');
  const pkgModalImg = doc.getElementById('pkg-modal-img');
  const pkgModalTier = doc.getElementById('pkg-modal-tier');
  const pkgModalBadge = doc.getElementById('pkg-modal-badge');
  const pkgModalTitle = doc.getElementById('pkg-modal-title');
  const pkgModalPrice = doc.getElementById('pkg-modal-price');
  const pkgModalUnit = doc.getElementById('pkg-modal-unit');
  const pkgModalDesc = doc.getElementById('pkg-modal-desc');
  const pkgModalContents = doc.getElementById('pkg-modal-contents');
  const pkgModalAddBtn = doc.getElementById('pkg-modal-add-to-cart');

  const closePackageModal = () => {
    if (!packageModal || !pkgModalBackdrop) return;
    packageModal.classList.remove('is-open');
    packageModal.setAttribute('aria-hidden', 'true');
    pkgModalBackdrop.hidden = true;
  };

  const openPackageModal = (pkg) => {
    if (!packageModal || !pkgModalBackdrop) return;
    modalPackage = pkg;

    if (pkgModalImg) {
      pkgModalImg.src = pkg.image;
      pkgModalImg.alt = pkg.imageAlt;
    }
    if (pkgModalTier) pkgModalTier.textContent = pkg.tierLabel;
    if (pkgModalBadge) {
      pkgModalBadge.hidden = !pkg.isPopular;
      pkgModalBadge.textContent = pkg.badge || 'Most Popular';
    }
    if (pkgModalTitle) pkgModalTitle.textContent = pkg.fullTitle;
    if (pkgModalPrice) pkgModalPrice.textContent = formatCurrency(pkg.price, pkg.currency);
    if (pkgModalUnit) {
      pkgModalUnit.textContent = `${pkg.sheetLabel} · ${pkg.gsm} GSM · ${pkg.dimensionsMm}`;
    }
    if (pkgModalDesc) pkgModalDesc.textContent = pkg.tagline;

    if (pkgModalContents) {
      pkgModalContents.innerHTML = '';
      pkg.contents.forEach((line) => {
        const li = doc.createElement('li');
        li.className = 'pkg-contents-item';
        const icon = createCheckIcon(doc, 'pricing-feature-check');
        const text = doc.createElement('span');
        text.textContent = line;
        li.append(icon, text);
        pkgModalContents.append(li);
      });
    }

    pkgModalBackdrop.hidden = false;
    packageModal.classList.add('is-open');
    packageModal.setAttribute('aria-hidden', 'false');
  };

  if (pkgModalCloseBtn) {
    pkgModalCloseBtn.addEventListener('click', closePackageModal);
  }
  if (pkgModalBackdrop) {
    pkgModalBackdrop.addEventListener('click', closePackageModal);
  }
  if (pkgModalAddBtn) {
    pkgModalAddBtn.addEventListener('click', () => {
      if (modalPackage) {
        handleAddToCart({
          id: modalPackage.id,
          name: modalPackage.fullTitle,
          gsm: modalPackage.gsm,
          price: modalPackage.price,
          currency: modalPackage.currency,
        });
        closePackageModal();
      }
    });
  }

  doc.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (cartDrawer && cartDrawer.classList.contains('is-open')) {
        setCartOpen(false);
      }
      if (productModal && productModal.classList.contains('is-open')) {
        closeProductModal();
      }
      if (packageModal && packageModal.classList.contains('is-open')) {
        closePackageModal();
      }
    }
  });

  // Filtered & Sorted Product Catalog
  const DEFAULT_MAX_PRICE = 65;
  let activeCategoryId = 'all';
  let activeGsmRange = 'all';
  let activePaperSize = 'all';
  let activePaperFinish = 'all';
  let activeMaxPrice = DEFAULT_MAX_PRICE;
  let activeSortBy = 'featured';

  const filterBar = doc.getElementById('category-filter-bar');
  const productsGrid = doc.getElementById('products-grid');
  const shopSummary = doc.getElementById('shop-result-summary');
  const resetCategoryBtn = doc.getElementById('reset-category-btn');
  const shopSection = doc.getElementById('shop');
  const gsmSelect = doc.getElementById('filter-gsm-select');
  const sizeSelect = doc.getElementById('filter-size-select');
  const finishSelect = doc.getElementById('filter-finish-select');
  const priceRangeInput = doc.getElementById('filter-price-range');
  const priceValueEl = doc.getElementById('filter-price-value');
  const sortSelect = doc.getElementById('shop-sort-select');
  const emptyStateEl = doc.getElementById('shop-empty-state');
  const emptyResetBtn = doc.getElementById('empty-reset-btn');

  const syncPriceRangeReadout = () => {
    if (priceValueEl) {
      priceValueEl.textContent = `Up to $${activeMaxPrice}`;
    }
  };

  const hasActiveFilters = () =>
    activeCategoryId !== 'all' ||
    activeGsmRange !== 'all' ||
    activePaperSize !== 'all' ||
    activePaperFinish !== 'all' ||
    activeMaxPrice < DEFAULT_MAX_PRICE ||
    activeSortBy !== 'featured';

  const resetAllFilters = () => {
    activeCategoryId = 'all';
    activeGsmRange = 'all';
    activePaperSize = 'all';
    activePaperFinish = 'all';
    activeMaxPrice = DEFAULT_MAX_PRICE;
    activeSortBy = 'featured';

    if (gsmSelect) gsmSelect.value = 'all';
    if (sizeSelect) sizeSelect.value = 'all';
    if (finishSelect) finishSelect.value = 'all';
    if (priceRangeInput) priceRangeInput.value = String(DEFAULT_MAX_PRICE);
    if (sortSelect) sortSelect.value = 'featured';
    syncPriceRangeReadout();

    renderFilterTabs();
    renderProducts();
  };

  const selectCategory = (categoryId, shouldScrollToShop = false) => {
    activeCategoryId = categoryId || 'all';
    renderFilterTabs();
    renderProducts();

    if (shouldScrollToShop && shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderFilterTabs = () => {
    if (!filterBar) return;
    filterBar.innerHTML = '';

    const filterOptions = [
      { id: 'all', name: 'All Papers' },
      ...CATEGORIES.map((c) => ({ id: c.id, name: c.name })),
    ];

    filterOptions.forEach((option) => {
      const btn = doc.createElement('button');
      btn.type = 'button';
      const isActive = option.id === activeCategoryId;
      btn.className = `filter-tab${isActive ? ' is-active' : ''}`;
      btn.setAttribute('aria-pressed', String(isActive));
      btn.setAttribute('data-filter-id', option.id);
      btn.textContent = option.name;
      btn.addEventListener('click', () => selectCategory(option.id, false));
      filterBar.append(btn);
    });
  };

  const renderProducts = () => {
    if (!productsGrid) return;
    const filtered = filterProducts(CATALOG_PRODUCTS, {
      categoryId: activeCategoryId,
      gsmRange: activeGsmRange,
      paperSize: activePaperSize,
      paperFinish: activePaperFinish,
      maxPrice: activeMaxPrice,
    });
    const visibleProducts = sortProducts(filtered, activeSortBy);

    if (shopSummary) {
      const selectedCategory = getCategoryById(activeCategoryId);
      const activeDescriptors = [];
      if (selectedCategory) activeDescriptors.push(selectedCategory.name);
      if (activeGsmRange !== 'all') activeDescriptors.push(`${activeGsmRange} GSM`);
      if (activePaperSize !== 'all') activeDescriptors.push(activePaperSize);
      if (activePaperFinish !== 'all') activeDescriptors.push(activePaperFinish);
      if (activeMaxPrice < DEFAULT_MAX_PRICE) activeDescriptors.push(`≤ $${activeMaxPrice}`);

      const countText = `${visibleProducts.length} ${
        visibleProducts.length === 1 ? 'product' : 'products'
      }`;
      shopSummary.textContent =
        activeDescriptors.length > 0
          ? `Showing ${activeDescriptors.join(' · ')} (${countText})`
          : `Showing all ${countText}`;
    }

    if (resetCategoryBtn) {
      resetCategoryBtn.hidden = !hasActiveFilters();
    }

    if (emptyStateEl) {
      emptyStateEl.hidden = visibleProducts.length > 0;
    }

    productsGrid.innerHTML = '';

    visibleProducts.forEach((product) => {
      const discountPercent = calculateDiscountPercent(product.price, product.originalPrice);

      const card = doc.createElement('article');
      card.className = 'paper-card';
      card.setAttribute('data-product-id', product.id);
      card.setAttribute('data-category', product.categoryId);
      card.setAttribute('data-size', product.paperSize);
      card.setAttribute('data-finish', product.paperFinish);
      card.setAttribute('data-gsm', String(product.gsm));
      card.setAttribute('data-price', String(product.price));

      // Media + Smooth Hover Add to Cart button
      const media = doc.createElement('div');
      media.className = 'paper-card-media';

      const img = doc.createElement('img');
      img.className = 'paper-card-img';
      img.src = product.image;
      img.alt = product.name;
      img.loading = 'lazy';
      img.setAttribute('referrerpolicy', 'no-referrer');

      const quickAddWrap = doc.createElement('div');
      quickAddWrap.className = 'paper-quick-add';

      const addBtn = doc.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'btn btn-sm add-to-cart-btn';
      addBtn.setAttribute('data-product-id', product.id);
      addBtn.setAttribute('aria-label', `Add ${product.name} to cart`);
      addBtn.textContent = 'Add to Cart';
      addBtn.addEventListener('click', () => handleAddToCart(product));

      quickAddWrap.append(addBtn);
      media.append(img, quickAddWrap);

      // Card Body
      const body = doc.createElement('div');
      body.className = 'paper-card-body';

      const topRow = doc.createElement('div');
      topRow.className = 'paper-card-top';

      const typeEl = doc.createElement('p');
      typeEl.className = 'paper-meta';
      typeEl.textContent = `${product.paperType} · ${product.paperSize} · ${product.paperFinish}`;

      const ratingEl = doc.createElement('div');
      ratingEl.className = 'product-rating';
      ratingEl.setAttribute(
        'aria-label',
        `Rated ${product.rating.toFixed(1)} out of 5 from ${product.reviewCount} reviews`
      );
      const stars = createStarIcons(doc, product.rating);
      const ratingNum = doc.createElement('span');
      ratingNum.className = 'rating-value tabular';
      ratingNum.textContent = product.rating.toFixed(1);
      const reviewNum = doc.createElement('span');
      reviewNum.className = 'tabular';
      reviewNum.textContent = `(${product.reviewCount})`;
      ratingEl.append(stars, ratingNum, reviewNum);

      topRow.append(typeEl, ratingEl);

      const name = doc.createElement('h3');
      name.className = 'paper-name';
      name.textContent = product.name;

      // GSM, Dimensions in mm, Sheet Quantity
      const specsList = doc.createElement('dl');
      specsList.className = 'paper-specs-list';

      const specEntries = [
        ['Weight', `${product.gsm} GSM`],
        ['Dimensions', product.dimensionsMm],
        ['Quantity', `${product.sheetQuantity} Sheets`],
      ];

      specEntries.forEach(([label, value]) => {
        const item = doc.createElement('div');
        item.className = 'paper-spec-item';
        const dt = doc.createElement('dt');
        dt.textContent = label;
        const dd = doc.createElement('dd');
        dd.className = 'tabular';
        dd.textContent = value;
        item.append(dt, dd);
        specsList.append(item);
      });

      // Pricing + View Details Footer
      const footer = doc.createElement('div');
      footer.className = 'paper-card-footer';

      const pricing = doc.createElement('div');
      pricing.className = 'product-pricing';

      const price = doc.createElement('span');
      price.className = 'paper-price tabular';
      price.textContent = formatCurrency(product.price);

      const originalPrice = doc.createElement('span');
      originalPrice.className = 'paper-original-price tabular';
      originalPrice.textContent = formatCurrency(product.originalPrice);

      const discount = doc.createElement('span');
      discount.className = 'paper-discount tabular';
      discount.textContent = `${discountPercent}% off`;

      pricing.append(price, originalPrice, discount);

      const detailsBtn = doc.createElement('button');
      detailsBtn.type = 'button';
      detailsBtn.className = 'btn btn-secondary btn-sm view-details-btn';
      detailsBtn.setAttribute('aria-label', `View details for ${product.name}`);
      detailsBtn.textContent = 'View Details';
      detailsBtn.addEventListener('click', () => openProductModal(product));

      footer.append(pricing, detailsBtn);
      body.append(topRow, name, specsList, footer);
      card.append(media, body);
      productsGrid.append(card);
    });
  };

  if (gsmSelect) {
    gsmSelect.addEventListener('change', () => {
      activeGsmRange = gsmSelect.value || 'all';
      renderProducts();
    });
  }

  if (sizeSelect) {
    sizeSelect.addEventListener('change', () => {
      activePaperSize = sizeSelect.value || 'all';
      renderProducts();
    });
  }

  if (finishSelect) {
    finishSelect.addEventListener('change', () => {
      activePaperFinish = finishSelect.value || 'all';
      renderProducts();
    });
  }

  if (priceRangeInput) {
    syncPriceRangeReadout();
    priceRangeInput.addEventListener('input', () => {
      activeMaxPrice = Number(priceRangeInput.value) || DEFAULT_MAX_PRICE;
      syncPriceRangeReadout();
      renderProducts();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      activeSortBy = sortSelect.value || 'featured';
      renderProducts();
    });
  }

  if (resetCategoryBtn) {
    resetCategoryBtn.addEventListener('click', resetAllFilters);
  }

  if (emptyResetBtn) {
    emptyResetBtn.addEventListener('click', resetAllFilters);
  }

  // Pricing Packages Renderer
  const pricingGrid = doc.getElementById('pricing-grid');

  const renderPricingPackages = () => {
    if (!pricingGrid) return;
    pricingGrid.innerHTML = '';

    PRICING_PACKAGES.forEach((pkg, idx) => {
      const card = doc.createElement('article');
      card.className = `pricing-card reveal-on-scroll${pkg.isPopular ? ' is-popular' : ''}`;
      card.setAttribute('data-package-id', pkg.id);
      card.style.transitionDelay = `${idx * 80}ms`;

      const media = doc.createElement('div');
      media.className = 'pricing-media';

      const img = doc.createElement('img');
      img.className = 'pricing-img';
      img.src = pkg.image;
      img.alt = pkg.imageAlt;
      img.loading = 'lazy';
      img.setAttribute('referrerpolicy', 'no-referrer');
      media.append(img);

      if (pkg.isPopular && pkg.badge) {
        const badge = doc.createElement('span');
        badge.className = 'popular-badge';
        badge.textContent = pkg.badge;
        media.append(badge);
      }

      const body = doc.createElement('div');
      body.className = 'pricing-body';

      const tierRow = doc.createElement('div');
      tierRow.className = 'pricing-tier-row';
      const tierLabel = doc.createElement('p');
      tierLabel.className = 'pricing-tier-label';
      tierLabel.textContent = pkg.tierLabel;
      tierRow.append(tierLabel);

      const title = doc.createElement('h3');
      title.className = 'pricing-title';
      title.textContent = pkg.name;

      const tagline = doc.createElement('p');
      tagline.className = 'pricing-tagline';
      tagline.textContent = pkg.tagline;

      const priceBlock = doc.createElement('div');
      priceBlock.className = 'pricing-price-block';
      const priceValue = doc.createElement('span');
      priceValue.className = 'pricing-amount tabular';
      priceValue.textContent = formatCurrency(pkg.price, pkg.currency);
      const priceMeta = doc.createElement('span');
      priceMeta.className = 'pricing-amount-meta tabular';
      priceMeta.textContent = `/ ${pkg.sheetLabel} (${pkg.gsm} GSM)`;
      priceBlock.append(priceValue, priceMeta);

      const featuresList = doc.createElement('ul');
      featuresList.className = 'pricing-features';
      pkg.features.forEach((feat) => {
        const li = doc.createElement('li');
        li.className = 'pricing-feature-item';
        const icon = createCheckIcon(doc);
        const text = doc.createElement('span');
        text.textContent = feat;
        li.append(icon, text);
        featuresList.append(li);
      });

      const actions = doc.createElement('div');
      actions.className = 'pricing-actions';

      const addBtn = doc.createElement('button');
      addBtn.type = 'button';
      addBtn.className = `btn ${pkg.isPopular ? 'btn-primary' : 'btn-primary'} pkg-btn pkg-add-btn`;
      addBtn.setAttribute('data-package-id', pkg.id);
      addBtn.setAttribute('aria-label', `Add ${pkg.fullTitle} to cart`);
      addBtn.textContent = 'Add to Cart';
      addBtn.addEventListener('click', () => {
        handleAddToCart({
          id: pkg.id,
          name: pkg.fullTitle,
          gsm: pkg.gsm,
          price: pkg.price,
          currency: pkg.currency,
        });
      });

      const detailsBtn = doc.createElement('button');
      detailsBtn.type = 'button';
      detailsBtn.className = 'btn btn-secondary pkg-btn pkg-details-btn';
      detailsBtn.setAttribute('data-package-id', pkg.id);
      detailsBtn.setAttribute('aria-label', `View package details for ${pkg.name}`);

      const detailsLabel = doc.createElement('span');
      detailsLabel.textContent = 'View Package Details';
      const detailsArrow = doc.createElement('span');
      detailsArrow.className = 'pkg-details-arrow';
      detailsArrow.setAttribute('aria-hidden', 'true');
      detailsArrow.textContent = '→';
      detailsBtn.append(detailsLabel, detailsArrow);
      detailsBtn.addEventListener('click', () => openPackageModal(pkg));

      actions.append(addBtn, detailsBtn);
      body.append(tierRow, title, tagline, priceBlock, featuresList, actions);
      card.append(media, body);
      pricingGrid.append(card);
    });
  };

  renderFilterTabs();
  renderProducts();
  renderPricingPackages();

  // Scroll Entrance Animation (IntersectionObserver)
  const revealTargets = doc.querySelectorAll('.reveal-on-scroll');
  if (revealTargets.length > 0) {
    if ('IntersectionObserver' in win) {
      const observer = new win.IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px 80px 0px' }
      );
      revealTargets.forEach((el) => observer.observe(el));
    } else {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }
  }

  renderCart();
}

if (typeof document !== 'undefined' && typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initPapercraftApp(document, window));
  } else {
    initPapercraftApp(document, window);
  }
}
