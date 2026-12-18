import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CATALOG_PRODUCTS,
  CATEGORIES,
  DEMO_STUDIO_ACCOUNT,
  PRICING_PACKAGES,
  PRODUCTS,
  addItemToCart,
  authenticateUser,
  calculateDiscountPercent,
  filterProducts,
  filterProductsByCategory,
  formatCartSubtotal,
  formatCopyrightYear,
  formatCurrency,
  getCartTotals,
  getCategoryById,
  getNextSlideIndex,
  getPrevSlideIndex,
  getPricingPackageById,
  hashPassword,
  matchesGsmRange,
  normalizeSlideIndex,
  registerAccount,
  sortProducts,
  updateCartItemQuantity,
  validateEmail,
  validateLoginCredentials,
  validateRegistrationInput,
} from '../papercraft/js/script.js';

test('defines all 10 required paper categories', () => {
  assert.equal(CATEGORIES.length, 10);
});

test('includes all 6 required example products with accurate GSM and dimensions', () => {
  const expected = [
    {name: 'Premium A4 Copier Paper', gsm: 80, dimensionsMm: '210 × 297 mm'},
    {name: 'Glossy Photo Paper', gsm: 150, dimensionsMm: '210 × 297 mm'},
    {name: 'Matte Art Paper', gsm: 170, dimensionsMm: '210 × 297 mm'},
    {name: 'Premium Cardstock', gsm: 250, dimensionsMm: '210 × 297 mm'},
    {name: 'Kraft Paper', gsm: 120, dimensionsMm: '297 × 420 mm'},
    {name: 'Ivory Paper', gsm: 300, dimensionsMm: '210 × 297 mm'},
  ];

  expected.forEach((req) => {
    const found = CATALOG_PRODUCTS.find((p: {name: string}) => p.name === req.name);
    assert.ok(found, `Missing product ${req.name}`);
    assert.equal(found.gsm, req.gsm);
    assert.equal(found.dimensionsMm, req.dimensionsMm);
    assert.ok(found.sheetQuantity > 0);
    assert.ok(found.originalPrice > found.price);
    assert.ok(found.rating >= 4.5);
  });
});

test('defines 3 pricing packages with exact specs and Most Popular highlight', () => {
  assert.equal(PRICING_PACKAGES.length, 3);

  const basic = getPricingPackageById('pkg-basic');
  const pro = getPricingPackageById('pkg-professional');
  const premium = getPricingPackageById('pkg-premium');

  assert.equal(basic?.sheetQuantity, 500);
  assert.equal(basic?.gsm, 70);
  assert.equal(basic?.price, 249);
  assert.equal(basic?.isPopular, false);

  assert.equal(pro?.sheetQuantity, 1000);
  assert.equal(pro?.gsm, 80);
  assert.equal(pro?.price, 499);
  assert.equal(pro?.isPopular, true);
  assert.equal(pro?.badge, 'Most Popular');

  assert.equal(premium?.sheetQuantity, 2500);
  assert.equal(premium?.gsm, 100);
  assert.equal(premium?.price, 1199);
  assert.equal(premium?.isPopular, false);
});

test('validates login and registration inputs accurately', () => {
  assert.equal(validateEmail('atelier@papercraft.example'), true);
  assert.equal(validateEmail('not-an-email'), false);

  const emptyLogin = validateLoginCredentials({email: '', password: ''});
  assert.equal(emptyLogin.valid, false);
  assert.ok(emptyLogin.errors.email);
  assert.ok(emptyLogin.errors.password);

  const validLogin = validateLoginCredentials({
    email: 'atelier@papercraft.example',
    password: 'Papercraft2026!',
  });
  assert.equal(validLogin.valid, true);

  const mismatchReg = validateRegistrationInput({
    name: 'A',
    email: 'bad',
    password: '123',
    confirmPassword: '456',
  });
  assert.equal(mismatchReg.valid, false);
  assert.ok(mismatchReg.errors.name);
  assert.ok(mismatchReg.errors.email);
  assert.ok(mismatchReg.errors.password);
  assert.ok(mismatchReg.errors.confirmPassword);

  const validReg = validateRegistrationInput({
    name: 'Monolith Press',
    email: 'press@monolith.example',
    password: 'secretPassword1',
    confirmPassword: 'secretPassword1',
  });
  assert.equal(validReg.valid, true);
});

test('registers accounts cleanly, blocks duplicates, and authenticates hashed passwords', () => {
  assert.notEqual(hashPassword('Papercraft2026!'), 'Papercraft2026!');

  const demoAuth = authenticateUser([DEMO_STUDIO_ACCOUNT], {
    email: 'ATELIER@papercraft.example',
    password: 'Papercraft2026!',
  });
  assert.equal(demoAuth.ok, true);
  assert.equal(demoAuth.user?.name, 'Elena Vance Studio');

  const wrongPw = authenticateUser([DEMO_STUDIO_ACCOUNT], {
    email: 'atelier@papercraft.example',
    password: 'WrongPassword',
  });
  assert.equal(wrongPw.ok, false);

  const regResult = registerAccount([DEMO_STUDIO_ACCOUNT], {
    name: 'Alder Paperworks',
    email: 'team@alder.example',
    password: 'ArchivePaper99',
  });
  assert.equal(regResult.ok, true);
  assert.equal(regResult.accounts.length, 2);

  const duplicateReg = registerAccount(regResult.accounts, {
    name: 'Alder Duplicate',
    email: 'TEAM@alder.example',
    password: 'ArchivePaper99',
  });
  assert.equal(duplicateReg.ok, false);

  const createdAuth = authenticateUser(regResult.accounts, {
    email: 'team@alder.example',
    password: 'ArchivePaper99',
  });
  assert.equal(createdAuth.ok, true);
  assert.equal(createdAuth.user?.name, 'Alder Paperworks');
});

test('calculates discount percentage accurately', () => {
  assert.equal(calculateDiscountPercent(14, 18), 22);
  assert.equal(calculateDiscountPercent(24, 30), 20);
  assert.equal(calculateDiscountPercent(20, 20), 0);
});

test('filters catalog products accurately by category', () => {
  assert.equal(filterProductsByCategory(CATALOG_PRODUCTS, 'all').length, CATALOG_PRODUCTS.length);

  const kraftItems = filterProductsByCategory(CATALOG_PRODUCTS, 'kraft');
  assert.equal(kraftItems.length, 1);
  assert.ok(kraftItems.every((item: {categoryId: string}) => item.categoryId === 'kraft'));

  const bondCategory = getCategoryById('bond');
  assert.equal(bondCategory?.name, 'Bond Paper');
  assert.equal(getCategoryById('nonexistent'), null);
});

test('carousel slide index wraps cleanly in both directions', () => {
  assert.equal(normalizeSlideIndex(0, 3), 0);
  assert.equal(normalizeSlideIndex(3, 3), 0);
  assert.equal(normalizeSlideIndex(-1, 3), 2);
  assert.equal(getNextSlideIndex(2, 3), 0);
  assert.equal(getPrevSlideIndex(0, 3), 2);
});

test('cart state increments quantity when same product is added again', () => {
  const copier = PRODUCTS['premium-a4-copier'];
  const ivory = PRODUCTS['ivory-paper-300'];

  let cart = addItemToCart([], copier);
  cart = addItemToCart(cart, copier);
  cart = addItemToCart(cart, ivory);

  assert.equal(cart.length, 2);
  assert.equal(cart[0].quantity, 2);
  assert.deepEqual(getCartTotals(cart), {count: 3, subtotal: 66});

  cart = updateCartItemQuantity(cart, ivory.id, -1);
  assert.equal(cart.length, 1);
  assert.deepEqual(getCartTotals(cart), {count: 2, subtotal: 28});
});

test('formats USD, INR pricing, mixed cart subtotals, and copyright year cleanly', () => {
  assert.equal(formatCurrency(14), '$14.00');
  assert.equal(formatCurrency(249, 'INR'), '₹249');
  assert.equal(formatCurrency(1199, 'INR'), '₹1,199');
  assert.equal(
    formatCartSubtotal([{price: 499, currency: 'INR', quantity: 2}]),
    '₹998'
  );
  assert.equal(
    formatCartSubtotal([
      {price: 14, currency: 'USD', quantity: 2},
      {price: 499, currency: 'INR', quantity: 1},
    ]),
    '$28.00 + ₹499'
  );
  assert.equal(formatCopyrightYear(new Date('2026-06-15T12:00:00Z')), '2026');
});

test('matches all required GSM ranges accurately', () => {
  assert.equal(matchesGsmRange(55, '40-70'), true);
  assert.equal(matchesGsmRange(80, '40-70'), false);
  assert.equal(matchesGsmRange(80, '80-120'), true);
  assert.equal(matchesGsmRange(150, '130-170'), true);
  assert.equal(matchesGsmRange(240, '180-250'), true);
  assert.equal(matchesGsmRange(250, '250+'), true);
  assert.equal(matchesGsmRange(320, '250+'), true);
  assert.equal(matchesGsmRange(180, 'all'), true);
});

test('filters products across category, GSM, paper size (A0-A5 & Custom), finish, and max price', () => {
  assert.equal(CATALOG_PRODUCTS.length, 15);

  const requiredSizes = ['A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'Custom'];
  requiredSizes.forEach((size) => {
    const matched = filterProducts(CATALOG_PRODUCTS, {paperSize: size});
    assert.ok(matched.length >= 1, `Expected at least 1 product for size ${size}`);
  });

  const requiredFinishes = ['Matte', 'Glossy', 'Smooth', 'Textured'];
  requiredFinishes.forEach((finish) => {
    const matched = filterProducts(CATALOG_PRODUCTS, {paperFinish: finish});
    assert.ok(matched.length >= 2, `Expected at least 2 products for finish ${finish}`);
  });

  const combo = filterProducts(CATALOG_PRODUCTS, {
    categoryId: 'matte',
    gsmRange: '180-250',
    paperSize: 'Custom',
    paperFinish: 'Matte',
    maxPrice: 35,
  });
  assert.equal(combo.length, 1);
  assert.equal(combo[0].id, 'square-custom-matte-board');

  const budgetSmoothA4 = filterProducts(CATALOG_PRODUCTS, {
    paperSize: 'A4',
    paperFinish: 'Smooth',
    maxPrice: 20,
  });
  assert.equal(budgetSmoothA4.length, 2);
  assert.ok(
    budgetSmoothA4.every(
      (item: {paperSize: string; paperFinish: string; price: number}) =>
        item.paperSize === 'A4' && item.paperFinish === 'Smooth' && item.price <= 20
    )
  );
});

test('sorts products by price ascending, price descending, new arrivals, and best selling without mutating source', () => {
  const originalFirstId = CATALOG_PRODUCTS[0].id;

  const lowToHigh = sortProducts(CATALOG_PRODUCTS, 'price-asc');
  for (let i = 1; i < lowToHigh.length; i += 1) {
    assert.ok(lowToHigh[i - 1].price <= lowToHigh[i].price);
  }
  assert.equal(lowToHigh[0].price, 14);

  const highToLow = sortProducts(CATALOG_PRODUCTS, 'price-desc');
  for (let i = 1; i < highToLow.length; i += 1) {
    assert.ok(highToLow[i - 1].price >= highToLow[i].price);
  }
  assert.equal(highToLow[0].price, 62);

  const newArrivals = sortProducts(CATALOG_PRODUCTS, 'new-arrivals');
  assert.equal(newArrivals[0].id, 'gallery-a2-cotton-rag');
  for (let i = 1; i < newArrivals.length; i += 1) {
    assert.ok(newArrivals[i - 1].releaseOrder >= newArrivals[i].releaseOrder);
  }

  const bestSelling = sortProducts(CATALOG_PRODUCTS, 'best-selling');
  assert.equal(bestSelling[0].id, 'premium-a4-copier');
  for (let i = 1; i < bestSelling.length; i += 1) {
    assert.ok(bestSelling[i - 1].salesCount >= bestSelling[i].salesCount);
  }

  assert.equal(CATALOG_PRODUCTS[0].id, originalFirstId);
});
