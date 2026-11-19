/* ═══════════════════════════════════════════
   SPIDERMAN GAME CENTER — App Logic
   ═══════════════════════════════════════════ */

// ── State ──
let MENU_DATA = [];



let cart = [];
let activeCategory = "all";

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

// ── Load & Merge from Firebase ──
// ── Load & Merge from Firebase ──
try {
// Moved after DOM cache to ensure `dom` is defined before renderMenu is called.

  if (typeof db !== 'undefined') {
    db.collection("menu").onSnapshot((snapshot) => {
      // Start with a fresh copy of the defaults every time Firebase updates
      MENU_DATA = [...DEFAULT_MENU_DATA];

      snapshot.forEach(doc => {
        const data = doc.data();

        // If the admin deleted a default item, we skip adding it
        if (data.deleted) {
          MENU_DATA = MENU_DATA.filter(i => String(i.id) !== String(doc.id));
          return;
        }

        const firebaseItem = { id: doc.id, ...data };

        // Check if this overrides an existing default item
        const existingIndex = MENU_DATA.findIndex(i => String(i.id) === String(doc.id));
        if (existingIndex >= 0) {
          MENU_DATA[existingIndex] = firebaseItem;
        } else {
          MENU_DATA.push(firebaseItem);
        }
      });

      // Sort by subcategory for neatness
      MENU_DATA.sort((a, b) => a.subcategory.localeCompare(b.subcategory));

      renderMenu();
    }, (error) => {
      console.error("Firestore Error:", error);
      // Fallback to local default menu on error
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


// ════════════════════════════════════════
//  HERO SLIDER
// ════════════════════════════════════════
const sliderImgs = $$(".hero-slider img");
let sliderIdx = 0;

function tickSlider() {
  if (!sliderImgs.length) return;
  sliderImgs.forEach(img => img.classList.remove("active"));
  sliderIdx = (sliderIdx + 1) % sliderImgs.length;
  sliderImgs[sliderIdx].classList.add("active");
}
setInterval(tickSlider, 4500);

// ── Navbar scroll ──
window.addEventListener("scroll", () => {
  dom.navbar.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

// ════════════════════════════════════════
//  RENDER MENU
// ════════════════════════════════════════
function renderMenu() {
  const items = activeCategory === "all"
    ? MENU_DATA
    : MENU_DATA.filter(i => i.category === activeCategory);

  // Group by subcategory, preserving order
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

      html += `
        <div class="menu-card fade-in" style="animation-delay:${i * 0.04}s" id="card-${item.id}">
          ${hasImg ? `
            <div class="card-img-wrapper">
              <img src="${imgSrc}" alt="Food" loading="lazy">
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
              <div class="card-price">${fmt(parsePrice(item.price))} FRW</div>
              <button class="add-btn" onclick="addToCart('${item.id}')" id="addBtn-${item.id}">
                <span class="btn-plus">+</span> Add
              </button>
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

// ── Category buttons ──
$$(".cat-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    $$(".cat-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderMenu();
    // Scroll to menu top
    dom.menuGrid.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// ════════════════════════════════════════
//  CART OPERATIONS
// ════════════════════════════════════════
function addToCart(id) {
  const item = MENU_DATA.find(i => String(i.id) === String(id));
  if (!item) return;

  const existing = cart.find(c => String(c.id) === String(id));
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  // Button feedback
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

function changeQty(id, delta) {
  const item = cart.find(c => String(c.id) === String(id));
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) return removeFromCart(id);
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

function getTotal() { return cart.reduce((s, i) => s + parsePrice(i.price) * i.qty, 0); }
function getTotalItems() { return cart.reduce((s, i) => s + i.qty, 0); }

// ── Render Cart ──
function updateCart() {
  const count = getTotalItems();
  const total = getTotal();

  // Badge
  dom.cartBadge.textContent = count;
  dom.cartBadge.dataset.count = count;
  dom.cartBadge.classList.remove("pulse");
  void dom.cartBadge.offsetWidth;
  dom.cartBadge.classList.add("pulse");

  // Items list
  if (!cart.length) {
    dom.cartItems.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <p>Your cart is empty</p>
      </div>`;
  } else {
    dom.cartItems.innerHTML = cart.map(item => {
      const cartImgSrc = item.image || item.img;
      const imgHtml = cartImgSrc
        ? `<img class="cart-item-img" src="${cartImgSrc}" alt="${item.name}">`
        : `<div class="cart-item-icon">${item.icon}</div>`;

      return `
        <div class="cart-item">
          ${imgHtml}
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">${fmt(parsePrice(item.price) * item.qty)} FRW</div>
          </div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="changeQty('${item.id}',-1)">−</button>
            <span class="cart-item-qty">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${item.id}',1)">+</button>
            <button class="remove-btn" onclick="removeFromCart('${item.id}')">✕</button>
          </div>
        </div>`;
    }).join("");
  }

  // Total
  dom.cartTotal.innerHTML = `${fmt(total)} <small>FRW</small>`;
}

// ════════════════════════════════════════
//  CART DRAWER
// ════════════════════════════════════════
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

// ════════════════════════════════════════
//  CHECKOUT
// ════════════════════════════════════════
function openCheckout() {
  if (!cart.length) return showToast("Add items first");
  closeCart();

  const total = getTotal();
  const count = getTotalItems();

  // Items list
  $("#checkoutItems").innerHTML = cart.map(item => `
    <div class="checkout-item">
      <div class="checkout-item-left">
        <div class="checkout-item-qty">${item.qty}×</div>
        <div class="checkout-item-name">${item.name}</div>
      </div>
      <div class="checkout-item-price">${fmt(parsePrice(item.price) * item.qty)} FRW</div>
    </div>
  `).join("");

  // Totals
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

// ════════════════════════════════════════
//  TOAST NOTIFICATIONS
// ════════════════════════════════════════
let toastTimer;
function showToast(msg) {
  dom.toast.textContent = msg;
  dom.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => dom.toast.classList.remove("show"), 2000);
}

// ════════════════════════════════════════
//  HELPERS
// ════════════════════════════════════════
function fmt(n) { return n.toLocaleString("en-US"); }

// ── Boot ──
updateCart();
console.log('Menu items loaded:', MENU_DATA.length);

// Explicit exports for the archived HTML inline event handlers.
Object.assign(window, {addToCart, changeQty, clearCart, openCheckout, showToWaiter, doneWaiter});
