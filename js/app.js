const state = {
  activeSection: "dashboard",
  selectedDashboardCategory: "rashq",
  rashqSearch: "",
  rashqPlatform: "all",
  rashqSort: "default",
  rashqVisibleCount: 24
};

const elements = {
  navLinks: document.querySelectorAll(".nav-link"),
  sections: document.querySelectorAll(".section"),
  pageTitle: document.getElementById("pageTitle"),
  pageSubtitle: document.getElementById("pageSubtitle"),
  categoriesCount: document.getElementById("categoriesCount"),
  servicesCount: document.getElementById("servicesCount"),
  ordersCount: document.getElementById("ordersCount"),
  categoryChips: document.getElementById("categoryChips"),
  dashboardPreview: document.getElementById("dashboardPreview"),
  toast: document.getElementById("toast"),

  quickCategory: document.getElementById("quickCategory"),
  quickService: document.getElementById("quickService"),
  quickQty: document.getElementById("quickQty"),
  quickTotal: document.getElementById("quickTotal"),
  quickOrderForm: document.getElementById("quickOrderForm"),

  orderCategory: document.getElementById("orderCategory"),
  orderService: document.getElementById("orderService"),
  orderQty: document.getElementById("orderQty"),
  orderTotal: document.getElementById("orderTotal"),
  orderLink: document.getElementById("orderLink"),
  orderNotes: document.getElementById("orderNotes"),
  newOrderForm: document.getElementById("newOrderForm"),
  selectedServiceDetails: document.getElementById("selectedServiceDetails"),

ordersList: document.getElementById("ordersList"),

rashqGrid: document.getElementById("rashqGrid"),
rashqCount: document.getElementById("rashqCount"),
rashqSearchInput: document.getElementById("rashqSearchInput"),
rashqPlatformFilter: document.getElementById("rashqPlatformFilter"),
rashqSortFilter: document.getElementById("rashqSortFilter"),
rashqLoadMoreBtn: document.getElementById("rashqLoadMoreBtn")};

function formatMoney(value, unit = "EGP") {
  return `${Number(value).toLocaleString("en-US")} ${unit}`;
}

function getCategoryName(sectionId) {
  return CATEGORIES.find(category => category.id === sectionId)?.name || sectionId;
}

function getProductsBySection(sectionId) {
  return PRODUCTS.filter(product => product.section === sectionId);
}

function getSearchableText(item) {
  return Object.values(item)
    .join(" ")
    .toLowerCase()
    .replace(/[_-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getProductPlatform(item) {
  const text = getSearchableText(item);

  if (
    text.includes("instagram") ||
    text.includes("insta") ||
    text.includes("ig ") ||
    text.includes(" انست") ||
    text.includes("انستجرام") ||
    text.includes("انستغرام")
  ) {
    return "instagram";
  }

  if (
    text.includes("tiktok") ||
    text.includes("tik tok") ||
    text.includes("تيك") ||
    text.includes("تيك توك")
  ) {
    return "tiktok";
  }

  if (
    text.includes("youtube") ||
    text.includes("you tube") ||
    text.includes("yt ") ||
    text.includes("يوتيوب")
  ) {
    return "youtube";
  }

  if (
    text.includes("facebook") ||
    text.includes("fb ") ||
    text.includes("فيسبوك") ||
    text.includes("فيس بوك")
  ) {
    return "facebook";
  }

  if (
    text.includes("telegram") ||
    text.includes("تلجرام") ||
    text.includes("تيليجرام")
  ) {
    return "telegram";
  }

  if (
    text.includes("twitter") ||
    text.includes(" x ") ||
    text.includes("تويتر")
  ) {
    return "twitter";
  }

  if (text.includes("spotify") || text.includes("سبوتيفاي")) {
    return "spotify";
  }

  if (
    text.includes("snapchat") ||
    text.includes("snap chat") ||
    text.includes("سناب")
  ) {
    return "snapchat";
  }

  return "other";
}

function getFilteredRashqProducts() {
  let items = getProductsBySection("rashq");

  const searchValue = state.rashqSearch.trim().toLowerCase();

  if (searchValue) {
    items = items.filter(item => {
      const text = getSearchableText(item);
      return text.includes(searchValue);
    });
  }

  if (state.rashqPlatform !== "all") {
    items = items.filter(item => getProductPlatform(item) === state.rashqPlatform);
  }

  if (state.rashqSort === "price-low") {
    items = [...items].sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
  }

  if (state.rashqSort === "price-high") {
    items = [...items].sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
  }

  if (state.rashqSort === "min-low") {
    items = [...items].sort((a, b) => Number(a.min || 0) - Number(b.min || 0));
  }

  if (state.rashqSort === "max-high") {
    items = [...items].sort((a, b) => Number(b.max || 0) - Number(a.max || 0));
  }

  return items;
}

function getFilteredRashqProducts() {
  let items = getProductsBySection("rashq");

  const searchValue = state.rashqSearch.trim().toLowerCase();

  if (searchValue) {
    items = items.filter(item => {
      const text = `${item.name || ""} ${item.desc || ""} ${item.type || ""}`.toLowerCase();
      return text.includes(searchValue);
    });
  }

  if (state.rashqPlatform !== "all") {
    items = items.filter(item => getProductPlatform(item) === state.rashqPlatform);
  }

  if (state.rashqSort === "price-low") {
    items = [...items].sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
  }

  if (state.rashqSort === "price-high") {
    items = [...items].sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
  }

  if (state.rashqSort === "min-low") {
    items = [...items].sort((a, b) => Number(a.min || 0) - Number(b.min || 0));
  }

  if (state.rashqSort === "max-high") {
    items = [...items].sort((a, b) => Number(b.max || 0) - Number(a.max || 0));
  }

  return items;
}

function renderRashqProducts() {
  const items = getFilteredRashqProducts();
  const visibleItems = items.slice(0, state.rashqVisibleCount);

  if (elements.rashqCount) {
    elements.rashqCount.textContent = items.length;
  }

  if (elements.rashqGrid) {
    elements.rashqGrid.innerHTML = visibleItems.length
      ? visibleItems.map(createProductCard).join("")
      : `<div class="empty-state">لا توجد خدمات مطابقة للبحث الحالي.</div>`;
  }

  if (elements.rashqLoadMoreBtn) {
    elements.rashqLoadMoreBtn.style.display =
      visibleItems.length < items.length ? "inline-flex" : "none";
  }
}

function getProductById(id) {
  return PRODUCTS.find(product => String(product.id) === String(id));
}

function getOrders() {
  try {
    return JSON.parse(localStorage.getItem("ed_orders") || "[]");
  } catch {
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem("ed_orders", JSON.stringify(orders));
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");

  setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 2600);
}

function updateHeader(sectionId) {
  const titles = {
    dashboard: ["منصة الخدمات الرقمية", "نسخة Frontend منظمة جاهزة للتعديل والنشر المجاني."],
    "new-order": ["طلب جديد", "أنشئ طلبًا تجريبيًا وشاهد طريقة عمل الواجهة."],
    rashq: ["خدمات الرشق", "خدمات السوشيال والخدمات المشابهة للفكرة الأصلية."],
    tools: ["أدوات", "أدوات رقمية قابلة للتعديل والتوسع."],
    design: ["تصميم", "خدمات التصميم والهوية والمحتوى البصري."],
    subs: ["اشتراكات", "باقات وخدمات شهرية أو دورية."],
    programming: ["برمجه", "خدمات تطوير مواقع ولوحات تحكم وواجهات."],
    courses: ["كورسات", "منتجات تعليمية رقمية."],
    books: ["كتب", "كتب وملفات رقمية."],
    software: ["برامج", "برامج وأدوات وتطبيقات."],
    orders: ["طلباتي", "متابعة الطلبات التجريبية المحفوظة في المتصفح."]
  };

  const [title, subtitle] = titles[sectionId] || titles.dashboard;
  elements.pageTitle.textContent = title;
  elements.pageSubtitle.textContent = subtitle;
}

function goToSection(sectionId) {
  const target = document.getElementById(sectionId);

  if (!target) {
    showToast("القسم غير موجود في الكود.");
    return;
  }

  state.activeSection = sectionId;

  elements.sections.forEach(section => section.classList.remove("active"));
  elements.navLinks.forEach(link => link.classList.remove("active"));

  target.classList.add("active");
  document.querySelector(`.nav-link[data-section="${sectionId}"]`)?.classList.add("active");

  updateHeader(sectionId);

  if (sectionId === "orders") {
    renderOrders();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getDisplayDescription(item) {
  if (item.section === "rashq") {
    return "خدمة رقمية جاهزة للطلب. اختر الكمية المناسبة وسيتم تنفيذ الطلب .";
  }

  return item.desc || "خدمة رقمية متاحة للطلب.";
}

function getPriceLabel(item) {
  if (item.section === "rashq" && item.rateAfterMarkupPer1000) {
    return `${formatMoney(item.rateAfterMarkupPer1000, item.unit)} / لكل 1000`;
  }

  return formatMoney(item.price, item.unit);
}

function createProductCard(item) {
  return `
    <article class="product-card">
      <div class="product-top">
        <div>
          <h4>${item.name}</h4>
          <div class="muted">#${item.id} • ${getCategoryName(item.section)}</div>
        </div>
        <span class="tag">${item.type}</span>
      </div>

      <p>${getDisplayDescription(item)}</p>

      <div class="detail-row">
        <span class="muted">الحد الأدنى</span>
        <strong>${item.min}</strong>
      </div>

      <div class="detail-row">
        <span class="muted">الحد الأقصى</span>
        <strong>${item.max}</strong>
      </div>

      <div class="product-meta">
        <div class="price">${getPriceLabel(item)}</div>
        <button class="mini-btn" type="button" onclick="prepareOrder('${item.section}', ${item.id})">اطلب الآن</button>
      </div>
    </article>
  `;
}

function renderCategoryChips() {
  elements.categoryChips.innerHTML = CATEGORIES.map((category, index) => `
    <button class="chip ${index === 0 ? "active" : ""}" type="button" data-category-chip="${category.id}">
      ${category.name}
    </button>
  `).join("");

  document.querySelectorAll("[data-category-chip]").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("[data-category-chip]").forEach(item => item.classList.remove("active"));
      chip.classList.add("active");
      state.selectedDashboardCategory = chip.dataset.categoryChip;
      renderDashboardPreview();
    });
  });
}

function renderDashboardPreview() {
  const items = getProductsBySection(state.selectedDashboardCategory).slice(0, 4);

  elements.dashboardPreview.innerHTML = items.length
    ? items.map(createProductCard).join("")
    : `<div class="empty-state">لا توجد خدمات داخل هذا القسم بعد.</div>`;
}

function renderCategorySections() {
  CATEGORIES.forEach(category => {
    if (category.id === "rashq") {
      renderRashqProducts();
      return;
    }

    const target = document.getElementById(`${category.id}Grid`);
    if (!target) return;

    const items = getProductsBySection(category.id);
    target.innerHTML = items.length
      ? items.map(createProductCard).join("")
      : `<div class="empty-state">لا توجد عناصر بعد في هذا القسم.</div>`;
  });
}

function fillCategorySelect(selectElement) {
  selectElement.innerHTML = CATEGORIES.map(category => `
    <option value="${category.id}">${category.name}</option>
  `).join("");
}

function fillServiceSelect(categorySelect, serviceSelect) {
  const items = getProductsBySection(categorySelect.value);

  serviceSelect.innerHTML = items.map(product => `
    <option value="${product.id}" data-price="${product.price}">
      ${product.name}
    </option>
  `).join("");
}

function calculateTotal(serviceSelect, qtyInput, totalElement) {
  const product = getProductById(serviceSelect.value);
  const qty = Math.max(1, Number(qtyInput.value || 1));
  const total = product ? product.price * qty : 0;

  totalElement.textContent = formatMoney(total, product?.unit || "EGP");

  return total;
}

function renderSelectedServiceDetails() {
  const product = getProductById(elements.orderService.value);

  if (!product) {
    elements.selectedServiceDetails.innerHTML = `<div class="empty-state">اختر خدمة لعرض تفاصيلها.</div>`;
    return;
  }

  elements.selectedServiceDetails.innerHTML = `
    <div class="detail-card">
      <h4>${product.name}</h4>
      <p class="muted">${product.desc}</p>
    </div>

    <div class="detail-card">
      <div class="detail-row">
        <span class="muted">القسم</span>
        <strong>${getCategoryName(product.section)}</strong>
      </div>
      <div class="detail-row">
        <span class="muted">النوع</span>
        <strong>${product.type}</strong>
      </div>
      <div class="detail-row">
        <span class="muted">السعر للوحدة</span>
        <strong>${formatMoney(product.price, product.unit)}</strong>
      </div>
      <div class="detail-row">
        <span class="muted">الحد الأدنى</span>
        <strong>${product.min}</strong>
      </div>
      <div class="detail-row">
        <span class="muted">الحد الأقصى</span>
        <strong>${product.max}</strong>
      </div>
    </div>
  `;
}

function setupQuickOrderForm() {
  fillCategorySelect(elements.quickCategory);
  fillServiceSelect(elements.quickCategory, elements.quickService);
  calculateTotal(elements.quickService, elements.quickQty, elements.quickTotal);

  elements.quickCategory.addEventListener("change", () => {
    fillServiceSelect(elements.quickCategory, elements.quickService);
    calculateTotal(elements.quickService, elements.quickQty, elements.quickTotal);
  });

  elements.quickService.addEventListener("change", () => {
    calculateTotal(elements.quickService, elements.quickQty, elements.quickTotal);
  });

  elements.quickQty.addEventListener("input", () => {
    calculateTotal(elements.quickService, elements.quickQty, elements.quickTotal);
  });

  elements.quickOrderForm.addEventListener("submit", event => {
    event.preventDefault();

    const service = getProductById(elements.quickService.value);
    const link = document.getElementById("quickLink").value.trim();
    const qty = Number(elements.quickQty.value || 1);

    if (!service || !link) {
      showToast("راجع بيانات الطلب.");
      return;
    }

    createLocalOrder({
      product: service,
      link,
      qty,
      notes: "",
      source: "طلب سريع"
    });

    event.target.reset();
    fillCategorySelect(elements.quickCategory);
    fillServiceSelect(elements.quickCategory, elements.quickService);
    calculateTotal(elements.quickService, elements.quickQty, elements.quickTotal);
  });
}

function setupNewOrderForm() {
  fillCategorySelect(elements.orderCategory);
  fillServiceSelect(elements.orderCategory, elements.orderService);
  calculateTotal(elements.orderService, elements.orderQty, elements.orderTotal);
  renderSelectedServiceDetails();

  elements.orderCategory.addEventListener("change", () => {
    fillServiceSelect(elements.orderCategory, elements.orderService);
    calculateTotal(elements.orderService, elements.orderQty, elements.orderTotal);
    renderSelectedServiceDetails();
  });

  elements.orderService.addEventListener("change", () => {
    calculateTotal(elements.orderService, elements.orderQty, elements.orderTotal);
    renderSelectedServiceDetails();
  });

  elements.orderQty.addEventListener("input", () => {
    calculateTotal(elements.orderService, elements.orderQty, elements.orderTotal);
  });

  elements.newOrderForm.addEventListener("submit", event => {
    event.preventDefault();

    const service = getProductById(elements.orderService.value);
    const link = elements.orderLink.value.trim();
    const qty = Number(elements.orderQty.value || 1);
    const notes = elements.orderNotes.value.trim();

    if (!service || !link) {
      showToast("راجع بيانات الطلب.");
      return;
    }

    createLocalOrder({
      product: service,
      link,
      qty,
      notes,
      source: "طلب جديد"
    });

    event.target.reset();
    fillCategorySelect(elements.orderCategory);
    fillServiceSelect(elements.orderCategory, elements.orderService);
    calculateTotal(elements.orderService, elements.orderQty, elements.orderTotal);
    renderSelectedServiceDetails();
  });
}

function generateOrderCode() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  const randomPart = Math.floor(1000 + Math.random() * 9000);

  return `ED-${year}${month}${day}-${randomPart}`;
}

async function sendOrderNotification(order) {
  try {
    const response = await fetch("/.netlify/functions/send-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(order)
    });

    const data = await response.json();

    if (!response.ok || !data.ok) {
      console.warn("Telegram notification failed:", data);
      return false;
    }

    return true;
  } catch (error) {
    console.warn("Telegram notification is not available locally:", error.message);
    return false;
  }
}

async function createLocalOrder({ product, link, qty, notes, source }) {
  const orders = getOrders();
  const total = product.price * qty;

  const newOrder = {
    id: Date.now(),
    orderCode: generateOrderCode(),
    serviceId: product.id,
    serviceName: product.name,
    category: getCategoryName(product.section),
    link,
    qty,
    unit: product.unit,
    total,
    notes,
    source,
    status: "قيد المراجعة",
    createdAt: new Date().toLocaleString("ar-EG")
  };

  orders.unshift(newOrder);
  saveOrders(orders);

  const notificationSent = await sendOrderNotification(newOrder);

  updateStats();
  renderOrders();

  showToast(
    notificationSent
      ? `تم حفظ الطلب وإرسال الإشعار. كود الطلب: ${newOrder.orderCode}`
      : `تم حفظ الطلب. كود الطلب: ${newOrder.orderCode}`
  );
}

function prepareOrder(sectionId, productId) {
  goToSection("new-order");

  elements.orderCategory.value = sectionId;
  fillServiceSelect(elements.orderCategory, elements.orderService);
  elements.orderService.value = String(productId);
  elements.orderQty.value = 1;

  calculateTotal(elements.orderService, elements.orderQty, elements.orderTotal);
  renderSelectedServiceDetails();

  showToast("تم تجهيز الخدمة داخل صفحة الطلب.");
}

function renderOrders() {
  const orders = getOrders();

  if (!orders.length) {
    elements.ordersList.innerHTML = `<div class="empty-state">لا توجد طلبات تجريبية بعد.</div>`;
    return;
  }

  elements.ordersList.innerHTML = orders.map(order => `
    <div class="order-item">
      <div>
        <strong>${order.serviceName}</strong>
<div class="muted">
  كود الطلب: <strong>${order.orderCode || "غير متوفر"}</strong>
</div>
<div class="muted">
  ${order.category} • الكمية: ${order.qty} • الإجمالي: ${formatMoney(order.total, order.unit)}
</div>
        <div class="muted">
          ${order.link}
        </div>
        ${order.notes ? `<div class="muted">ملاحظات: ${order.notes}</div>` : ""}
        <div class="muted">تاريخ الطلب: ${order.createdAt}</div>
      </div>

      <span class="badge pending">${order.status}</span>
    </div>
  `).join("");
}

function updateStats() {
  elements.categoriesCount.textContent = CATEGORIES.length;
  elements.servicesCount.textContent = PRODUCTS.length;
  elements.ordersCount.textContent = getOrders().length;
}

function bindGlobalEvents() {
  elements.navLinks.forEach(link => {
    link.addEventListener("click", () => goToSection(link.dataset.section));
 if (elements.rashqSearchInput) {
  elements.rashqSearchInput.addEventListener("input", () => {
    state.rashqSearch = elements.rashqSearchInput.value;
    state.rashqVisibleCount = 24;
    renderRashqProducts();
  });
}

if (elements.rashqPlatformFilter) {
  elements.rashqPlatformFilter.addEventListener("change", () => {
    state.rashqPlatform = elements.rashqPlatformFilter.value;
    state.rashqVisibleCount = 24;
    renderRashqProducts();
  });
}

if (elements.rashqSortFilter) {
  elements.rashqSortFilter.addEventListener("change", () => {
    state.rashqSort = elements.rashqSortFilter.value;
    state.rashqVisibleCount = 24;
    renderRashqProducts();
  });
}

if (elements.rashqLoadMoreBtn) {
  elements.rashqLoadMoreBtn.addEventListener("click", () => {
    state.rashqVisibleCount += 24;
    renderRashqProducts();
  });
}
  });

  document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => goToSection(button.dataset.go));
  });

  document.getElementById("projectStatusBtn").addEventListener("click", () => {
    showToast("النسخة الحالية Frontend فقط. جاهزة للتعديل والنشر المجاني.");
  });

  document.getElementById("refreshOrdersBtn").addEventListener("click", () => {
    renderOrders();
    showToast("تم تحديث الطلبات.");
  });

  document.getElementById("clearOrdersBtn").addEventListener("click", () => {
    const confirmed = confirm("هل تريد مسح كل الطلبات التجريبية من المتصفح؟");
    if (!confirmed) return;

    localStorage.removeItem("ed_orders");
    updateStats();
    renderOrders();
    showToast("تم مسح الطلبات التجريبية.");
  });
}

function init() {
  updateStats();
  renderCategoryChips();
  renderDashboardPreview();
  renderCategorySections();
  setupQuickOrderForm();
  setupNewOrderForm();
  renderOrders();
  bindGlobalEvents();
}

init();
