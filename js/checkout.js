/* ═══════════════════════════════════════════
   Balance Gym — Checkout JS v3.1
   Cart · Governorates · Shipping Fee · Coupons · Order Submit
═══════════════════════════════════════════ */

const checkoutApp = document.getElementById('checkoutApp');

const GOVERNORATES = [
  { name: 'Cairo (القاهرة)', fee: 30 },
  { name: 'Giza (الجيزة)', fee: 30 },
  { name: 'Qalyubia (القليوبية)', fee: 30 },
  { name: 'Alexandria (الإسكندرية)', fee: 40 },
  { name: 'Sharqia (الشرقية)', fee: 40 },
  { name: 'Dakahlia (الدقهلية)', fee: 40 },
  { name: 'Gharbia (الغربية)', fee: 40 },
  { name: 'Monufia (المنوفية)', fee: 40 },
  { name: 'Beheira (البحيرة)', fee: 40 },
  { name: 'Kafr El Sheikh (كفر الشيخ)', fee: 40 },
  { name: 'Damietta (دمياط)', fee: 40 },
  { name: 'Port Said (بورسعيد)', fee: 40 },
  { name: 'Ismailia (الإسماعيلية)', fee: 40 },
  { name: 'Suez (السويس)', fee: 40 },
  { name: 'Fayoum (الفيوم)', fee: 40 },
  { name: 'Beni Suef (بني سويف)', fee: 40 },
  { name: 'Minya (المنيا)', fee: 40 },
  { name: 'Asyut (أسيوط)', fee: 40 },
  { name: 'Sohag (سوهاج)', fee: 40 },
  { name: 'Qena (قنا)', fee: 40 },
  { name: 'Luxor (الأقصر)', fee: 40 },
  { name: 'Aswan (أسوان)', fee: 40 },
  { name: 'Red Sea (البحر الأحمر)', fee: 40 },
  { name: 'Matrouh (مطروح)', fee: 40 },
  { name: 'North Sinai (شمال سيناء)', fee: 40 },
  { name: 'South Sinai (جنوب سيناء)', fee: 40 }
];

const VALID_COUPONS = {
  'BEAST10': { type: 'percent', val: 0.10, label: 'BEAST10 (-10%)' },
  'BALANCE50': { type: 'fixed', val: 50, label: 'BALANCE50 (-50 EGP)' },
  'CHAMPION15': { type: 'percent', val: 0.15, label: 'CHAMPION15 (-15%)' }
};

let selectedGovIndex = 0;
let activeCouponCode = null;

function calculateDiscount(subtotal) {
  if (!activeCouponCode || !VALID_COUPONS[activeCouponCode]) return 0;
  const coupon = VALID_COUPONS[activeCouponCode];
  if (coupon.type === 'percent') {
    return Math.round(subtotal * coupon.val);
  } else if (coupon.type === 'fixed') {
    return Math.min(subtotal, coupon.val);
  }
  return 0;
}

function renderCheckout() {
  const cart = getCart();

  if (!cart.length) {
    checkoutApp.innerHTML = `
      <div class="container" style="display:flex;justify-content:center;padding:60px 24px">
        <div class="checkout-empty">
          <div style="font-size:3.5rem;margin-bottom:16px">🛒</div>
          <h1>Your Cart Is Empty</h1>
          <p>Browse our premium supplement collection and add products to start your order.</p>
          <a href="index.html" class="btn btn-primary">Browse Store →</a>
        </div>
      </div>`;
    return;
  }

  const subtotal = getCartSubtotal();
  const currentGov = GOVERNORATES[selectedGovIndex] || GOVERNORATES[0];
  const shippingFee = currentGov.fee;
  const discountAmount = calculateDiscount(subtotal);
  const total = Math.max(0, subtotal - discountAmount + shippingFee);

  checkoutApp.innerHTML = `
    <div class="container">
      <div class="checkout-header">
        <h1>Confirm Your Order 🛍️</h1>
        <p>Review your cart, select your governorate, and apply promo codes.</p>
      </div>

      <div class="checkout-layout">
        <div class="checkout-main">
          <form class="checkout-form" id="orderForm" novalidate>
            <p class="form-section-title">📦 Delivery Details</p>

            <div class="form-group">
              <label for="customerName">Full Name <span>*</span></label>
              <input type="text" id="customerName" name="name"
                placeholder="e.g. Ahmed Mohamed" required autocomplete="name" />
            </div>

            <div class="form-group">
              <label for="customerPhone">Phone Number <span>*</span></label>
              <input type="tel" id="customerPhone" name="phone"
                placeholder="e.g. 01012345678" required dir="ltr" autocomplete="tel" />
            </div>

            <div class="form-group">
              <label for="customerGov">Select Governorate (المحافظة) <span>*</span></label>
              <select id="customerGov" name="governorate" class="form-select" required>
                ${GOVERNORATES.map((gov, idx) => `
                  <option value="${idx}" ${idx === selectedGovIndex ? 'selected' : ''}>
                    ${gov.name} — Shipping: ${gov.fee} EGP
                  </option>
                `).join('')}
              </select>
            </div>

            <div class="form-group">
              <label for="customerAddress">Detailed Address <span>*</span></label>
              <textarea id="customerAddress" name="address" rows="3"
                placeholder="Area, Street, Building number & floor details" required></textarea>
            </div>

            <button type="submit" class="btn btn-primary btn-full" id="submitOrder">
              ✅ Confirm Order (${formatPrice(total)} EGP)
            </button>
          </form>
        </div>

        <aside class="checkout-summary">
          <h2>Order Summary</h2>
          <ul class="order-items" id="orderItems">
            ${cart.map(item => `
              <li class="order-item" data-key="${item.key}">
                <div class="order-item-top">
                  <img src="${item.image}" alt="${item.name}" />
                  <div class="order-item-info">
                    <strong>${item.name}</strong>
                    <span>${item.brand} · ${item.size} Servings</span>
                    <span class="order-item-flavor">Flavor: ${item.flavor}</span>
                  </div>
                </div>
                <div class="order-item-bottom">
                  <div class="qty-control">
                    <button type="button" class="qty-btn" data-action="minus" data-key="${item.key}" aria-label="Decrease">−</button>
                    <span>${item.qty}</span>
                    <button type="button" class="qty-btn" data-action="plus" data-key="${item.key}" aria-label="Increase">+</button>
                  </div>
                  <div class="order-item-price">${formatPrice(item.price * item.qty)} <small>EGP</small></div>
                  <button type="button" class="remove-item" data-key="${item.key}" aria-label="Remove item">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                    </svg>
                  </button>
                </div>
              </li>
            `).join('')}
          </ul>

          <div class="coupon-block">
            <div class="coupon-input-row">
              <input type="text" id="couponCodeInput" placeholder="Promo Code (e.g. BEAST10)" value="${activeCouponCode || ''}" />
              <button type="button" class="btn btn-ghost" id="applyCouponBtn">${activeCouponCode ? 'Remove' : 'Apply'}</button>
            </div>
            ${activeCouponCode ? `<div class="coupon-applied-tag">✅ Coupon <strong>${activeCouponCode}</strong> Applied!</div>` : ''}
          </div>

          <div class="summary-line">
            <span>Subtotal</span>
            <span>${formatPrice(subtotal)} EGP</span>
          </div>

          ${discountAmount > 0 ? `
            <div class="summary-line discount-line">
              <span>Promo Discount (${activeCouponCode})</span>
              <span>-${formatPrice(discountAmount)} EGP</span>
            </div>
          ` : ''}

          <div class="summary-line highlight">
            <span>Shipping (${currentGov.name.split(' ')[0]})</span>
            <span id="shippingFeeText">+${shippingFee} EGP</span>
          </div>

          <div class="summary-total">
            <span>Total</span>
            <strong id="finalTotalText">${formatPrice(total)} <small>EGP</small></strong>
          </div>

          <p class="summary-note">
            🚚 Delivery within 2–4 business days after order confirmation.<br/>
            💳 Cash on delivery available.
          </p>
        </aside>
      </div>
    </div>`;

  bindCheckoutEvents();
}

function bindCheckoutEvents() {
  const form = document.getElementById('orderForm');
  if (!form) return;

  const govSelect = document.getElementById('customerGov');
  if (govSelect) {
    govSelect.addEventListener('change', (e) => {
      selectedGovIndex = parseInt(e.target.value, 10);
      renderCheckout();
    });
  }

  // Coupon handling
  const applyCouponBtn = document.getElementById('applyCouponBtn');
  const couponInput = document.getElementById('couponCodeInput');
  if (applyCouponBtn && couponInput) {
    applyCouponBtn.addEventListener('click', () => {
      if (activeCouponCode) {
        activeCouponCode = null;
        showToast('Coupon removed');
        renderCheckout();
        return;
      }

      const inputVal = couponInput.value.toUpperCase().trim();
      if (!inputVal) {
        showToast('Please enter a coupon code ⚠️');
        return;
      }

      if (VALID_COUPONS[inputVal]) {
        activeCouponCode = inputVal;
        showToast(`Coupon ${inputVal} applied! 🎉`);
        renderCheckout();
      } else {
        showToast('Invalid coupon code — try BEAST10 or BALANCE50 ⚠️');
      }
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const addressInput = form.address.value.trim();
    const govObj = GOVERNORATES[selectedGovIndex] || GOVERNORATES[0];
    const fullAddress = `${govObj.name} - ${addressInput}`;
    
    const cart = getCart();
    const subtotal = getCartSubtotal();
    const discountAmount = calculateDiscount(subtotal);
    const total = Math.max(0, subtotal - discountAmount + govObj.fee);
    const submitBtn = document.getElementById('submitOrder');

    if (!name || !phone || !addressInput) {
      showToast('Please fill in all required fields ⚠️');
      return;
    }

    if (!/^01[0-9]{9}$/.test(phone.replace(/\s/g, ''))) {
      showToast('Invalid phone number — must start with 01 and be 11 digits ⚠️');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending your order...';

    try {
      await submitOrderToGoogleForm({ name, phone, address: fullAddress, cart, total, coupon: activeCouponCode || 'None' });
      clearCart();
      checkoutApp.innerHTML = `
        <div class="container" style="display:flex;justify-content:center;padding:60px 24px">
          <div class="checkout-success">
            <div class="success-icon">
              <svg viewBox="0 0 24 24" width="40" height="40" fill="white">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
              </svg>
            </div>
            <h1>Order Confirmed! 🎉</h1>
            <p>
              Thank you, <strong>${name}</strong>!<br/>
              We'll contact you at <strong dir="ltr">${phone}</strong> shortly to confirm your delivery to <strong>${govObj.name}</strong>.<br/>
              <em style="color:var(--text-off-white);font-weight:700">Total with shipping: ${formatPrice(total)} EGP</em>
            </p>
            <a href="index.html" class="btn btn-primary">Back to Store →</a>
          </div>
        </div>`;
    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.textContent = `✅ Confirm Order (${formatPrice(total)} EGP)`;

      if (err.message === 'FORM_NOT_CONFIGURED') {
        showToast('Order system not configured — please contact support ⚠️');
      } else {
        showToast('Error sending order — please try again ⚠️');
      }
    }
  });

  // Qty buttons
  checkoutApp.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      const item = getCart().find(i => i.key === key);
      if (!item) return;
      const delta = btn.dataset.action === 'plus' ? 1 : -1;
      updateCartQty(key, item.qty + delta);
      renderCheckout();
    });
  });

  // Remove buttons
  checkoutApp.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFromCart(btn.dataset.key);
      renderCheckout();
    });
  });
}

document.addEventListener('DOMContentLoaded', renderCheckout);
