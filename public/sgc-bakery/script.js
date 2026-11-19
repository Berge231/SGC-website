/* SGC BAKERY — App Logic (copied from food-and-drinks-menu) */

// ── State ──
let MENU_DATA = [];

let cart = [];
let activeCategory = "all";
// Track selected variant per item id
const selectedVariants = {};

// ── DOM Cache ──
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const dom = {
  menuGrid: $("#menuGrid"),
  catBar: $("#categoryBar"),
  cartDrawer: $("#cartDrawer"),
  cartOverlay: $("#cartOverlay"),
  cartItems: $("#cartItems"),
  cartTotal: $("#cartTotal"),
  cartBadge: $("#cartBadge"),
  cartToggle: $("#cartToggle"),
  cartClose: $("#cartClose"),
  checkout: $("#checkoutOverlay"),
  toast: $("#toast"),
  navbar: $(".navbar"),
};

try {
  if (typeof db !== 'undefined') {
    db.collection("menu").onSnapshot((snapshot) => {
      MENU_DATA = [...DEFAULT_MENU_DATA];
      snapshot.forEach(doc => {
        const data = doc.data();
        if (data.deleted) {
          MENU_DATA = MENU_DATA.filter(i => String(i.id) !== String(doc.id));
          return;
        }
        const firebaseItem = { id: doc.id, ...data };
        const existingIndex = MENU_DATA.findIndex(i => String(i.id) === String(doc.id));
        if (existingIndex >= 0) {
          MENU_DATA[existingIndex] = firebaseItem;
        } else {
          MENU_DATA.push(firebaseItem);
        }
      });
      MENU_DATA = MENU_DATA.filter(item => ["wedding", "other-parties"].includes(item.category));
      MENU_DATA.sort((a, b) => a.subcategory.localeCompare(b.subcategory));
      renderMenu();
    }, (error) => {
      console.error("Firestore Error:", error);
      renderMenu();
    });
  } else {
    console.warn("Firebase db not initialized. Rendering default menu.");
    MENU_DATA = [...DEFAULT_MENU_DATA];
    renderMenu();
  }
} catch (e) {
  console.error("Firebase Initialization Error:", e);
  renderMenu();
}

// HERO SLIDER
const sliderImgs = $$(".hero-slider img");
let sliderIdx = 0;
function tickSlider() {
  if (!sliderImgs.length) return;
  sliderImgs.forEach(img => img.classList.remove("active"));
  sliderIdx = (sliderIdx + 1) % sliderImgs.length;
  sliderImgs[sliderIdx].classList.add("active");
}
setInterval(tickSlider, 4500);

// Navbar scroll
window.addEventListener("scroll", () => {
  dom.navbar.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

// RENDER MENU
function renderMenu() {
  const items = activeCategory === "all"
    ? MENU_DATA
    : MENU_DATA.filter(i => i.category === activeCategory);

  const groups = [];
  const seen = new Set();
  items.forEach(item => {
    if (!seen.has(item.subcategory)) {
      seen.add(item.subcategory);
      groups.push({ label: item.subcategory, items: [] });
    }
    groups.find(g => g.label === item.subcategory).items.push(item);
  });

  let html = "";

  groups.forEach(group => {
    html += `
      <div class="section-label"><h2>${group.label}</h2></div>
      <div class="menu-grid">
    `;

    group.items.forEach((item, i) => {
      const imgSrc = item.image || item.img;
      const hasImg = imgSrc !== null && imgSrc !== undefined;
      const gradient = FALLBACK_GRADIENTS[item.category] || FALLBACK_GRADIENTS.food;

      // determine initial price display (respect variants)
      const initialPrice = getPrice(item, item.defaultVariant);

      html += `
        <div class="menu-card fade-in" style="animation-delay:${i * 0.04}s" id="card-${item.id}">
          ${hasImg ? `
            <div class="card-img-wrapper">
              <img src="${imgSrc}" alt="Item" loading="lazy">
            </div>
          ` : `
            <div class="card-img-fallback" style="background:${gradient}">
              <span class="fallback-icon">${item.icon}</span>
            </div>
          `}
          <div class="card-body">
            <div class="card-name">${item.name}</div>
            ${item.desc ? `<div class="card-desc">${item.desc}</div>` : ""}
            <div class="card-footer">
              <div>
                ${item.variants ? renderVariantSelect(item) : `<div class="card-price">${fmt(initialPrice)} FRW</div>`}
              </div>
              <div>
                <div class="card-price" id="price-${item.id}" style="display:${item.variants ? 'block' : 'none'}">${fmt(initialPrice)} FRW</div>
                <button class="add-btn" onclick="addToCart('${item.id}')" id="addBtn-${item.id}">
                  <span class="btn-plus">+</span> Add
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    });

    html += `</div>`;
  });

  if (!items.length) {
    html = `<div class="empty-state"><p>🍽️</p><p>No items here yet.</p></div>`;
  }

  dom.menuGrid.innerHTML = html;
}

// Category buttons
$$(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    $$(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderMenu();
    dom.menuGrid.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// CART OPERATIONS
function addToCart(id) {
  const item = MENU_DATA.find(i => String(i.id) === String(id));
  if (!item) return;
  const variant = selectedVariants[id] || item.defaultVariant || null;

  const existing = cart.find(c => String(c.id) === String(id) && c.variant === variant);
  if (existing) {
    existing.qty++;
  } else {
    // store variant on cart item so totals are accurate
    cart.push({ ...item, qty: 1, variant });
  }

  const btn = $(`#addBtn-${id}`);
  if (btn) {
    btn.classList.add("added");
    btn.innerHTML = "✓ Added";
    setTimeout(() => {
      btn.classList.remove("added");
      btn.innerHTML = '<span class="btn-plus">+</span> Add';
    }, 900);
  }

  updateCart();
  showToast(`${item.name} added`);
}

function removeFromCart(id) {
  cart = cart.filter(c => String(c.id) !== String(id));
  updateCart();
}

function removeFromCartByIndex(index) {
  cart.splice(index, 1);
  updateCart();
}

function changeQtyByIndex(index, delta) {
  const item = cart[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) return removeFromCartByIndex(index);
  updateCart();
}

function clearCart() {
  if (!cart.length) return;
  cart = [];
  updateCart();
  showToast("Cart cleared");
}

function parsePrice(p) {
  if (typeof p === 'number') return p;
  if (typeof p === 'string') {
    const firstPart = p.split('/')[0].trim();
    return parseInt(firstPart.replace(/,/g, ''), 10) || 0;
  }
  return 0;
}

// Get price for an item taking variants into account
function getPrice(item, variantKey) {
  if (!item) return 0;
  if (item.variants && Array.isArray(item.variants)) {
    const key = variantKey || item.defaultVariant || item.variants[0].key;
    const v = item.variants.find(x => x.key === key) || item.variants[0];
    return v.price || parsePrice(v.price) || 0;
  }
  return parsePrice(item.price);
}

function renderVariantSelect(item) {
  const opts = item.variants.map(v => `<option value="${v.key}" ${v.key===item.defaultVariant? 'selected': ''}>${v.label} — ${fmt(v.price)} FRW</option>`).join('');
  // initialize selectedVariants map
  const initialKey = item.defaultVariant || (item.variants[0] && item.variants[0].key);
  selectedVariants[item.id] = initialKey;
  const initialLabel = (item.variants.find(v => v.key === initialKey) || item.variants[0]).label;
  return `<div class="variant-block"><span class="variant-label" id="variant-label-${item.id}">${initialLabel}</span><select onchange="onVariantChange('${item.id}', this.value)">${opts}</select></div>`;
}

function onVariantChange(id, key) {
  selectedVariants[id] = key;
  // update price display
  const item = MENU_DATA.find(i => String(i.id) === String(id));
  const price = getPrice(item, key);
  const el = document.getElementById(`price-${id}`);
  if (el) el.innerHTML = `${fmt(price)} FRW`;
  const labelEl = document.getElementById(`variant-label-${id}`);
  if (labelEl && item && item.variants) {
    const v = item.variants.find(x => x.key === key);
    labelEl.textContent = v ? v.label : key;
  }
}

function getTotal() { return cart.reduce((s, i) => s + getPrice(i, i.variant) * i.qty, 0); }
function getTotalItems() { return cart.reduce((s, i) => s + i.qty, 0); }

function updateCart() {
  const count = getTotalItems();
  const total = getTotal();

  dom.cartBadge.textContent = count;
  dom.cartBadge.dataset.count = count;
  dom.cartBadge.classList.remove("pulse");
  void dom.cartBadge.offsetWidth;
  dom.cartBadge.classList.add("pulse");

  if (!cart.length) {
    dom.cartItems.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <p>Your cart is empty</p>
      </div>`;
  } else {
    dom.cartItems.innerHTML = cart.map((item, idx) => {
      const cartImgSrc = item.image || item.img;
      const imgHtml = cartImgSrc
        ? `<img class="cart-item-img" src="${cartImgSrc}" alt="${item.name}">`
        : `<div class="cart-item-icon">${item.icon}</div>`;
      const displayName = item.variant ? `${item.name} (${item.variant})` : item.name;
      const pricePerUnit = getPrice(item, item.variant);

      return `
        <div class="cart-item">
          ${imgHtml}
          <div class="cart-item-info">
            <div class="cart-item-name">${displayName}</div>
            <div class="cart-item-price">${fmt(pricePerUnit * item.qty)} FRW</div>
          </div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="changeQtyByIndex(${idx},-1)">−</button>
            <span class="cart-item-qty">${item.qty}</span>
            <button class="qty-btn" onclick="changeQtyByIndex(${idx},1)">+</button>
            <button class="remove-btn" onclick="removeFromCartByIndex(${idx})">✕</button>
          </div>
        </div>`;
    }).join("");
  }

  dom.cartTotal.innerHTML = `${fmt(total)} <small>FRW</small>`;
}

function openCart() {
  dom.cartDrawer.classList.add("open");
  dom.cartOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  dom.cartDrawer.classList.remove("open");
  dom.cartOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

dom.cartToggle.addEventListener("click", openCart);
dom.cartClose.addEventListener("click", closeCart);
dom.cartOverlay.addEventListener("click", closeCart);

function openCheckout() {
  if (!cart.length) return showToast("Add items first");
  closeCart();

  const total = getTotal();
  const count = getTotalItems();

  $("#checkoutItems").innerHTML = cart.map(item => `
    <div class="checkout-item">
      <div class="checkout-item-left">
        <div class="checkout-item-qty">${item.qty}×</div>
        <div class="checkout-item-name">${item.variant ? item.name + ' (' + item.variant + ')' : item.name}</div>
      </div>
      <div class="checkout-item-price">${fmt(getPrice(item, item.variant) * item.qty)} FRW</div>
    </div>
  `).join("");

  $("#checkoutTotal").innerHTML = `${fmt(total)} <small>FRW</small>`;
  $("#checkoutItemCount").textContent = `${count} item${count > 1 ? "s" : ""} in your order`;
  $("#waiterAmount").innerHTML = `${fmt(total)} <small>FRW</small>`;
  $("#waiterItemCount").textContent = `${count} item${count > 1 ? "s" : ""}`;

  dom.checkout.classList.remove("waiter-mode");
  dom.checkout.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCheckout() {
  dom.checkout.classList.remove("open", "waiter-mode");
  document.body.style.overflow = "";
}

function showToWaiter() {
  dom.checkout.classList.add("waiter-mode");
}

function doneWaiter() {
  closeCheckout();
}

let toastTimer;
function showToast(msg) {
  dom.toast.textContent = msg;
  dom.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => dom.toast.classList.remove("show"), 2000);
}

function fmt(n) { return n.toLocaleString("en-US"); }

updateCart();
console.log('SGC Bakery menu items loaded:', MENU_DATA.length);

// Explicit exports for the archived HTML inline event handlers.
Object.assign(window, {addToCart, removeFromCart, changeQtyByIndex, clearCart, onVariantChange, openCheckout, showToWaiter, doneWaiter});
