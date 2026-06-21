/* ============================================================
   تراث فلسطين | Turath Palestine
   Vanilla JavaScript - E-Commerce Logic
   ============================================================ */

/* ---------- Static Data ---------- */

// Static demo exchange rates (for prototype only)
const exchangeRates = {
  USD: 1,
  ILS: 3.75,
  JOD: 0.71
};

const currencySymbols = {
  USD: "$",
  ILS: "₪",
  JOD: "د.أ"
};

// Fixed demo delivery fee in USD
const DELIVERY_FEE_USD = 5;

// 12 Palestinian heritage products
const products = [
  {
    id: 1,
    nameArabic: "شال تطريز فلسطيني يدوي",
    category: "المطرزات",
    descriptionArabic: "شال أنيق بتطريز فلسطيني يدوي مستوحى من الزخارف التراثية.",
    priceUSD: 35,
    visualType: "tatreez",
    image: "assets/images/product-tatreez-scarf.jpg",
    badge: "الأكثر مبيعًا"
  },
  {
    id: 2,
    nameArabic: "حقيبة مطرزة تراثية",
    category: "المطرزات",
    descriptionArabic: "حقيبة عملية بتطريز تقليدي فاخر تناسب الاستخدام اليومي والهدايا.",
    priceUSD: 55,
    visualType: "tatreez",
    image: "assets/images/product-tatreez-bag.jpg",
    badge: null
  },
  {
    id: 3,
    nameArabic: "وسادة بتطريز فلسطيني",
    category: "المطرزات",
    descriptionArabic: "وسادة ديكور منزلية بلمسة تراثية دافئة.",
    priceUSD: 28,
    visualType: "tatreez",
    image: "assets/images/product-tatreez-cushion.jpg",
    badge: null
  },
  {
    id: 4,
    nameArabic: "كوفية فلسطينية أصلية",
    category: "الكوفية والأوشحة",
    descriptionArabic: "كوفية فلسطينية كلاسيكية بنقشة أصيلة وجودة عالية.",
    priceUSD: 20,
    visualType: "keffiyeh",
    image: "assets/images/product-keffiyeh-original.jpg",
    badge: "أصلي"
  },
  {
    id: 5,
    nameArabic: "وشاح كوفية فاخر",
    category: "الكوفية والأوشحة",
    descriptionArabic: "وشاح عصري مستوحى من نقشة الكوفية الفلسطينية.",
    priceUSD: 25,
    visualType: "keffiyeh",
    image: "assets/images/product-keffiyeh-scarf.jpg",
    badge: null
  },
  {
    id: 6,
    nameArabic: "صينية تقديم من خشب الزيتون",
    category: "خشب الزيتون",
    descriptionArabic: "صينية يدوية مصنوعة من خشب الزيتون الطبيعي.",
    priceUSD: 45,
    visualType: "olive",
    image: "assets/images/product-olivewood-tray.jpg",
    badge: "مصنوع يدويًا"
  },
  {
    id: 7,
    nameArabic: "مسبحة من خشب الزيتون",
    category: "خشب الزيتون",
    descriptionArabic: "مسبحة تراثية أنيقة مصنوعة من خشب الزيتون الفلسطيني.",
    priceUSD: 15,
    visualType: "olive",
    image: "assets/images/product-olivewood-rosary.jpg",
    badge: null
  },
  {
    id: 8,
    nameArabic: "صابون نابلسي طبيعي",
    category: "الصابون النابلسي",
    descriptionArabic: "صابون طبيعي تقليدي مصنوع من زيت الزيتون النقي.",
    priceUSD: 8,
    visualType: "soap",
    image: "assets/images/product-nabulsi-soap.jpg",
    badge: "طبيعي 100%"
  },
  {
    id: 9,
    nameArabic: "طقم فناجين قهوة خزفي",
    category: "الفخار والخزف",
    descriptionArabic: "طقم فناجين بتصميم تراثي مناسب للقهوة العربية.",
    priceUSD: 30,
    visualType: "pottery",
    image: "assets/images/product-ceramic-cups.jpg",
    badge: null
  },
  {
    id: 10,
    nameArabic: "زيت زيتون فلسطيني فاخر",
    category: "المنتجات الغذائية التراثية",
    descriptionArabic: "زيت زيتون فلسطيني أصيل بطعم غني وجودة ممتازة.",
    priceUSD: 18,
    visualType: "food",
    image: "assets/images/product-olive-oil.jpg",
    badge: "جودة عالية"
  },
  {
    id: 11,
    nameArabic: "صندوق زعتر بلدي",
    category: "المنتجات الغذائية التراثية",
    descriptionArabic: "زعتر فلسطيني بلدي بتغليف مناسب للهدايا.",
    priceUSD: 12,
    visualType: "food",
    image: "assets/images/product-zaatar.jpg",
    badge: null
  },
  {
    id: 12,
    nameArabic: "علبة هدايا تراثية",
    category: "هدايا تراثية",
    descriptionArabic: "علبة هدايا مختارة تجمع أكثر من منتج تراثي فلسطيني.",
    priceUSD: 65,
    visualType: "gift",
    image: "assets/images/product-gift-box.jpg",
    badge: "مميز"
  }
];

const categories = [
  { name: "المطرزات", icon: "✦", image: "assets/images/cat-tatreez.jpg" },
  { name: "الكوفية والأوشحة", icon: "▲", image: "assets/images/cat-keffiyeh.jpg" },
  { name: "خشب الزيتون", icon: "❦", image: "assets/images/cat-olivewood.jpg" },
  { name: "الصابون النابلسي", icon: "❖", image: "assets/images/cat-soap.jpg" },
  { name: "الفخار والخزف", icon: "◉", image: "assets/images/cat-pottery.jpg" },
  { name: "المنتجات الغذائية التراثية", icon: "🌿", image: "assets/images/cat-food.jpg" },
  { name: "هدايا تراثية", icon: "🎁", image: "assets/images/cat-thobe.jpg" }
];

/* ---------- State ---------- */
let currentCurrency = "USD";
let activeCategory = "all";
let searchQuery = "";
let cart = [];

/* ============================================================
   INITIALIZATION
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  loadCart();
  renderCategories();
  renderProducts();
  renderCart();
  updateCartCount();
  updateCurrencySelect();
  setupHeader();
  setupMobileMenu();
  setupKeyboard();
});

function updateCurrencySelect() {
  const sel = document.getElementById("currency");
  if (sel) sel.value = currentCurrency;
}

/* ============================================================
   RENDER: CATEGORIES
   ============================================================ */
function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  if (!grid) return;

  let html = `
    <div class="category-card category-all ${activeCategory === 'all' ? 'active' : ''}" onclick="filterByCategory('all')" tabindex="0" role="button" aria-label="كل المنتجات">
      <span class="cat-icon">✦</span>
      <span class="cat-title">كل المنتجات</span>
    </div>`;

  categories.forEach((cat) => {
    html += `
    <div class="category-card ${activeCategory === cat.name ? 'active' : ''}" onclick="filterByCategory('${cat.name}')" tabindex="0" role="button" aria-label="${cat.name}">
      <img class="cat-img" src="${cat.image}" alt="${cat.name}" loading="lazy" />
      <span class="cat-overlay" aria-hidden="true"></span>
      <span class="cat-icon">${cat.icon}</span>
      <span class="cat-title">${cat.name}</span>
    </div>`;
  });

  grid.innerHTML = html;
}

/* ============================================================
   RENDER: PRODUCTS
   ============================================================ */
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const empty = document.getElementById("emptyProducts");
  const chips = document.getElementById("filterChips");
  if (!grid) return;

  // Render filter chips
  let chipsHtml = `<div class="chip ${activeCategory === 'all' ? 'active' : ''}" onclick="filterByCategory('all')">الكل</div>`;
  categories.forEach((cat) => {
    chipsHtml += `<div class="chip ${activeCategory === cat.name ? 'active' : ''}" onclick="filterByCategory('${cat.name}')">${cat.name}</div>`;
  });
  if (chips) chips.innerHTML = chipsHtml;

  // Filter products
  let filtered = products.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchSearch =
      searchQuery === "" ||
      p.nameArabic.includes(searchQuery) ||
      p.descriptionArabic.includes(searchQuery) ||
      p.category.includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  grid.innerHTML = filtered
    .map(
      (p) => `
    <article class="product-card">
      <div class="product-visual">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        <img class="product-img" src="${p.image}" alt="صورة ${p.nameArabic}" loading="lazy" />
      </div>
      <div class="product-info">
        <span class="product-cat">${p.category}</span>
        <h3 class="product-name">${p.nameArabic}</h3>
        <p class="product-desc">${p.descriptionArabic}</p>
        <div class="product-footer">
          <span class="product-price">${formatPrice(p.priceUSD)}</span>
          <button class="add-btn" onclick="addToCart(${p.id})" aria-label="أضف ${p.nameArabic} إلى السلة">
            <span aria-hidden="true">+</span> أضف إلى السلة
          </button>
        </div>
      </div>
    </article>`
    )
    .join("");
}

/* ---------- Filtering & Search ---------- */
function filterByCategory(category) {
  activeCategory = category;
  renderCategories();
  renderProducts();
  // Smooth scroll to products
  const section = document.getElementById("products");
  if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
}

function handleSearch(value) {
  searchQuery = (value || "").trim();
  renderProducts();
}

/* ============================================================
   CURRENCY
   ============================================================ */
function changeCurrency(currency) {
  if (!exchangeRates[currency]) return;
  currentCurrency = currency;
  renderProducts();
  renderCart();
  updateCheckoutSummary();
}

function formatPrice(priceUSD) {
  const converted = priceUSD * exchangeRates[currentCurrency];
  const symbol = currencySymbols[currentCurrency];
  const formatted = converted.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return `${formatted} ${symbol}`;
}

/* ============================================================
   CART
   ============================================================ */
function loadCart() {
  try {
    const saved = localStorage.getItem("turath_cart");
    cart = saved ? JSON.parse(saved) : [];
  } catch (e) {
    cart = [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("turath_cart", JSON.stringify(cart));
  } catch (e) {
    /* localStorage unavailable */
  }
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: product.id, quantity: 1 });
  }
  saveCart();
  renderCart();
  updateCartCount();
  showToast(`تمت إضافة "${product.nameArabic}" إلى السلة`);
}

function updateQuantity(productId, change) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  renderCart();
  updateCartCount();
}

function removeFromCart(productId) {
  cart = cart.filter((i) => i.id !== productId);
  saveCart();
  renderCart();
  updateCartCount();
}

function clearCart() {
  if (cart.length === 0) {
    showToast("السلة فارغة بالفعل");
    return;
  }
  cart = [];
  saveCart();
  renderCart();
  updateCartCount();
  showToast("تم إفراغ السلة");
}

function getCartDetailed() {
  return cart
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      return product ? { ...product, quantity: item.quantity } : null;
    })
    .filter(Boolean);
}

function getSubtotalUSD() {
  return getCartDetailed().reduce((sum, item) => sum + item.priceUSD * item.quantity, 0);
}

function getTotalItems() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function renderCart() {
  const body = document.getElementById("cartBody");
  const footer = document.getElementById("cartFooter");
  if (!body) return;

  const items = getCartDetailed();

  if (items.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">🛒</div>
        <p>السلة فارغة حالياً</p>
        <p style="font-size:0.85rem;margin-top:8px;">أضف بعض المنتجات التراثية لتبدأ التسوق.</p>
      </div>`;
    if (footer) footer.style.display = "none";
    return;
  }

  body.innerHTML = items
    .map(
      (item) => `
    <div class="cart-item">
      <img class="cart-item-visual" src="${item.image}" alt="صورة ${item.nameArabic}" loading="lazy" />
      <div class="cart-item-info">
        <div class="cart-item-name">${item.nameArabic}</div>
        <div class="cart-item-price">${formatPrice(item.priceUSD)}</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)" aria-label="تقليل الكمية">−</button>
          <span class="qty-val">${item.quantity}</span>
          <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)" aria-label="زيادة الكمية">+</button>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">حذف</button>
      </div>
    </div>`
    )
    .join("");

  if (footer) {
    footer.style.display = "block";
    const subtotal = getSubtotalUSD();
    document.getElementById("cartSubtotal").textContent = formatPrice(subtotal);
    document.getElementById("cartDelivery").textContent = formatPrice(DELIVERY_FEE_USD);
    document.getElementById("cartTotal").textContent = formatPrice(subtotal + DELIVERY_FEE_USD);
  }
}

function updateCartCount() {
  const countEl = document.getElementById("cartCount");
  const count = getTotalItems();
  if (countEl) {
    countEl.textContent = count;
    countEl.classList.toggle("hidden", count === 0);
  }
}

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartOverlay").classList.add("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartOverlay").classList.remove("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function goToCheckout() {
  if (cart.length === 0) {
    showToast("السلة فارغة، أضف منتجات أولًا");
    return;
  }
  closeCart();
  const section = document.getElementById("checkout");
  if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ============================================================
   CHECKOUT
   ============================================================ */
function updateCheckoutSummary() {
  const itemsContainer = document.getElementById("summaryItems");
  const subtotalEl = document.getElementById("summarySubtotal");
  const deliveryEl = document.getElementById("summaryDelivery");
  const totalEl = document.getElementById("summaryTotal");
  if (!itemsContainer) return;

  const items = getCartDetailed();

  if (items.length === 0) {
    itemsContainer.innerHTML = `<div class="summary-empty">السلة فارغة. أضف منتجات لرؤية الملخص.</div>`;
    subtotalEl.textContent = formatPrice(0);
    deliveryEl.textContent = formatPrice(0);
    totalEl.textContent = formatPrice(0);
    return;
  }

  itemsContainer.innerHTML = items
    .map(
      (item) => `
    <div class="summary-item">
      <span class="summary-item-name">${item.nameArabic} <span class="summary-item-qty">(×${item.quantity})</span></span>
      <span>${formatPrice(item.priceUSD * item.quantity)}</span>
    </div>`
    )
    .join("");

  const subtotal = getSubtotalUSD();
  subtotalEl.textContent = formatPrice(subtotal);
  deliveryEl.textContent = formatPrice(DELIVERY_FEE_USD);
  totalEl.textContent = formatPrice(subtotal + DELIVERY_FEE_USD);
}

/* ---------- Form Validation ---------- */
function setError(fieldId, message) {
  const errEl = document.getElementById("err_" + fieldId);
  const input = document.getElementById(fieldId);
  if (errEl) errEl.textContent = message || "";
  if (input) input.classList.toggle("invalid", !!message);
}

function validateCheckoutForm() {
  let valid = true;
  const fullName = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const city = document.getElementById("city").value.trim();
  const address = document.getElementById("address").value.trim();

  // Clear previous errors
  ["fullName", "phone", "email", "city", "address"].forEach((f) => setError(f, ""));

  if (!fullName) { setError("fullName", "الاسم الكامل مطلوب."); valid = false; }
  if (!phone) { setError("phone", "رقم الهاتف مطلوب."); valid = false; }
  else if (!/^[0-9+\-\s()]{7,}$/.test(phone)) { setError("phone", "رقم الهاتف غير صحيح."); valid = false; }
  if (!email) { setError("email", "البريد الإلكتروني مطلوب."); valid = false; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("email", "صيغة البريد الإلكتروني غير صحيحة."); valid = false; }
  if (!city) { setError("city", "المدينة مطلوبة."); valid = false; }
  if (!address) { setError("address", "العنوان الكامل مطلوب."); valid = false; }

  return valid;
}

function handleCheckout() {
  // 1. Validate cart is not empty
  if (cart.length === 0) {
    showModal({
      icon: "🛒",
      title: "السلة فارغة",
      body: "يرجى إضافة منتجات إلى السلة قبل إتمام عملية الدفع.",
      actions: [{ label: "تصفح المنتجات", class: "btn-primary", action: () => { closeModal(); document.getElementById("products").scrollIntoView({ behavior: "smooth" }); } }]
    });
    return;
  }

  // 2. Validate form
  if (!validateCheckoutForm()) {
    showModal({
      icon: "⚠",
      title: "بيانات ناقصة",
      body: "يرجى تعبئة جميع الحقول المطلوبة بشكل صحيح قبل المتابعة.",
      actions: [{ label: "حسنًا", class: "btn-primary", action: closeModal }]
    });
    return;
  }

  // 3. Generate order reference
  const orderRef = generateOrderReference();
  const total = getSubtotalUSD() + DELIVERY_FEE_USD;

  // 4. Confirmation modal -> proceed to payment
  showModal({
    icon: "🔒",
    title: "تأكيد الطلب",
    body: `أنت على وشك الانتقال إلى بوابة الدفع الإلكتروني الآمنة لإتمام عملية الدفع.<br><br>
      <div class="modal-receipt">
        <div class="receipt-line"><span class="receipt-label">رقم الطلب</span><span class="receipt-val">${orderRef}</span></div>
        <div class="receipt-line"><span class="receipt-label">عدد المنتجات</span><span class="receipt-val">${getTotalItems()}</span></div>
        <div class="receipt-line"><span class="receipt-label">المبلغ الإجمالي</span><span class="receipt-val">${formatPrice(total)}</span></div>
      </div>`,
    actions: [
      { label: "إلغاء", class: "btn-secondary", action: closeModal },
      { label: "الدفع الآمن الآن", class: "btn-primary", action: () => { closeModal(); proceedToPayment(); } }
    ]
  });
}

function generateOrderReference() {
  const year = new Date().getFullYear();
  const random = String(Math.floor(Math.random() * 9000) + 1000);
  return `TP-${year}-${random}`;
}

/* ============================================================
   SECURE PAYMENT
   ============================================================ */
function proceedToPayment() {
  // Gateway URL placeholder - set to real gateway URL when integrating.
  // When "#" the site shows a professional demo modal (no card data is stored).
  const PAYMENT_GATEWAY_URL = "#";

  const orderRef = generateOrderReference();
  const total = getSubtotalUSD() + DELIVERY_FEE_USD;
  const itemCount = getTotalItems();

  if (PAYMENT_GATEWAY_URL === "#") {
    // Demo mode: no real payment processed, no card data stored
    showModal({
      icon: "🔒",
      title: "بوابة الدفع - وضع تجريبي",
      body: `الطلب جاهز للإرسال إلى بوابة الدفع الإلكتروني.<br>
        سيتم ربط هذا الزر لاحقًا ببوابة الدفع الخاصة بالشركة.<br>
        لا يتم حفظ أو معالجة بيانات البطاقة داخل هذا الموقع التجريبي.
        <div class="modal-receipt">
          <div class="receipt-line"><span class="receipt-label">رقم الطلب</span><span class="receipt-val">${orderRef}</span></div>
          <div class="receipt-line"><span class="receipt-label">المبلغ الإجمالي</span><span class="receipt-val">${formatPrice(total)}</span></div>
          <div class="receipt-line"><span class="receipt-label">العملة</span><span class="receipt-val">${currentCurrency}</span></div>
          <div class="receipt-line"><span class="receipt-label">عدد المنتجات</span><span class="receipt-val">${itemCount}</span></div>
          <div class="receipt-line"><span class="receipt-label">حالة الدفع</span><span class="receipt-val">تجريبي - لا توجد بيانات محفوظة</span></div>
        </div>`,
      actions: [{ label: "حسنًا", class: "btn-primary", action: closeModal }]
    });
    return;
  }

  // Real gateway: redirect the user to the payment page
  window.location.href = PAYMENT_GATEWAY_URL;
}

/* ============================================================
   MODAL
   ============================================================ */
function showModal({ icon = "ℹ", title, body, actions = [] }) {
  const overlay = document.getElementById("modalOverlay");
  document.getElementById("modalIcon").textContent = icon;
  document.getElementById("modalTitle").textContent = title || "";
  document.getElementById("modalBody").innerHTML = body || "";

  const actionsEl = document.getElementById("modalActions");
  actionsEl.innerHTML = "";
  actions.forEach((a) => {
    const btn = document.createElement("button");
    btn.className = "btn " + (a.class || "btn-primary");
    btn.textContent = a.label;
    btn.onclick = a.action;
    actionsEl.appendChild(btn);
  });

  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
  // Focus close for accessibility
  const closeBtn = overlay.querySelector(".modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

// Simple info modal for footer links
function showInfo(title, body) {
  showModal({
    icon: "ℹ",
    title: title,
    body: body,
    actions: [{ label: "إغلاق", class: "btn-primary", action: closeModal }]
  });
}

/* ============================================================
   TOAST
   ============================================================ */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  // re-add icon via CSS ::before (reset text)
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

/* ============================================================
   HEADER / NAV / MOBILE MENU / KEYBOARD
   ============================================================ */
function setupHeader() {
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 10);
  });

  // Active nav link on scroll
  const sections = ["home", "products", "about", "checkout"];
  const navLinks = document.querySelectorAll(".nav-link");
  window.addEventListener("scroll", () => {
    let current = "home";
    sections.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec && window.scrollY >= sec.offsetTop - 120) current = id;
    });
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === "#" + current);
    });
  });
}

function setupMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  });
  // Close on link click
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupKeyboard() {
  // ESC closes cart / modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCart();
      closeModal();
    }
  });
  // Update checkout summary whenever checkout is scrolled into view (lazy refresh)
  // Also refresh on any input change in the form
  const form = document.getElementById("checkoutForm");
  if (form) {
    form.addEventListener("input", updateCheckoutSummary);
  }
  // Keep summary in sync with cart changes
  const observer = new MutationObserver(updateCheckoutSummary);
  const cartBody = document.getElementById("cartBody");
  if (cartBody) observer.observe(cartBody, { childList: true, subtree: true });

  updateCheckoutSummary();
}
