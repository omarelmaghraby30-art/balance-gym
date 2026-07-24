const CART_KEY = 'balance_gym_cart';

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function cartItemKey(productId, size) {
  return `${productId}-${size}`;
}

function addToCart(productId, size, qty = 1) {
  const product = PRODUCTS[productId];
  if (!product || !product.prices[size]) return false;

  const cart = getCart();
  const key = cartItemKey(productId, size);
  const existing = cart.find(item => item.key === key);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      key,
      id: productId,
      size,
      qty,
      name: product.name,
      brand: product.brand,
      flavor: product.flavor,
      price: product.prices[size],
      image: product.image
    });
  }

  saveCart(cart);
  return true;
}

function removeFromCart(key) {
  saveCart(getCart().filter(item => item.key !== key));
}

function updateCartQty(key, qty) {
  const cart = getCart();
  const item = cart.find(i => i.key === key);
  if (!item) return;

  if (qty <= 0) {
    removeFromCart(key);
    return;
  }

  item.qty = qty;
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartBadge();
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function getCartSubtotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
}

function formatOrderDetails(cart) {
  return cart.map((item, i) => {
    const lineTotal = item.price * item.qty;
    return `${i + 1}. ${item.name} (${item.brand})
   النكهة: ${item.flavor} | الحجم: ${item.size} حصة | الكمية: ${item.qty}
   السعر: ${formatPrice(lineTotal)} ج.م`;
  }).join('\n\n');
}

function updateCartBadge() {
  const badges = document.querySelectorAll('[data-cart-count]');
  const count = getCartCount();
  badges.forEach(badge => {
    badge.textContent = count;
    badge.hidden = count === 0;
    
    // Add micro-interaction bouncy animation
    badge.classList.remove('bump');
    void badge.offsetWidth; // Trigger reflow to restart animation
    badge.classList.add('bump');
  });
}

async function submitOrderToGoogleForm({ name, phone, address, cart, total }) {
  const { googleForm } = SITE_CONFIG;

  if (!googleForm?.action || googleForm.action.includes('EXAMPLE')) {
    throw new Error('FORM_NOT_CONFIGURED');
  }

  const formData = new FormData();
  formData.append(googleForm.entries.name, name);
  formData.append(googleForm.entries.phone, phone);
  formData.append(googleForm.entries.address, address);
  formData.append(googleForm.entries.orderDetails, formatOrderDetails(cart));
  formData.append(googleForm.entries.total, `${formatPrice(total)} ج.م`);

  await fetch(googleForm.action, {
    method: 'POST',
    mode: 'no-cors',
    body: formData
  });
}

document.addEventListener('DOMContentLoaded', updateCartBadge);
