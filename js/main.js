/**
 * VANTA — Master Bilingual (AR / EN) Streetwear Storefront Engine
 * - Centralized selectProductVariant() & renderProductPicture()
 * - Loop-safe WebP -> JPG -> Monochrome Placeholder fallback handler
 * - Single-Image Lookbook Carousel (swipe, arrows, dots, keyboard, fullscreen)
 * - Wishlist & Recently Viewed (LocalStorage), Compare Products (up to 3)
 * - Size Guide (cm), FAQ Accordion, Quick View (Zoom, Accordion, Qty, Related, Mobile Sticky CTA)
 * - Exclusive WhatsApp contact via VANTA_CONFIG.whatsappNumber (201123813905)
 */

let currentLang = "ar";
let activeCategory = "all";
let activeColorFilter = "all";
let activeSizeFilter = "all";
let activePriceFilter = "all";
let searchQuery = "";
let sortMode = "default";
let currentLookIndex = 0;
let activeSizeGuideProductId = "vnt-h1";
let lastFocusedEl = null;
let detailTriggerEl = null;
let toastTimer = null;

// Persistent variant map: { [productId]: { variantId, size, qty } }
const selectedVariants = {};
let wishlistIds = [];
let recentIds = [];
let compareIds = [];
let bagItems = []; // [{ key, productId, variantId, size, qty }]
let activeDetailGalleryIndex = 0;

function getT() {
  return VANTA_CONFIG.translations[currentLang] || VANTA_CONFIG.translations.ar;
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeStorage(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {}
}

function getSavedLang() {
  try {
    const saved = localStorage.getItem("vanta_lang");
    return saved === "en" ? "en" : "ar";
  } catch (e) {
    return "ar";
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem("vanta_lang", lang);
  } catch (e) {}
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el && typeof val === "string") el.textContent = val;
}

function showToast(msg) {
  const el = document.getElementById("vanta-toast");
  if (!el || !msg) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
}

function getProductById(productId) {
  return VANTA_CONFIG.products.find((p) => p.id === productId) || null;
}

function getDefaultVariant(product) {
  return product.variants.find((v) => v.available) || product.variants[0];
}

function getVariantUnavailableSizes(product, variant) {
  if (variant && Array.isArray(variant.unavailableSizes)) {
    return variant.unavailableSizes;
  }
  return product.unavailableSizes || [];
}

function getProductSelection(product) {
  const saved = selectedVariants[product.id];
  let variant = getDefaultVariant(product);
  let qty = 1;

  if (saved) {
    const found = product.variants.find((v) => v.id === saved.variantId && v.available);
    if (found) variant = found;
    if (saved.qty && saved.qty >= 1 && saved.qty <= 10) {
      qty = saved.qty;
    }
  }

  const unavailSizes = getVariantUnavailableSizes(product, variant);
  let size = product.defaultSize;
  if (saved && saved.size && product.sizes.includes(saved.size) && !unavailSizes.includes(saved.size)) {
    size = saved.size;
  } else if (unavailSizes.includes(size)) {
    size = product.sizes.find((s) => !unavailSizes.includes(s)) || product.sizes[0];
  }

  selectedVariants[product.id] = { variantId: variant.id, size, qty };
  return { variant, size, qty };
}

/**
 * Centralized image renderer used by ALL product image instances.
 */
function renderProductPicture(pictureEl, variant) {
  if (!pictureEl || !variant) return;
  const imgEl = pictureEl.querySelector("img");
  let sourceEl = pictureEl.querySelector('source[type="image/webp"]');

  const jpgSrc = variant.imageJpg || "";
  const webpSrc = variant.imageWebp || "";
  const altText = (variant.alt && variant.alt[currentLang]) || "";

  if (webpSrc) {
    if (!sourceEl) {
      sourceEl = document.createElement("source");
      sourceEl.type = "image/webp";
      pictureEl.insertBefore(sourceEl, imgEl);
    }
    sourceEl.setAttribute("srcset", webpSrc);
  } else if (sourceEl) {
    sourceEl.remove();
  }

  if (imgEl && jpgSrc) {
    imgEl.dataset.fallbackStage = "0";
    imgEl.dataset.fallbackJpg = jpgSrc;
    const container = pictureEl.closest(".is-img-fallback") || pictureEl;
    if (container) container.classList.remove("is-img-fallback");
    imgEl.setAttribute("src", jpgSrc);
    imgEl.setAttribute("alt", altText);
  }
}

function getVariantGalleryImages(variant) {
  if (!variant) return [];
  if (Array.isArray(variant.images) && variant.images.length > 0) {
    return variant.images;
  }
  if (variant.imageJpg) {
    return [{ jpg: variant.imageJpg, webp: variant.imageWebp || "", alt: variant.alt }];
  }
  return [];
}

function setDetailGallerySlide(variant, index) {
  const imgs = getVariantGalleryImages(variant);
  const pic = document.getElementById("detail-picture");
  const counter = document.getElementById("detail-gallery-counter");
  const wrap = document.getElementById("detail-gallery-thumbs");
  if (!pic || imgs.length === 0) return;

  const total = imgs.length;
  activeDetailGalleryIndex = ((index % total) + total) % total;
  const chosen = imgs[activeDetailGalleryIndex];
  renderProductPicture(pic, {
    imageJpg: chosen.jpg,
    imageWebp: chosen.webp || "",
    alt: chosen.alt || variant.alt
  });
  if (counter) counter.textContent = `${activeDetailGalleryIndex + 1} / ${total}`;
  if (wrap) {
    wrap.querySelectorAll(".detail-thumb-btn").forEach((b, idx) => {
      b.classList.toggle("is-active", idx === activeDetailGalleryIndex);
    });
  }
}

function renderDetailGalleryThumbs(variant, resetIndex = true) {
  const wrap = document.getElementById("detail-gallery-thumbs");
  const pic = document.getElementById("detail-picture");
  const prevBtn = document.getElementById("detail-gal-prev");
  const nextBtn = document.getElementById("detail-gal-next");
  const counter = document.getElementById("detail-gallery-counter");
  const singleNote = document.getElementById("detail-single-view-note");
  if (!pic || !variant) return;

  const t = getT();
  const imgs = getVariantGalleryImages(variant);
  if (resetIndex || activeDetailGalleryIndex >= imgs.length) {
    activeDetailGalleryIndex = 0;
  }

  const hasMultiple = imgs.length > 1;
  if (prevBtn) prevBtn.hidden = !hasMultiple;
  if (nextBtn) nextBtn.hidden = !hasMultiple;
  if (counter) counter.textContent = `${activeDetailGalleryIndex + 1} / ${Math.max(1, imgs.length)}`;
  if (singleNote) {
    singleNote.hidden = hasMultiple;
    singleNote.textContent = t.gallery.singleViewNote;
  }

  if (!wrap) return;
  if (!hasMultiple) {
    wrap.hidden = true;
    wrap.innerHTML = "";
    return;
  }

  wrap.hidden = false;
  wrap.innerHTML = imgs
    .map(
      (imgObj, idx) => `
      <button type="button" class="detail-thumb-btn ${idx === activeDetailGalleryIndex ? "is-active" : ""}" data-img-idx="${idx}" aria-label="View image ${idx + 1}">
        <img src="${imgObj.jpg}" alt="${(imgObj.alt && imgObj.alt[currentLang]) || ""}" width="52" height="66">
      </button>`
    )
    .join("");

  wrap.querySelectorAll(".detail-thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setDetailGallerySlide(variant, Number(btn.dataset.imgIdx));
    });
  });
  bindImageFallbacks(wrap);
}

/**
 * Loop-safe image fallback: WebP -> JPG -> Clean VANTA Placeholder
 */
function handleImageFailure(imgEl) {
  if (!imgEl) return;
  const stage = Number(imgEl.dataset.fallbackStage || "0");
  const pic = imgEl.closest("picture");
  const container = imgEl.closest(
    ".product-media, .arrival-media, .detail-media, .collection-card, .lb-stage, .story-media, .js-product-picture"
  );

  if (stage === 0) {
    imgEl.dataset.fallbackStage = "1";
    const sourceEl = pic ? pic.querySelector('source[type="image/webp"]') : null;
    if (sourceEl) sourceEl.remove();
    const fallbackJpg = imgEl.dataset.fallbackJpg || imgEl.getAttribute("src") || "";
    if (fallbackJpg) {
      imgEl.removeAttribute("src");
      imgEl.setAttribute("src", fallbackJpg);
      return;
    }
  }

  imgEl.dataset.fallbackStage = "2";
  if (container) container.classList.add("is-img-fallback");
}

function bindImageFallbacks(root = document) {
  if (!root) return;
  root.querySelectorAll("img").forEach((imgEl) => {
    if (imgEl.dataset.fallbackBound === "true") return;
    imgEl.dataset.fallbackBound = "true";
    if (!imgEl.dataset.fallbackJpg) {
      imgEl.dataset.fallbackJpg = imgEl.getAttribute("src") || "";
    }
    imgEl.addEventListener("load", () => {
      const container = imgEl.closest(".is-img-fallback");
      if (container) container.classList.remove("is-img-fallback");
    });
    imgEl.addEventListener("error", () => handleImageFailure(imgEl));
    if (imgEl.complete && imgEl.naturalWidth === 0) {
      handleImageFailure(imgEl);
    }
  });
}

function getProductShareUrl(productId) {
  try {
    const u = new URL(window.location.href);
    u.searchParams.set("product", productId);
    u.hash = "products";
    return u.toString();
  } catch (e) {
    return `${VANTA_CONFIG.siteUrl}?product=${productId}#products`;
  }
}

function buildProductWhatsappUrl(product, variant, size, qty = 1) {
  const lang = currentLang;
  const prodName = product.name[lang];
  const colorName = variant.name[lang];
  const priceText = product.priceLabel[lang];
  const link = getProductShareUrl(product.id);

  const lines =
    lang === "ar"
      ? [
          "مرحباً فريق VANTA، أود الاستفسار عن طلب هذه القطعة:",
          `المنتج: ${prodName}`,
          `اللون: ${colorName}`,
          `المقاس: ${size}`,
          `الكمية: ${qty}`,
          `السعر المعروض: ${priceText}`,
          `الرابط: ${link}`
        ]
      : [
          "Hello VANTA team, I would like to inquire about ordering this item:",
          `Product: ${prodName}`,
          `Color: ${colorName}`,
          `Size: ${size}`,
          `Quantity: ${qty}`,
          `Displayed Price: ${priceText}`,
          `Link: ${link}`
        ];

  return `https://wa.me/${VANTA_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function buildGeneralWhatsappUrl() {
  const msg =
    currentLang === "ar"
      ? "مرحباً فريق VANTA، أود الاستفسار عن تشكيلة DROP 01 — CONCRETE SILENCE."
      : "Hello VANTA team, I would like to inquire about the DROP 01 — CONCRETE SILENCE collection.";
  return `https://wa.me/${VANTA_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

function selectProductVariant(productId, { variantId = null, size = null, qty = null } = {}) {
  const product = getProductById(productId);
  if (!product) return null;

  const current = getProductSelection(product);
  let nextVariant = current.variant;
  let nextSize = current.size;
  let nextQty = current.qty;

  if (variantId) {
    const found = product.variants.find((v) => v.id === variantId && v.available);
    if (found) nextVariant = found;
  }
  const unavailSizes = getVariantUnavailableSizes(product, nextVariant);
  if (size && product.sizes.includes(size) && !unavailSizes.includes(size)) {
    nextSize = size;
  } else if (unavailSizes.includes(nextSize)) {
    nextSize = product.sizes.find((s) => !unavailSizes.includes(s)) || product.sizes[0];
  }
  if (qty !== null && qty >= 1 && qty <= 10) {
    nextQty = qty;
  }

  selectedVariants[product.id] = { variantId: nextVariant.id, size: nextSize, qty: nextQty };
  syncProductInstancesInDOM(product, nextVariant, nextSize, nextQty);
  return { variant: nextVariant, size: nextSize, qty: nextQty };
}

function syncProductInstancesInDOM(product, variant, size, qty = 1) {
  const t = getT();
  const waUrl = buildProductWhatsappUrl(product, variant, size, qty);
  const colorName = variant.name[currentLang];

  // 1. Catalog card
  const card = document.querySelector(`.product-card[data-product-id="${product.id}"]`);
  if (card) {
    renderProductPicture(card.querySelector(".js-product-picture"), variant);
    const colorLabel = card.querySelector(".js-color-name");
    if (colorLabel) colorLabel.textContent = colorName;
    card.querySelectorAll(".color-swatch").forEach((sw) => {
      const sel = sw.dataset.variantId === variant.id;
      sw.classList.toggle("is-selected", sel);
      sw.setAttribute("aria-pressed", String(sel));
    });
    const unavailSizes = getVariantUnavailableSizes(product, variant);
    card.querySelectorAll(".size-btn").forEach((btn) => {
      const isUnavail = unavailSizes.includes(btn.dataset.size);
      const sel = btn.dataset.size === size && !isUnavail;
      btn.classList.toggle("is-unavailable", isUnavail);
      btn.disabled = isUnavail;
      btn.classList.toggle("is-selected", sel);
      btn.setAttribute("aria-pressed", String(sel));
      btn.title = isUnavail ? `${btn.dataset.size} — ${t.catalog.unavailableTag}` : btn.dataset.size;
    });
    const waBtn = card.querySelector(".js-order-wa");
    if (waBtn) {
      waBtn.href = waUrl;
      waBtn.textContent = `${t.catalog.orderBtn} (${size})`;
    }
  }

  // 2. New Arrivals & Complete the Fit
  const arrPic = document.querySelector(`.arrival-card[data-product-id="${product.id}"] .js-product-picture`);
  if (arrPic) renderProductPicture(arrPic, variant);

  document.querySelectorAll(`.look-piece-row[data-product-id="${product.id}"] .js-product-picture`).forEach((lp) => {
    renderProductPicture(lp, variant);
  });

  // 3. Open Quick View modal + Mobile Sticky CTA
  const detailContent = document.getElementById("detail-modal-content");
  if (detailContent && detailContent.dataset.productId === product.id) {
    renderProductPicture(document.getElementById("detail-picture"), variant);
    const detailColor = document.getElementById("detail-color-name");
    if (detailColor) detailColor.textContent = colorName;
    const qtyVal = document.getElementById("detail-qty-val");
    if (qtyVal) qtyVal.textContent = String(qty);

    detailContent.querySelectorAll(".js-detail-color").forEach((sw) => {
      const sel = sw.dataset.variantId === variant.id;
      sw.classList.toggle("is-selected", sel);
      sw.setAttribute("aria-pressed", String(sel));
    });
    const detailUnavailSizes = getVariantUnavailableSizes(product, variant);
    detailContent.querySelectorAll(".js-detail-size").forEach((btn) => {
      const isUnavail = detailUnavailSizes.includes(btn.dataset.size);
      const sel = btn.dataset.size === size && !isUnavail;
      btn.classList.toggle("is-unavailable", isUnavail);
      btn.disabled = isUnavail;
      btn.classList.toggle("is-selected", sel);
      btn.setAttribute("aria-pressed", String(sel));
      btn.title = isUnavail ? `${btn.dataset.size} — ${t.catalog.unavailableTag}` : btn.dataset.size;
    });
    renderDetailGalleryThumbs(variant, true);

    const detailWa = document.getElementById("detail-wa-btn");
    if (detailWa) {
      detailWa.href = waUrl;
      detailWa.textContent = `${t.catalog.orderBtn} (${colorName} · ${size} × ${qty})`;
    }

    const stickyWa = document.getElementById("detail-sticky-wa");
    const stickyMeta = document.getElementById("detail-sticky-meta");
    if (stickyWa) stickyWa.href = waUrl;
    if (stickyMeta) stickyMeta.textContent = `${product.priceLabel[currentLang]} · ${colorName} · ${size} × ${qty}`;
  }
}

/* ================= Wishlist, Recently Viewed & Compare ================= */
function updateWishlistBadge() {
  const badge = document.getElementById("wishlist-count-badge");
  if (!badge) return;
  badge.dataset.count = String(wishlistIds.length);
  badge.textContent = wishlistIds.length > 0 ? String(wishlistIds.length) : "";
}

function toggleWishlist(productId) {
  const t = getT();
  const idx = wishlistIds.indexOf(productId);
  if (idx >= 0) {
    wishlistIds.splice(idx, 1);
    showToast(t.catalog.wishRemovedToast);
  } else {
    wishlistIds.unshift(productId);
    showToast(t.catalog.wishAddedToast);
  }
  writeStorage("vanta_wishlist", wishlistIds);
  updateWishlistBadge();
  document.querySelectorAll(`.js-wish-btn[data-id="${productId}"]`).forEach((btn) => {
    const active = wishlistIds.includes(productId);
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
    btn.innerHTML = active ? "&#9829;" : "&#9825;";
  });
}

function recordRecentlyViewed(productId) {
  recentIds = [productId, ...recentIds.filter((id) => id !== productId)].slice(0, 4);
  writeStorage("vanta_recent", recentIds);
  renderRecentlyViewed();
}

function renderRecentlyViewed() {
  const sec = document.getElementById("recent-section");
  const grid = document.getElementById("recent-grid");
  if (!sec || !grid) return;
  const items = recentIds.map(getProductById).filter(Boolean);
  if (items.length === 0) {
    sec.hidden = true;
    return;
  }
  sec.hidden = false;
  const lang = currentLang;
  grid.innerHTML = items
    .map((p) => {
      const { variant } = getProductSelection(p);
      return `
      <button type="button" class="related-mini-card js-recent-open" data-id="${p.id}">
        <img src="${variant.imageJpg}" alt="${variant.alt[lang]}" loading="lazy">
        <div class="related-mini-info">
          <div>${p.name[lang]}</div>
          <div style="color:var(--text-muted);font-weight:600;">${p.priceLabel[lang]}</div>
        </div>
      </button>
    `;
    })
    .join("");
  bindImageFallbacks(grid);
  grid.querySelectorAll(".js-recent-open").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prod = getProductById(btn.dataset.id);
      if (prod) openProductDetailModal(prod, btn);
    });
  });
}

function updateCompareBar() {
  const bar = document.getElementById("compare-bar");
  const txt = document.getElementById("compare-bar-text");
  const openBtn = document.getElementById("compare-open-btn");
  const clearBtn = document.getElementById("compare-clear-btn");
  if (!bar) return;
  const t = getT();
  bar.classList.toggle("is-visible", compareIds.length > 0);
  if (txt) txt.textContent = t.catalog.compareBarText.replace("{count}", String(compareIds.length));
  if (openBtn) openBtn.textContent = t.catalog.compareOpenBtn;
  if (clearBtn) clearBtn.textContent = t.catalog.compareClearBtn;
}

function toggleCompare(productId) {
  const t = getT();
  const idx = compareIds.indexOf(productId);
  if (idx >= 0) {
    compareIds.splice(idx, 1);
  } else {
    if (compareIds.length >= 3) {
      showToast(t.catalog.compareLimitToast);
      return;
    }
    compareIds.push(productId);
  }
  updateCompareBar();
  document.querySelectorAll(`.js-compare-btn[data-id="${productId}"]`).forEach((btn) => {
    const active = compareIds.includes(productId);
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
    btn.textContent = active ? t.catalog.compareAdded : t.catalog.compareAdd;
  });
}

/* ================= Demo Inquiry Bag (LocalStorage + WhatsApp) ================= */
function updateBagBadge() {
  const badge = document.getElementById("bag-count-badge");
  if (!badge) return;
  const totalQty = bagItems.reduce((sum, item) => sum + (item.qty || 1), 0);
  badge.dataset.count = String(totalQty);
  badge.textContent = totalQty > 0 ? String(totalQty) : "";
}

function addToInquiryBag(productId, variantId, size, qty = 1) {
  const product = getProductById(productId);
  if (!product) return;
  const variant = product.variants.find((v) => v.id === variantId && v.available) || getDefaultVariant(product);
  if (!variant || !size) return;

  const key = `${product.id}__${variant.id}__${size}`;
  const existing = bagItems.find((item) => item.key === key);
  if (existing) {
    existing.qty = Math.min(10, existing.qty + qty);
  } else {
    bagItems.push({ key, productId: product.id, variantId: variant.id, size, qty: Math.min(10, Math.max(1, qty)) });
  }
  writeStorage("vanta_bag", bagItems);
  updateBagBadge();

  const t = getT();
  const lang = currentLang;
  showToast(
    t.bag.addedToast
      .replace("{name}", product.name[lang])
      .replace("{color}", variant.name[lang])
      .replace("{size}", size)
  );
}

function buildBagWhatsappUrl() {
  const lang = currentLang;
  let subtotal = 0;
  const itemLines = bagItems
    .map((entry, idx) => {
      const prod = getProductById(entry.productId);
      if (!prod) return null;
      const variant = prod.variants.find((v) => v.id === entry.variantId && v.available) || getDefaultVariant(prod);
      const lineTotal = prod.priceNum * entry.qty;
      subtotal += lineTotal;
      return lang === "ar"
        ? `${idx + 1}. ${prod.name.ar} | اللون: ${variant.name.ar} | المقاس: ${entry.size} | الكمية: ${entry.qty} | السعر: ${prod.priceLabel.ar}`
        : `${idx + 1}. ${prod.name.en} | Color: ${variant.name.en} | Size: ${entry.size} | Qty: ${entry.qty} | Price: ${prod.priceLabel.en}`;
    })
    .filter(Boolean);

  const formattedTotal = subtotal.toLocaleString("en-US");
  const lines =
    lang === "ar"
      ? [
          "مرحباً فريق VANTA، أود الاستفسار عن طلب هذه القطع من حقيبة الاستفسار:",
          ...itemLines,
          `الإجمالي التقديري: ${formattedTotal} ج.م`,
          `رابط المتجر: ${VANTA_CONFIG.siteUrl}`,
          "(ملاحظة: أتفهم أن هذا استفسار لتأكيد توفر الألوان والمقاسات وليس تأكيداً نهائياً للطلب أو الدفع)."
        ]
      : [
          "Hello VANTA team, I would like to inquire about ordering these items from my Inquiry Bag:",
          ...itemLines,
          `Estimated Subtotal: ${formattedTotal} EGP`,
          `Store URL: ${VANTA_CONFIG.siteUrl}`,
          "(Note: I understand this is an inquiry to confirm color/size availability and not a completed order or payment.)"
        ];

  return `https://wa.me/${VANTA_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function openBagModal(triggerEl) {
  const modal = document.getElementById("bag-modal");
  const content = document.getElementById("bag-modal-content");
  if (!modal || !content) return;
  if (triggerEl) lastFocusedEl = triggerEl;

  const t = getT();
  const lang = currentLang;
  bagItems = bagItems.filter((item) => Boolean(getProductById(item.productId)));

  let subtotal = 0;
  const rowsHtml = bagItems
    .map((entry) => {
      const prod = getProductById(entry.productId);
      const variant = prod.variants.find((v) => v.id === entry.variantId && v.available) || getDefaultVariant(prod);
      subtotal += prod.priceNum * entry.qty;
      return `
        <div class="look-piece-row">
          <img src="${variant.imageJpg}" alt="${variant.alt[lang]}" class="look-piece-thumb" width="54" height="70">
          <div class="look-piece-info">
            <div class="look-piece-name">${prod.name[lang]}</div>
            <div class="look-piece-meta">${variant.name[lang]} · ${entry.size} · ${prod.priceLabel[lang]}</div>
          </div>
          <div class="qty-control">
            <button type="button" class="qty-btn js-bag-dec" data-key="${entry.key}" aria-label="Decrease quantity">&minus;</button>
            <span class="qty-val">${entry.qty}</span>
            <button type="button" class="qty-btn js-bag-inc" data-key="${entry.key}" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="compare-toggle-btn js-bag-rem" data-key="${entry.key}">${t.wishlist.removeBtn}</button>
        </div>`;
    })
    .join("");

  const formattedSubtotal = lang === "ar" ? `${subtotal.toLocaleString("en-US")} ج.م` : `${subtotal.toLocaleString("en-US")} EGP`;
  const waBagUrl = buildBagWhatsappUrl();

  content.innerHTML = `
    <button type="button" id="bag-close-btn" class="detail-close" aria-label="Close">&times;</button>
    <h3 id="bag-modal-title" class="display-title" style="font-size:1.5rem;">${t.bag.title}</h3>
    <p style="font-size:0.82rem;color:var(--text-muted);">${t.bag.note}</p>
    ${
      bagItems.length === 0
        ? `<div class="empty-state" style="padding:32px 16px;">
             <h4 class="display-title">${t.bag.emptyTitle}</h4>
             <p class="empty-state-text">${t.bag.emptyText}</p>
           </div>`
        : `<div class="look-outfit-items" style="border-top:none;padding-top:0;">${rowsHtml}</div>
           <div class="bag-summary-bar">
             <strong>${t.bag.subtotalLabel}</strong>
             <span class="product-price" style="font-size:1.05rem;">${formattedSubtotal}</span>
           </div>
           <div style="display:flex;flex-wrap:wrap;gap:10px;">
             <a href="${waBagUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-accent" style="flex:1;">${t.bag.checkoutWaBtn}</a>
             <button type="button" id="bag-clear-btn" class="btn btn-outline-dark btn-sm">${t.bag.clearBtn}</button>
           </div>
           <p class="detail-disclaimer">${t.bag.disclaimer}</p>`
    }
  `;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  bindImageFallbacks(content);

  const closeBtn = document.getElementById("bag-close-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => closeGenericModal("bag-modal"));
    closeBtn.focus();
  }
  content.querySelectorAll(".js-bag-dec").forEach((b) => {
    b.addEventListener("click", () => {
      const it = bagItems.find((x) => x.key === b.dataset.key);
      if (!it) return;
      if (it.qty <= 1) {
        bagItems = bagItems.filter((x) => x.key !== b.dataset.key);
      } else {
        it.qty -= 1;
      }
      writeStorage("vanta_bag", bagItems);
      updateBagBadge();
      openBagModal(null);
    });
  });
  content.querySelectorAll(".js-bag-inc").forEach((b) => {
    b.addEventListener("click", () => {
      const it = bagItems.find((x) => x.key === b.dataset.key);
      if (!it) return;
      it.qty = Math.min(10, it.qty + 1);
      writeStorage("vanta_bag", bagItems);
      updateBagBadge();
      openBagModal(null);
    });
  });
  content.querySelectorAll(".js-bag-rem").forEach((b) => {
    b.addEventListener("click", () => {
      bagItems = bagItems.filter((x) => x.key !== b.dataset.key);
      writeStorage("vanta_bag", bagItems);
      updateBagBadge();
      showToast(t.bag.removedToast);
      openBagModal(null);
    });
  });
  const clearBtn = document.getElementById("bag-clear-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      bagItems = [];
      writeStorage("vanta_bag", bagItems);
      updateBagBadge();
      showToast(t.bag.clearedToast);
      openBagModal(null);
    });
  }
}

function openWishlistModal(triggerEl) {
  const modal = document.getElementById("wishlist-modal");
  const content = document.getElementById("wishlist-modal-content");
  if (!modal || !content) return;
  lastFocusedEl = triggerEl || document.activeElement;
  const t = getT();
  const lang = currentLang;
  const items = wishlistIds.map(getProductById).filter(Boolean);

  content.innerHTML = `
    <button type="button" id="wish-close-btn" class="detail-close" aria-label="Close">&times;</button>
    <h3 id="wishlist-modal-title" class="display-title" style="font-size:1.5rem;">${t.wishlist.title}</h3>
    <p style="font-size:0.82rem;color:var(--text-muted);">${t.wishlist.note}</p>
    ${
      items.length === 0
        ? `<div class="empty-state" style="padding:32px 16px;">
             <h4 class="display-title">${t.wishlist.emptyTitle}</h4>
             <p class="empty-state-text">${t.wishlist.emptyText}</p>
           </div>`
        : `<div class="look-outfit-items" style="border-top:none;padding-top:0;">
            ${items
              .map((p) => {
                const { variant } = getProductSelection(p);
                return `
                <div class="look-piece-row">
                  <img src="${variant.imageJpg}" alt="${variant.alt[lang]}" class="look-piece-thumb" width="54" height="70">
                  <div class="look-piece-info">
                    <div class="look-piece-name">${p.name[lang]}</div>
                    <div class="look-piece-meta">${p.priceLabel[lang]}</div>
                  </div>
                  <button type="button" class="btn btn-outline-dark look-piece-btn js-w-qv" data-id="${p.id}">${t.wishlist.viewBtn}</button>
                  <button type="button" class="compare-toggle-btn js-w-rem" data-id="${p.id}">${t.wishlist.removeBtn}</button>
                </div>`;
              })
              .join("")}
          </div>`
    }
  `;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  bindImageFallbacks(content);

  const closeBtn = document.getElementById("wish-close-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => closeGenericModal("wishlist-modal"));
    closeBtn.focus();
  }
  content.querySelectorAll(".js-w-qv").forEach((b) => {
    b.addEventListener("click", () => {
      closeGenericModal("wishlist-modal");
      const prod = getProductById(b.dataset.id);
      if (prod) openProductDetailModal(prod, b);
    });
  });
  content.querySelectorAll(".js-w-rem").forEach((b) => {
    b.addEventListener("click", () => {
      toggleWishlist(b.dataset.id);
      openWishlistModal(triggerEl);
    });
  });
}

function openCompareModal(triggerEl) {
  const modal = document.getElementById("compare-modal");
  const content = document.getElementById("compare-modal-content");
  if (!modal || !content) return;
  lastFocusedEl = triggerEl || document.activeElement;
  const t = getT();
  const lang = currentLang;
  const items = compareIds.map(getProductById).filter(Boolean);

  content.innerHTML = `
    <button type="button" id="cmp-close-btn" class="detail-close" aria-label="Close">&times;</button>
    <h3 id="compare-modal-title" class="display-title" style="font-size:1.5rem;">${t.compare.title}</h3>
    ${
      items.length < 2
        ? `<p style="color:var(--text-muted);">${t.compare.empty}</p>`
        : `<div class="sg-table-wrap">
            <table class="sg-table">
              <thead>
                <tr>
                  <th></th>
                  ${items.map((p) => `<th>${p.name[lang]}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>${t.compare.rowPrice}</strong></td>${items.map((p) => `<td>${p.priceLabel[lang]}</td>`).join("")}</tr>
                <tr><td><strong>${t.compare.rowCategory}</strong></td>${items.map((p) => `<td>${p.categoryLabel[lang]}</td>`).join("")}</tr>
                <tr><td><strong>${t.compare.rowColors}</strong></td>${items
                  .map((p) => `<td>${p.variants.filter((v) => v.available).map((v) => v.name[lang]).join(", ")}</td>`)
                  .join("")}</tr>
                <tr><td><strong>${t.compare.rowSizes}</strong></td>${items
                  .map((p) => `<td>${p.sizes.filter((s) => !(p.unavailableSizes || []).includes(s)).join(", ")}</td>`)
                  .join("")}</tr>
                <tr><td><strong>${t.compare.rowFabric}</strong></td>${items.map((p) => `<td>${p.fabric[lang]}</td>`).join("")}</tr>
                <tr><td><strong>${t.compare.rowFit}</strong></td>${items.map((p) => `<td>${p.fit[lang]}</td>`).join("")}</tr>
              </tbody>
            </table>
          </div>`
    }
  `;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  const closeBtn = document.getElementById("cmp-close-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => closeGenericModal("compare-modal"));
    closeBtn.focus();
  }
}

function openSizeGuideModal(productOrCatId = "vnt-h1", triggerEl = null) {
  const modal = document.getElementById("size-guide-modal");
  const content = document.getElementById("size-guide-content");
  if (!modal || !content) return;
  lastFocusedEl = triggerEl || document.activeElement;

  const matchedById = getProductById(productOrCatId);
  const matchedByCat = VANTA_CONFIG.products.find((p) => p.category === productOrCatId);
  const initialProd = matchedById || matchedByCat || VANTA_CONFIG.products[0];
  activeSizeGuideProductId = initialProd.id;

  const renderSG = () => {
    const t = getT();
    const lang = currentLang;
    const prod = getProductById(activeSizeGuideProductId) || VANTA_CONFIG.products[0];
    const sg = prod.sizeGuide;
    const bodyChart = prod.bodyChart || VANTA_PRELIMINARY_BODY_CHARTS.tops;
    const availSizes = prod.sizes.filter((s) => !(prod.unavailableSizes || []).includes(s));
    const waSizingMsg =
      lang === "ar"
        ? `مرحباً فريق VANTA، أحتاج مساعدة في اختيار المقاس المناسب لقطعة: ${prod.name.ar}`
        : `Hello VANTA team, I need sizing guidance for: ${prod.name.en}`;
    const waSizingUrl = `https://wa.me/${VANTA_CONFIG.whatsappNumber}?text=${encodeURIComponent(waSizingMsg)}`;

    const verifiedGarmentHtml =
      sg && sg.measurementsConfirmed && Array.isArray(sg.rows) && sg.rows.length > 0
        ? `<div class="sg-section-block">
             <div style="margin-bottom:8px;"><strong>${t.sizeGuideModal.verifiedTableLabel}</strong></div>
             <div class="sg-table-wrap">
               <table class="sg-table">
                 <thead><tr>${sg.columns[lang].map((col) => `<th>${col}</th>`).join("")}</tr></thead>
                 <tbody>${sg.rows.map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
               </table>
             </div>
           </div>`
        : "";

    const bodyChartHtml = `
      <div class="sg-section-block">
        <div class="sg-prelim-banner">${t.sizeGuideModal.preliminaryBanner}</div>
        <div style="margin:10px 0 8px;"><strong>${t.sizeGuideModal.bodyTableLabel}</strong></div>
        <div class="sg-table-wrap">
          <table class="sg-table">
            <thead>
              <tr>${bodyChart.columns[lang].map((col) => `<th>${col}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${bodyChart.rows
                .map((row) => {
                  const isSupported = prod.sizes.includes(row.size);
                  const isUnavail = (prod.unavailableSizes || []).includes(row.size);
                  return `
                  <tr class="${isSupported ? "" : "sg-row-muted"}">
                    <td><strong>${row.size}</strong></td>
                    <td>${row.range}</td>
                    <td>${row.note[lang]}${isSupported ? (isUnavail ? ` (${t.catalog.unavailableTag})` : "") : ""}</td>
                  </tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    const visualDiagramHtml =
      bodyChart.type === "accessories"
        ? ""
        : `<div class="sg-visual-guide">
             <svg viewBox="0 0 140 190" width="110" height="150" aria-hidden="true">
               <circle cx="70" cy="24" r="14" fill="none" stroke="currentColor" stroke-width="2"/>
               <path d="M44 50 C44 42, 96 42, 96 50 L106 102 L92 105 L88 72 L88 180 L74 180 L72 122 L68 122 L66 180 L52 180 L52 72 L48 105 L34 102 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
               <line x1="46" y1="68" x2="94" y2="68" stroke="#C83E2B" stroke-width="2.5" stroke-dasharray="3 2"/>
               <line x1="51" y1="94" x2="89" y2="94" stroke="#C83E2B" stroke-width="2.5" stroke-dasharray="3 2"/>
               <line x1="47" y1="116" x2="93" y2="116" stroke="#C83E2B" stroke-width="2.5" stroke-dasharray="3 2"/>
             </svg>
             <div class="sg-measure-steps">
               <strong>${t.sizeGuideModal.howTitle}</strong>
               <p>${t.sizeGuideModal.howChest}</p>
               <p>${t.sizeGuideModal.howWaist}</p>
               <p>${t.sizeGuideModal.howHips}</p>
             </div>
           </div>`;

    content.innerHTML = `
      <button type="button" id="sg-close-btn" class="detail-close" aria-label="Close">&times;</button>
      <span class="eyebrow"><span class="eyebrow-dot"></span> ${t.sizeGuideModal.eyebrow}</span>
      <h3 id="sg-modal-title" class="display-title" style="font-size:1.45rem;">${prod.name[lang]}</h3>
      <select id="sg-product-select" class="sg-product-select" aria-label="${t.sizeGuideModal.title}">
        ${VANTA_CONFIG.products
          .map((p) => `<option value="${p.id}" ${p.id === prod.id ? "selected" : ""}>${p.categoryLabel[lang]} — ${p.name[lang]}</option>`)
          .join("")}
      </select>
      <div class="sg-fit-box">
        <strong>${t.sizeGuideModal.fitGuidanceTitle}:</strong>
        <p style="color:var(--text-muted);">${sg ? sg.fitGuidance[lang] : prod.fit[lang]}</p>
        <div style="margin-top:4px;"><strong>${t.sizeGuideModal.availSizesLabel}</strong></div>
        <div class="sg-pills-row">${availSizes.map((s) => `<span class="sg-pill">${s}</span>`).join("")}</div>
      </div>
      ${verifiedGarmentHtml}
      ${bodyChartHtml}
      <div class="sg-choose-box">
        <strong>${t.sizeGuideModal.chooseTitle}:</strong>
        <p style="color:var(--text-muted);">${t.sizeGuideModal.chooseText}</p>
      </div>
      ${
        bodyChart.type === "accessories"
          ? `<div style="background:var(--bg-surface);padding:14px;font-size:0.84rem;">
               <strong>${t.sizeGuideModal.howTitle}:</strong> ${t.sizeGuideModal.howAccessory}
             </div>`
          : visualDiagramHtml
      }
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-top:4px;">
        <span style="font-size:0.78rem;color:var(--text-muted);flex:1;min-width:200px;">${t.sizeGuideModal.pendingNote}</span>
        <a href="${waSizingUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-sm">${t.sizeGuideModal.askSizingBtn}</a>
      </div>
    `;

    const closeBtn = document.getElementById("sg-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => closeGenericModal("size-guide-modal"));
      closeBtn.focus();
    }
    const prodSelect = document.getElementById("sg-product-select");
    if (prodSelect) {
      prodSelect.addEventListener("change", () => {
        activeSizeGuideProductId = prodSelect.value;
        renderSG();
      });
    }
  };

  renderSG();
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeGenericModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  const detailModal = document.getElementById("detail-modal");
  if (!detailModal || !detailModal.classList.contains("is-open")) {
    document.body.classList.remove("modal-open");
  }
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
  }
}

/* ================= Lookbook Single-Image Carousel ================= */
function renderLookbookCarousel() {
  const t = getT();
  const slides = t.lookbook;
  const item = slides[currentLookIndex] || slides[0];
  const pic = document.getElementById("lb-picture");
  const img = document.getElementById("lb-img");
  const cap = document.getElementById("lb-caption");
  const counter = document.getElementById("lb-counter");
  const dotsWrap = document.getElementById("lb-dots");
  if (!pic || !img || !item) return;

  let sourceEl = pic.querySelector('source[type="image/webp"]');
  if (item.webp) {
    if (!sourceEl) {
      sourceEl = document.createElement("source");
      sourceEl.type = "image/webp";
      pic.insertBefore(sourceEl, img);
    }
    sourceEl.setAttribute("srcset", item.webp);
  } else if (sourceEl) {
    sourceEl.remove();
  }

  img.dataset.fallbackStage = "0";
  img.dataset.fallbackJpg = item.src;
  img.src = item.src;
  img.alt = item.alt;
  if (cap) cap.textContent = item.caption;
  if (counter) counter.textContent = `${currentLookIndex + 1} / ${slides.length}`;

  if (dotsWrap) {
    dotsWrap.innerHTML = slides
      .map(
        (s, idx) => `
      <button
        type="button"
        class="lb-dot ${idx === currentLookIndex ? "is-active" : ""}"
        data-idx="${idx}"
        role="tab"
        aria-selected="${idx === currentLookIndex ? "true" : "false"}"
        aria-label="${s.caption}"
      ></button>`
      )
      .join("");
    dotsWrap.querySelectorAll(".lb-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        currentLookIndex = Number(dot.dataset.idx);
        renderLookbookCarousel();
      });
    });
  }
}

function stepLookbook(delta) {
  const total = getT().lookbook.length;
  currentLookIndex = (currentLookIndex + delta + total) % total;
  renderLookbookCarousel();
  const modal = document.getElementById("lookbook-modal");
  if (modal && modal.classList.contains("is-open")) {
    updateLookbookModalView();
  }
}

function updateLookbookModalView() {
  const t = getT();
  const slides = t.lookbook;
  if (!slides || slides.length === 0) return;
  currentLookIndex = ((currentLookIndex % slides.length) + slides.length) % slides.length;
  const item = slides[currentLookIndex];
  const modalImg = document.getElementById("modal-img");
  const modalCaption = document.getElementById("modal-caption");
  const modalCounter = document.getElementById("modal-counter");
  if (!item || !modalImg || !modalCaption) return;
  modalImg.dataset.fallbackStage = "0";
  modalImg.dataset.fallbackJpg = item.src;
  modalImg.src = item.src;
  modalImg.alt = item.alt;
  modalCaption.textContent = item.caption;
  if (modalCounter) modalCounter.textContent = `${currentLookIndex + 1} / ${slides.length}`;
}

function setupLookbookCarousel() {
  const prev = document.getElementById("lb-prev");
  const next = document.getElementById("lb-next");
  const stage = document.getElementById("lb-stage");
  const openBtn = document.getElementById("lb-open-fullscreen");
  const modal = document.getElementById("lookbook-modal");
  const closeBtn = document.getElementById("modal-close");

  if (prev) prev.addEventListener("click", () => stepLookbook(-1));
  if (next) next.addEventListener("click", () => stepLookbook(1));

  if (openBtn && modal && closeBtn) {
    openBtn.addEventListener("click", () => {
      lastFocusedEl = openBtn;
      updateLookbookModalView();
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      closeBtn.focus();
    });
  }

  if (stage) {
    let startX = 0;
    stage.addEventListener("touchstart", (e) => {
      startX = e.changedTouches[0].screenX;
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].screenX - startX;
      if (Math.abs(dx) > 45) {
        const isRtl = document.documentElement.dir === "rtl";
        stepLookbook(dx < 0 ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1));
      }
    }, { passive: true });
  }
}


/* ================= Desktop Mega Menu ================= */
function renderMegaMenu() {
  const grid = document.getElementById("mega-grid");
  if (!grid) return;
  const t = getT();
  grid.innerHTML = t.collection.cards
    .map(
      (c) => `
      <a href="#products" class="mega-cat-link" data-mega-cat="${c.cat}">
        <img src="${c.img}" alt="${c.name}" width="44" height="56" loading="lazy">
        <div>
          <div class="mega-cat-name">${c.name}</div>
          <div class="mega-cat-count">${c.count}</div>
        </div>
      </a>`
    )
    .join("");

  grid.querySelectorAll("[data-mega-cat]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      activateCategoryFilter(link.dataset.megaCat);
      const sec = document.getElementById("products");
      if (sec) sec.scrollIntoView({ behavior: "smooth" });
      const mm = document.getElementById("mega-menu");
      const mt = document.getElementById("mega-trigger");
      if (mm) mm.classList.remove("is-open");
      if (mt) mt.setAttribute("aria-expanded", "false");
    });
  });
  bindImageFallbacks(grid);
}

/* ================= Real Color Filter (Available Variants Only) ================= */
function populateColorFilter() {
  const sel = document.getElementById("color-filter");
  if (!sel) return;
  const t = getT();
  const lang = currentLang;
  const seen = new Map();
  VANTA_CONFIG.products.forEach((p) => {
    p.variants
      .filter((v) => v.available)
      .forEach((v) => {
        const key = v.name.en.toLowerCase();
        if (!seen.has(key)) seen.set(key, v.name[lang]);
      });
  });

  const currentVal = activeColorFilter;
  sel.innerHTML = `<option value="all">${t.catalog.colorFilterAll}</option>` +
    Array.from(seen.entries())
      .map(([k, label]) => `<option value="${k}">${label}</option>`)
      .join("");
  sel.value = seen.has(currentVal) ? currentVal : "all";
}

/* ================= Interactive Bilingual Search Autocomplete ================= */
function renderSearchAutocomplete() {
  const box = document.getElementById("search-autocomplete");
  if (!box) return;
  const q = searchQuery.trim().toLowerCase();
  if (!q) {
    box.classList.remove("is-open");
    box.innerHTML = "";
    return;
  }
  const lang = currentLang;
  const matches = VANTA_CONFIG.products
    .filter((p) => {
      const hay = `${p.name.en} ${p.name.ar} ${p.categoryLabel.en} ${p.categoryLabel.ar}`.toLowerCase();
      return hay.includes(q);
    })
    .slice(0, 6);

  if (matches.length === 0) {
    box.classList.remove("is-open");
    box.innerHTML = "";
    return;
  }

  box.innerHTML = matches
    .map((p) => {
      const { variant } = getProductSelection(p);
      return `
      <button type="button" class="search-ac-item" role="option" data-id="${p.id}">
        <img src="${variant.imageJpg}" alt="${variant.alt[lang]}" width="38" height="48">
        <div>
          <div class="search-ac-name">${p.name[lang]}</div>
          <div class="search-ac-meta">${p.categoryLabel[lang]} · ${p.priceLabel[lang]}</div>
        </div>
      </button>`;
    })
    .join("");
  box.classList.add("is-open");

  box.querySelectorAll(".search-ac-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      box.classList.remove("is-open");
      const prod = getProductById(btn.dataset.id);
      if (prod) openProductDetailModal(prod, btn);
    });
  });
}

/* ================= Accessible Modal Focus Trap ================= */
function trapFocusInOpenModal(e) {
  if (e.key !== "Tab") return;
  const openModal = document.querySelector(".modal-overlay.is-open");
  if (!openModal) return;
  const focusables = Array.from(
    openModal.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), summary, [tabindex]:not([tabindex="-1"])')
  ).filter((el) => el.offsetParent !== null);
  if (focusables.length === 0) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

/* ================= Renderers ================= */
function updateCategoryFilterCounts() {
  const t = getT();
  const prods = VANTA_CONFIG.products;
  setText("filter-all", `${t.catalog.catAll} (${prods.length})`);
  const map = {
    hoodies: ["filter-hoodies", t.catalog.catHoodies],
    tees: ["filter-tees", t.catalog.catTees],
    sweatpants: ["filter-sweatpants", t.catalog.catSweatpants],
    pants: ["filter-pants", t.catalog.catPants],
    outerwear: ["filter-outerwear", t.catalog.catOuterwear],
    accessories: ["filter-accessories", t.catalog.catAccessories]
  };
  Object.keys(map).forEach((c) => {
    const count = prods.filter((p) => p.category === c).length;
    setText(map[c][0], `${map[c][1]} (${count})`);
  });
}

function renderNewArrivals() {
  const grid = document.getElementById("arrivals-grid");
  if (!grid) return;
  const t = getT();
  const items = VANTA_CONFIG.products.filter((p) => p.isNewArrival).slice(0, 4);

  grid.innerHTML = items
    .map((p) => {
      const { variant } = getProductSelection(p);
      return `
      <article class="arrival-card" data-product-id="${p.id}">
        <div class="arrival-media">
          <picture class="js-product-picture">
            <source srcset="${variant.imageWebp}" type="image/webp">
            <img src="${variant.imageJpg}" alt="${variant.alt[currentLang]}" width="900" height="1200" loading="lazy">
          </picture>
          <span class="product-tag">${p.tag[currentLang]}</span>
        </div>
        <div class="arrival-body">
          <span class="product-cat">${p.categoryLabel[currentLang]}</span>
          <h3 class="display-title" style="font-size:1.05rem;">${p.name[currentLang]}</h3>
          <span class="product-price" style="font-size:0.86rem;">${p.priceLabel[currentLang]}</span>
          <button type="button" class="btn btn-outline-dark btn-sm btn-full js-arrival-qv" data-id="${p.id}" style="margin-top:8px;">${t.catalog.detailsBtn}</button>
        </div>
      </article>
    `;
    })
    .join("");

  grid.querySelectorAll(".js-arrival-qv").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prod = getProductById(btn.dataset.id);
      if (prod) openProductDetailModal(prod, btn);
    });
  });
}

function renderCategoryCards() {
  const grid = document.getElementById("collection-grid");
  if (!grid) return;
  const t = getT();

  grid.innerHTML = t.collection.cards
    .map(
      (c) => `
      <a href="#products" class="collection-card" data-collection-filter="${c.cat}">
        <picture>
          <source srcset="${c.webp}" type="image/webp">
          <img src="${c.img}" alt="${c.name}" width="900" height="1200" loading="lazy">
        </picture>
        <div class="collection-overlay">
          <span class="collection-count">${c.count}</span>
          <h3 class="display-title collection-name">${c.name}</h3>
          <span class="collection-link">${t.collection.filterLink}</span>
        </div>
      </a>
    `
    )
    .join("");

  grid.querySelectorAll("[data-collection-filter]").forEach((card) => {
    card.addEventListener("click", (e) => {
      e.preventDefault();
      activateCategoryFilter(card.dataset.collectionFilter);
      const productsSection = document.getElementById("products");
      if (productsSection) productsSection.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function renderCompleteTheLook() {
  const grid = document.getElementById("looks-grid");
  if (!grid) return;
  const t = getT();

  grid.innerHTML = t.looksSection.outfits
    .map((outfit) => {
      const pieces = outfit.productIds.map(getProductById).filter(Boolean);
      return `
        <article class="look-outfit-card">
          <div>
            <h3 class="display-title" style="font-size:1.25rem;margin-bottom:6px;">${outfit.title}</h3>
            <p style="font-size:0.86rem;color:var(--text-muted);">${outfit.subtitle}</p>
          </div>
          <div class="look-outfit-items">
            ${pieces
              .map((p) => {
                const { variant } = getProductSelection(p);
                return `
              <div class="look-piece-row" data-product-id="${p.id}">
                <picture class="js-product-picture">
                  <source srcset="${variant.imageWebp}" type="image/webp">
                  <img src="${variant.imageJpg}" alt="${variant.alt[currentLang]}" class="look-piece-thumb" width="54" height="70" loading="lazy">
                </picture>
                <div class="look-piece-info">
                  <div class="look-piece-name">${p.name[currentLang]}</div>
                  <div class="look-piece-meta">${p.priceLabel[currentLang]}</div>
                </div>
                <button type="button" class="btn btn-outline-dark look-piece-btn js-look-qv" data-id="${p.id}">${t.looksSection.quickViewBtn}</button>
              </div>
            `;
              })
              .join("")}
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".js-look-qv").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prod = getProductById(btn.dataset.id);
      if (prod) openProductDetailModal(prod, btn);
    });
  });
}

function renderFaq() {
  const wrap = document.getElementById("faq-list");
  if (!wrap) return;
  const t = getT();
  wrap.innerHTML = t.faq.items
    .map(
      (item) => `
      <details class="faq-item">
        <summary>${item.q}</summary>
        <div class="faq-answer">${item.a}</div>
      </details>
    `
    )
    .join("");
}

function renderActiveFiltersBar() {
  const bar = document.getElementById("active-filters-bar");
  if (!bar) return;
  const t = getT();
  const catNames = {
    hoodies: t.catalog.catHoodies,
    tees: t.catalog.catTees,
    sweatpants: t.catalog.catSweatpants,
    pants: t.catalog.catPants,
    outerwear: t.catalog.catOuterwear,
    accessories: t.catalog.catAccessories
  };
  const chips = [];
  if (activeCategory !== "all") chips.push(catNames[activeCategory] || activeCategory);
  if (activeColorFilter !== "all") {
    const cf = document.getElementById("color-filter");
    const colorText = cf && cf.selectedOptions[0] ? cf.selectedOptions[0].textContent : activeColorFilter;
    chips.push(`${t.catalog.colorLabel} ${colorText}`);
  }
  if (activeSizeFilter !== "all") chips.push(`${t.catalog.sizeLabel} ${activeSizeFilter}`);
  if (activePriceFilter !== "all") {
    const pf = document.getElementById("price-filter");
    const priceText = pf && pf.selectedOptions[0] ? pf.selectedOptions[0].textContent : activePriceFilter;
    chips.push(priceText);
  }
  if (searchQuery.trim()) chips.push(`"${searchQuery.trim()}"`);

  if (chips.length === 0) {
    bar.innerHTML = "";
    return;
  }

  bar.innerHTML = `
    ${chips.map((c) => `<span class="filter-chip">${c}</span>`).join("")}
    <button type="button" id="clear-all-filters-btn" class="filter-clear-all">${t.catalog.clearAllFilters}</button>
  `;
  const btn = document.getElementById("clear-all-filters-btn");
  if (btn) btn.addEventListener("click", resetAllFilters);
}

function resetAllFilters() {
  searchQuery = "";
  activeColorFilter = "all";
  activeSizeFilter = "all";
  activePriceFilter = "all";
  sortMode = "default";
  const si = document.getElementById("product-search");
  const cf = document.getElementById("color-filter");
  const sf = document.getElementById("size-filter");
  const pf = document.getElementById("price-filter");
  const ss = document.getElementById("product-sort");
  const sc = document.getElementById("search-clear-btn");
  if (si) si.value = "";
  if (cf) cf.value = "all";
  if (sf) sf.value = "all";
  if (pf) pf.value = "all";
  if (ss) ss.value = "default";
  if (sc) sc.classList.remove("is-visible");
  const ac = document.getElementById("search-autocomplete");
  if (ac) {
    ac.classList.remove("is-open");
    ac.innerHTML = "";
  }
  activateCategoryFilter("all");
}

function getFilteredProducts() {
  const lang = currentLang;
  const q = searchQuery.trim().toLowerCase();
  let list = VANTA_CONFIG.products.filter((p) => {
    if (activeCategory !== "all" && p.category !== activeCategory) return false;
    if (activeColorFilter !== "all") {
      const hasColor = p.variants.some((v) => v.available && v.name.en.toLowerCase() === activeColorFilter);
      if (!hasColor) return false;
    }
    if (activeSizeFilter !== "all") {
      const availSizes = p.sizes.filter((s) => !(p.unavailableSizes || []).includes(s));
      if (!availSizes.includes(activeSizeFilter)) return false;
    }
    if (activePriceFilter === "under-1000" && p.priceNum >= 1000) return false;
    if (activePriceFilter === "1000-2000" && (p.priceNum < 1000 || p.priceNum > 2000)) return false;
    if (activePriceFilter === "over-2000" && p.priceNum <= 2000) return false;

    if (!q) return true;
    const colorNames = p.variants.map((v) => `${v.name.en} ${v.name.ar}`).join(" ");
    const hay = `${p.name.en} ${p.name.ar} ${p.categoryLabel.en} ${p.categoryLabel.ar} ${p.fabric[lang]} ${p.fit[lang]} ${p.description[lang]} ${colorNames}`.toLowerCase();
    return hay.includes(q);
  });

  if (sortMode === "newest") {
    list = [...list].sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
  } else if (sortMode === "low-high") {
    list = [...list].sort((a, b) => a.priceNum - b.priceNum);
  } else if (sortMode === "high-low") {
    list = [...list].sort((a, b) => b.priceNum - a.priceNum);
  } else if (sortMode === "alpha") {
    list = [...list].sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang));
  }
  return list;
}

function renderProducts() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  const t = getT();
  const lang = currentLang;
  const filtered = getFilteredProducts();
  renderActiveFiltersBar();

  setText(
    "catalog-count-status",
    t.catalog.showingText
      .replace("{shown}", String(filtered.length))
      .replace("{total}", String(VANTA_CONFIG.products.length))
  );

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3 class="display-title empty-state-title">${t.catalog.emptyTitle}</h3>
        <p class="empty-state-text">${t.catalog.emptyText}</p>
        <button type="button" id="reset-filters-btn" class="btn btn-dark">${t.catalog.resetBtn}</button>
      </div>
    `;
    const resetBtn = document.getElementById("reset-filters-btn");
    if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);
    return;
  }

  grid.innerHTML = filtered
    .map((product) => {
      const { variant: activeVar, size: activeSize, qty } = getProductSelection(product);
      const waUrl = buildProductWhatsappUrl(product, activeVar, activeSize, qty);
      const isWished = wishlistIds.includes(product.id);
      const isCompared = compareIds.includes(product.id);

      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-media">
            <picture class="js-product-picture">
              <source srcset="${activeVar.imageWebp}" type="image/webp">
              <img src="${activeVar.imageJpg}" alt="${activeVar.alt[lang]}" width="900" height="1200" loading="lazy">
            </picture>
            <span class="product-tag">${product.tag[lang]}</span>
            <button
              type="button"
              class="card-wish-btn js-wish-btn ${isWished ? "is-active" : ""}"
              data-id="${product.id}"
              aria-label="${t.wishlist.title}"
              aria-pressed="${isWished ? "true" : "false"}"
            >${isWished ? "&#9829;" : "&#9825;"}</button>
          </div>
          <div class="product-body">
            <div class="product-meta">
              <span class="product-cat">${product.categoryLabel[lang]}</span>
              <span class="product-price">${product.priceLabel[lang]}</span>
            </div>
            <h3 class="display-title product-title">${product.name[lang]}</h3>
            <p class="product-spec">${product.fabric[lang]} · ${product.fit[lang]}</p>

            <div class="color-selector">
              <div class="card-secondary-row">
                <div class="color-header">
                  <span>${t.catalog.colorLabel}</span>
                  <strong class="js-color-name">${activeVar.name[lang]}</strong>
                  <span class="color-count-pill">(${t.gallery.colorCountLabel.replace("{count}", String(product.variants.length))})</span>
                </div>
                <button
                  type="button"
                  class="compare-toggle-btn js-compare-btn ${isCompared ? "is-active" : ""}"
                  data-id="${product.id}"
                  aria-pressed="${isCompared ? "true" : "false"}"
                >${isCompared ? t.catalog.compareAdded : t.catalog.compareAdd}</button>
              </div>
              <div class="color-swatches" role="group" aria-label="${t.catalog.colorLabel} ${product.name[lang]}">
                ${product.variants
                  .map((v) => {
                    const isSel = v.id === activeVar.id;
                    const titleTxt = v.available ? v.name[lang] : `${v.name[lang]} — ${t.catalog.unavailableTag}`;
                    return `
                      <button
                        type="button"
                        class="color-swatch ${isSel ? "is-selected" : ""} ${v.available ? "" : "is-unavailable"}"
                        style="background-color:${v.hex};"
                        data-variant-id="${v.id}"
                        title="${titleTxt}"
                        aria-label="${titleTxt}"
                        aria-pressed="${isSel ? "true" : "false"}"
                        ${v.available ? "" : "disabled"}
                      ></button>
                    `;
                  })
                  .join("")}
              </div>
            </div>

            <div class="detail-size-row">
              <div class="size-selector" role="group" aria-label="${t.catalog.sizeLabel} ${product.name[lang]}">
                <span class="size-label">${t.catalog.sizeLabel}</span>
                ${product.sizes
                  .map((sz) => {
                    const isUnavail = getVariantUnavailableSizes(product, activeVar).includes(sz);
                    const isSel = sz === activeSize && !isUnavail;
                    return `
                      <button
                        type="button"
                        class="size-btn ${isSel ? "is-selected" : ""} ${isUnavail ? "is-unavailable" : ""}"
                        data-size="${sz}"
                        title="${isUnavail ? `${sz} — ${t.catalog.unavailableTag}` : sz}"
                        aria-pressed="${isSel ? "true" : "false"}"
                        ${isUnavail ? "disabled" : ""}
                      >${sz}</button>
                    `;
                  })
                  .join("")}
              </div>
              <button type="button" class="size-guide-trigger js-card-sg" data-id="${product.id}">${t.catalog.sizeGuideBtn}</button>
            </div>

            <div class="product-actions-row">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                <button type="button" class="btn btn-outline-dark btn-sm js-open-details">${t.catalog.detailsBtn}</button>
                <button type="button" class="btn btn-outline-dark btn-sm js-quick-add">${t.bag.addBtn}</button>
              </div>
              <a
                href="${waUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-dark btn-sm btn-full js-order-wa"
              >${t.catalog.orderBtn} (${activeSize})</a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  bindImageFallbacks(grid);
  grid.querySelectorAll(".product-card").forEach((card) => {
    const prodId = card.dataset.productId;
    const product = getProductById(prodId);
    if (!product) return;

    card.querySelectorAll(".color-swatch:not(:disabled)").forEach((sw) => {
      sw.addEventListener("click", () => selectProductVariant(prodId, { variantId: sw.dataset.variantId }));
    });
    card.querySelectorAll(".size-btn:not(:disabled)").forEach((btn) => {
      btn.addEventListener("click", () => selectProductVariant(prodId, { size: btn.dataset.size }));
    });
    const wishBtn = card.querySelector(".js-wish-btn");
    if (wishBtn) wishBtn.addEventListener("click", () => toggleWishlist(prodId));
    const cmpBtn = card.querySelector(".js-compare-btn");
    if (cmpBtn) cmpBtn.addEventListener("click", () => toggleCompare(prodId));
    const cardSgBtn = card.querySelector(".js-card-sg");
    if (cardSgBtn) cardSgBtn.addEventListener("click", () => openSizeGuideModal(prodId, cardSgBtn));
    const detailsBtn = card.querySelector(".js-open-details");
    if (detailsBtn) detailsBtn.addEventListener("click", () => openProductDetailModal(product, detailsBtn));
    const qaBtn = card.querySelector(".js-quick-add");
    if (qaBtn) {
      qaBtn.addEventListener("click", () => {
        const sel = getProductSelection(product);
        if (!sel.variant || !sel.variant.available || !sel.size) return;
        addToInquiryBag(product.id, sel.variant.id, sel.size, sel.qty);
      });
    }
  });
}

function getRelatedProducts(product) {
  const sameCat = VANTA_CONFIG.products.filter((p) => p.category === product.category && p.id !== product.id);
  const others = VANTA_CONFIG.products.filter((p) => p.category !== product.category && p.id !== product.id);
  return [...sameCat, ...others].slice(0, 3);
}

function openProductDetailModal(product, triggerEl) {
  const modal = document.getElementById("detail-modal");
  const content = document.getElementById("detail-modal-content");
  if (!modal || !content) return;

  detailTriggerEl = triggerEl || document.activeElement;
  recordRecentlyViewed(product.id);

  const t = getT();
  const lang = currentLang;
  const { variant: activeVar, size: activeSize, qty } = getProductSelection(product);
  const waUrl = buildProductWhatsappUrl(product, activeVar, activeSize, qty);
  const related = getRelatedProducts(product);

  activeDetailGalleryIndex = 0;
  content.dataset.productId = product.id;
  content.innerHTML = `
    <button type="button" id="detail-close-btn" class="detail-close" aria-label="Close product details">&times;</button>
    <div id="detail-media-box" class="detail-media">
      <button type="button" id="detail-gal-prev" class="lb-arrow lb-arrow-prev" aria-label="${t.gallery.prevAria}" hidden>&lsaquo;</button>
      <picture id="detail-picture">
        <source srcset="${activeVar.imageWebp}" type="image/webp">
        <img src="${activeVar.imageJpg}" alt="${activeVar.alt[lang]}" width="900" height="1200">
      </picture>
      <button type="button" id="detail-gal-next" class="lb-arrow lb-arrow-next" aria-label="${t.gallery.nextAria}" hidden>&rsaquo;</button>
      <span id="detail-gallery-counter" class="detail-gallery-counter">1 / 1</span>
      <button type="button" id="detail-zoom-btn" class="detail-zoom-btn">${t.catalog.zoomIn}</button>
      <div id="detail-gallery-thumbs" class="detail-gallery-thumbs" hidden></div>
      <div id="detail-single-view-note" class="detail-single-view-note" hidden></div>
    </div>
    <div class="detail-body">
      <span class="eyebrow"><span class="eyebrow-dot"></span> ${product.categoryLabel[lang]} · ${product.tag[lang]}</span>
      <h3 id="detail-modal-title" class="display-title section-heading" style="font-size:1.65rem;">${product.name[lang]}</h3>
      <p class="product-price" style="font-size:1.1rem;">${product.priceLabel[lang]}</p>

      <div class="color-selector">
        <div class="color-header">
          <span>${t.catalog.colorLabel}</span>
          <strong id="detail-color-name">${activeVar.name[lang]}</strong>
        </div>
        <div class="color-swatches" role="group" aria-label="${t.catalog.colorLabel} ${product.name[lang]}">
          ${product.variants
            .map((v) => {
              const isSel = v.id === activeVar.id;
              const titleTxt = v.available ? v.name[lang] : `${v.name[lang]} — ${t.catalog.unavailableTag}`;
              return `
                <button
                  type="button"
                  class="color-swatch js-detail-color ${isSel ? "is-selected" : ""} ${v.available ? "" : "is-unavailable"}"
                  style="background-color:${v.hex};"
                  data-variant-id="${v.id}"
                  title="${titleTxt}"
                  aria-label="${titleTxt}"
                  aria-pressed="${isSel ? "true" : "false"}"
                  ${v.available ? "" : "disabled"}
                ></button>
              `;
            })
            .join("")}
        </div>
      </div>

      <div class="detail-size-row">
        <div class="size-selector" role="group" aria-label="${t.catalog.sizeLabel} ${product.name[lang]}">
          <span class="size-label">${t.catalog.sizeLabel}</span>
          ${product.sizes
            .map((sz) => {
              const isUnavail = (product.unavailableSizes || []).includes(sz);
              const isSel = sz === activeSize && !isUnavail;
              return `
                <button
                  type="button"
                  class="size-btn js-detail-size ${isSel ? "is-selected" : ""} ${isUnavail ? "is-unavailable" : ""}"
                  data-size="${sz}"
                  title="${isUnavail ? `${sz} — ${t.catalog.unavailableTag}` : sz}"
                  aria-pressed="${isSel ? "true" : "false"}"
                  ${isUnavail ? "disabled" : ""}
                >${sz}</button>
              `;
            })
            .join("")}
        </div>
        ${
          `<button type="button" id="detail-sg-btn" class="size-guide-trigger">${t.catalog.sizeGuideBtn}</button>`
        }
      </div>

      <div class="qty-row">
        <span class="size-label">${t.catalog.qtyLabel}</span>
        <div class="qty-control">
          <button type="button" id="detail-qty-dec" class="qty-btn" aria-label="Decrease quantity">&minus;</button>
          <span id="detail-qty-val" class="qty-val">${qty}</span>
          <button type="button" id="detail-qty-inc" class="qty-btn" aria-label="Increase quantity">+</button>
        </div>
        <button type="button" id="detail-copy-link" class="compare-toggle-btn">${t.catalog.copyLinkBtn}</button>
      </div>

      <div style="display:grid;grid-template-columns:1fr;gap:8px;">
        <a
          id="detail-wa-btn"
          href="${waUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-accent btn-full"
        >${t.catalog.orderBtn} (${activeVar.name[lang]} · ${activeSize} &times; ${qty})</a>
        <button type="button" id="detail-add-bag-btn" class="btn btn-outline-dark btn-full">${t.bag.addBtn}</button>
      </div>

      <p class="detail-disclaimer">${t.catalog.orderDisclaimer}</p>

      <div class="detail-accordion">
        <details open>
          <summary>${t.catalog.accDesc}</summary>
          <div class="acc-content">${product.description[lang]}</div>
        </details>
        <details>
          <summary>${t.catalog.accMaterial}</summary>
          <div class="acc-content">
            <strong>${t.catalog.specFabric}</strong> ${product.fabric[lang]}<br>
            <strong>${t.catalog.specFit}</strong> ${product.fit[lang]}
          </div>
        </details>
        <details>
          <summary>${t.catalog.accCare}</summary>
          <div class="acc-content">${product.care[lang]}</div>
        </details>
      </div>

      <div class="detail-related">
        <h4 class="display-title detail-related-title">${t.catalog.relatedTitle}</h4>
        <div class="detail-related-grid">
          ${related
            .map((rp) => {
              const rv = getProductSelection(rp).variant;
              return `
              <button type="button" class="related-mini-card js-rel-open" data-id="${rp.id}">
                <img src="${rv.imageJpg}" alt="${rv.alt[lang]}" loading="lazy">
                <div class="related-mini-info">${rp.name[lang]}</div>
              </button>`;
            })
            .join("")}
        </div>
      </div>
    </div>

    <div class="detail-sticky-mobile-cta">
      <div id="detail-sticky-meta" class="detail-sticky-meta">${product.priceLabel[lang]} · ${activeVar.name[lang]} · ${activeSize} &times; ${qty}</div>
      <a id="detail-sticky-wa" href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-sm">${t.catalog.orderBtn}</a>
    </div>
  `;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  renderDetailGalleryThumbs(activeVar);
  bindImageFallbacks(content);

  // Zoom toggle
  const mediaBox = document.getElementById("detail-media-box");
  const zoomBtn = document.getElementById("detail-zoom-btn");
  const toggleZoom = () => {
    if (!mediaBox || !zoomBtn) return;
    const zoomed = mediaBox.classList.toggle("is-zoomed");
    zoomBtn.textContent = zoomed ? t.catalog.zoomOut : t.catalog.zoomIn;
  };
  if (zoomBtn) zoomBtn.addEventListener("click", toggleZoom);
  if (mediaBox) {
    const img = mediaBox.querySelector("img");
    if (img) img.addEventListener("click", toggleZoom);

    let qvStartX = 0;
    mediaBox.addEventListener("touchstart", (e) => {
      qvStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    mediaBox.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].screenX - qvStartX;
      if (Math.abs(dx) > 40) {
        const currentVar = getProductSelection(product).variant;
        if (getVariantGalleryImages(currentVar).length > 1) {
          const isRtl = document.documentElement.dir === "rtl";
          const delta = dx < 0 ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1);
          setDetailGallerySlide(currentVar, activeDetailGalleryIndex + delta);
        }
      }
    }, { passive: true });
  }

  const galPrev = document.getElementById("detail-gal-prev");
  const galNext = document.getElementById("detail-gal-next");
  if (galPrev) {
    galPrev.addEventListener("click", () => {
      setDetailGallerySlide(getProductSelection(product).variant, activeDetailGalleryIndex - 1);
    });
  }
  if (galNext) {
    galNext.addEventListener("click", () => {
      setDetailGallerySlide(getProductSelection(product).variant, activeDetailGalleryIndex + 1);
    });
  }

  const addBagBtn = document.getElementById("detail-add-bag-btn");
  if (addBagBtn) {
    addBagBtn.addEventListener("click", () => {
      const sel = getProductSelection(product);
      addToInquiryBag(product.id, sel.variant.id, sel.size, sel.qty);
    });
  }

  // Variant & Qty handlers
  content.querySelectorAll(".js-detail-color:not(:disabled)").forEach((sw) => {
    sw.addEventListener("click", () => selectProductVariant(product.id, { variantId: sw.dataset.variantId }));
  });
  content.querySelectorAll(".js-detail-size:not(:disabled)").forEach((btn) => {
    btn.addEventListener("click", () => selectProductVariant(product.id, { size: btn.dataset.size }));
  });
  const decBtn = document.getElementById("detail-qty-dec");
  const incBtn = document.getElementById("detail-qty-inc");
  if (decBtn) decBtn.addEventListener("click", () => selectProductVariant(product.id, { qty: Math.max(1, getProductSelection(product).qty - 1) }));
  if (incBtn) incBtn.addEventListener("click", () => selectProductVariant(product.id, { qty: Math.min(10, getProductSelection(product).qty + 1) }));

  // Size Guide & Copy Link
  const sgBtn = document.getElementById("detail-sg-btn");
  if (sgBtn) sgBtn.addEventListener("click", () => openSizeGuideModal(product.id, sgBtn));

  const copyBtn = document.getElementById("detail-copy-link");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const url = getProductShareUrl(product.id);
      if (navigator.share) {
        navigator.share({ title: product.name[lang], text: product.description[lang], url }).catch(() => {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => showToast(t.catalog.copiedToast)).catch(() => showToast(t.catalog.copiedToast));
      } else {
        showToast(t.catalog.copiedToast);
      }
    });
  }

  // Related products
  content.querySelectorAll(".js-rel-open").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rp = getProductById(btn.dataset.id);
      if (rp) openProductDetailModal(rp, btn);
    });
  });

  const closeBtn = document.getElementById("detail-close-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", closeProductDetailModal);
    closeBtn.focus();
  }
}

function closeProductDetailModal() {
  const modal = document.getElementById("detail-modal");
  const content = document.getElementById("detail-modal-content");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  if (content) delete content.dataset.productId;
  document.body.classList.remove("modal-open");
  if (detailTriggerEl && typeof detailTriggerEl.focus === "function") {
    detailTriggerEl.focus();
  }
}

function updateGeneralWhatsappLinks() {
  const url = buildGeneralWhatsappUrl();
  document.querySelectorAll("[data-wa-general]").forEach((el) => {
    el.href = url;
  });
}

function applyLanguage() {
  const t = getT();
  document.documentElement.lang = t.lang;
  document.documentElement.dir = t.dir;
  document.title = t.pageTitle;

  setText("skip-link", t.skipLink);

  const langBtn = document.getElementById("lang-btn");
  if (langBtn) {
    langBtn.textContent = t.langSwitchText;
    langBtn.setAttribute("aria-label", t.langSwitchAria);
  }

  document.querySelectorAll("[data-nav-key]").forEach((el) => {
    const k = el.dataset.navKey;
    if (t.nav[k]) el.textContent = t.nav[k];
  });
  setText("header-cta", t.nav.headerCta);
  setText("mobile-cta", t.nav.mobileCta);
  setText("drawer-note", t.nav.drawerNote);

  setText("hero-season", t.hero.season);
  setText("hero-title", t.hero.title);
  setText("hero-copy", t.hero.copy);
  setText("hero-cta-primary", t.hero.ctaPrimary);
  setText("hero-cta-secondary", t.hero.ctaSecondary);
  setText("hero-meta", t.hero.meta);

  setText("arr-eyebrow", t.arrivals.eyebrow);
  setText("arr-heading", t.arrivals.heading);
  setText("arr-sub", t.arrivals.sub);

  setText("col-eyebrow", t.collection.eyebrow);
  setText("col-heading", t.collection.heading);
  setText("col-sub", t.collection.sub);

  setText("cat-eyebrow", t.catalog.eyebrow);
  setText("cat-heading", t.catalog.heading);
  setText("cat-sub", t.catalog.sub);

  const searchInput = document.getElementById("product-search");
  if (searchInput) {
    searchInput.placeholder = t.catalog.searchPlaceholder;
    searchInput.setAttribute("aria-label", t.catalog.searchAria);
  }
  setText("search-clear-btn", t.catalog.clearSearch);

  const sizeFilter = document.getElementById("size-filter");
  if (sizeFilter) sizeFilter.options[0].textContent = t.catalog.sizeFilterAll;

  const priceFilter = document.getElementById("price-filter");
  if (priceFilter) {
    priceFilter.options[0].textContent = t.catalog.priceFilterAll;
    priceFilter.options[1].textContent = t.catalog.priceUnder1000;
    priceFilter.options[2].textContent = t.catalog.price1000to2000;
    priceFilter.options[3].textContent = t.catalog.priceOver2000;
  }

  const sortSelect = document.getElementById("product-sort");
  if (sortSelect) {
    sortSelect.setAttribute("aria-label", t.catalog.sortAria);
    sortSelect.options[0].textContent = t.catalog.sortDefault;
    sortSelect.options[1].textContent = t.catalog.sortNewest;
    sortSelect.options[2].textContent = t.catalog.sortLowHigh;
    sortSelect.options[3].textContent = t.catalog.sortHighLow;
    sortSelect.options[4].textContent = t.catalog.sortAlpha;
  }
  setText("open-size-guide-inline", t.catalog.sizeGuideBtn);

  updateCategoryFilterCounts();
  populateColorFilter();
  renderMegaMenu();

  setText("recent-eyebrow", t.recent.eyebrow);
  setText("recent-heading", t.recent.heading);

  setText("looks-eyebrow", t.looksSection.eyebrow);
  setText("looks-heading", t.looksSection.heading);
  setText("looks-sub", t.looksSection.sub);

  setText("story-eyebrow", t.story.eyebrow);
  setText("story-heading", t.story.heading);
  setText("story-lead", t.story.lead);
  setText("story-text", t.story.text);
  setText("pillar-1", t.story.p1Label);
  setText("pillar-2", t.story.p2Label);
  setText("pillar-3", t.story.p3Label);

  setText("lb-eyebrow", t.lookbookSection.eyebrow);
  setText("lb-heading", t.lookbookSection.heading);
  setText("lb-sub", t.lookbookSection.sub);

  setText("camp-eyebrow", t.campaign.eyebrow);
  setText("camp-title", t.campaign.title);
  setText("camp-desc", t.campaign.desc);
  setText("camp-cta-primary", t.campaign.ctaPrimary);
  setText("camp-cta-secondary", t.campaign.ctaSecondary);

  setText("qual-eyebrow", t.quality.eyebrow);
  setText("qual-heading", t.quality.heading);
  setText("qual-sub", t.quality.sub);
  setText("spec-1-title", t.quality.s1Title);
  setText("spec-1-desc", t.quality.s1Desc);
  setText("spec-2-title", t.quality.s2Title);
  setText("spec-2-desc", t.quality.s2Desc);
  setText("spec-3-title", t.quality.s3Title);
  setText("spec-3-desc", t.quality.s3Desc);
  setText("spec-4-title", t.quality.s4Title);
  setText("spec-4-desc", t.quality.s4Desc);

  setText("faq-eyebrow", t.faq.eyebrow);
  setText("faq-heading", t.faq.heading);

  setText("contact-eyebrow", t.contactSection.eyebrow);
  setText("contact-heading", t.contactSection.heading);
  setText("contact-sub", t.contactSection.sub);
  setText("contact-wa-btn", t.contactSection.waBtn);
  setText("contact-browse-btn", t.contactSection.browseBtn);

  const footerCopy = document.getElementById("footer-copy");
  if (footerCopy) footerCopy.innerHTML = t.footer.copy;
  setText("footer-nav-heading", t.footer.navHeading);
  setText("footer-agency-heading", t.footer.agencyHeading);
  setText("footer-order-link", t.footer.orderLink);
  setText("footer-sg-link", t.footer.sizeGuideLink);
  setText("footer-agency-link", t.footer.agencyLink);
  setText("footer-bottom-left", t.footer.bottomLeft);
  setText("footer-bottom-right", t.footer.bottomRight);

  renderNewArrivals();
  renderCategoryCards();
  renderProducts();
  renderRecentlyViewed();
  renderCompleteTheLook();
  renderLookbookCarousel();
  renderFaq();
  updateCompareBar();
  updateGeneralWhatsappLinks();
  bindImageFallbacks(document);
}

function activateCategoryFilter(category) {
  activeCategory = category;
  document.querySelectorAll(".filter-btn[data-category]").forEach((b) => {
    const active = b.dataset.category === category;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-pressed", String(active));
  });
  renderProducts();
}

function setupMobileMenu() {
  const menuBtn = document.getElementById("menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!menuBtn || !drawer) return;

  const closeDrawer = () => {
    menuBtn.setAttribute("aria-expanded", "false");
    drawer.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  menuBtn.addEventListener("click", () => {
    const open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!open));
    drawer.classList.toggle("is-open", !open);
    document.body.classList.toggle("menu-open", !open);
  });

  drawer.querySelectorAll("a, button").forEach((el) => el.addEventListener("click", closeDrawer));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      closeDrawer();
      menuBtn.focus();
    }
  });
}

function setupCatalogDiscovery() {
  document.querySelectorAll(".filter-btn[data-category]").forEach((btn) => {
    btn.addEventListener("click", () => activateCategoryFilter(btn.dataset.category));
  });

  const searchInput = document.getElementById("product-search");
  const clearSearchBtn = document.getElementById("search-clear-btn");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      if (clearSearchBtn) clearSearchBtn.classList.toggle("is-visible", searchQuery.length > 0);
      renderSearchAutocomplete();
      renderProducts();
    });
  }
  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchQuery = "";
      clearSearchBtn.classList.remove("is-visible");
      const ac = document.getElementById("search-autocomplete");
      if (ac) {
        ac.classList.remove("is-open");
        ac.innerHTML = "";
      }
      renderProducts();
      searchInput.focus();
    });
  }

  document.addEventListener("click", (e) => {
    const wrap = document.querySelector(".search-wrap");
    const ac = document.getElementById("search-autocomplete");
    if (wrap && ac && !wrap.contains(e.target)) {
      ac.classList.remove("is-open");
    }
  });

  const megaWrap = document.querySelector(".nav-mega-wrap");
  const megaTrigger = document.getElementById("mega-trigger");
  if (megaWrap && megaTrigger) {
    megaWrap.addEventListener("mouseenter", () => megaTrigger.setAttribute("aria-expanded", "true"));
    megaWrap.addEventListener("mouseleave", () => megaTrigger.setAttribute("aria-expanded", "false"));
    megaWrap.addEventListener("focusin", () => megaTrigger.setAttribute("aria-expanded", "true"));
    megaWrap.addEventListener("focusout", (e) => {
      if (!megaWrap.contains(e.relatedTarget)) megaTrigger.setAttribute("aria-expanded", "false");
    });
  }

  const colorFilter = document.getElementById("color-filter");
  if (colorFilter) {
    colorFilter.addEventListener("change", () => {
      activeColorFilter = colorFilter.value;
      renderProducts();
    });
  }

  const sizeFilter = document.getElementById("size-filter");
  if (sizeFilter) {
    sizeFilter.addEventListener("change", () => {
      activeSizeFilter = sizeFilter.value;
      renderProducts();
    });
  }

  const priceFilter = document.getElementById("price-filter");
  if (priceFilter) {
    priceFilter.addEventListener("change", () => {
      activePriceFilter = priceFilter.value;
      renderProducts();
    });
  }

  const sortSelect = document.getElementById("product-sort");
  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      sortMode = sortSelect.value;
      renderProducts();
    });
  }

  const sgInline = document.getElementById("open-size-guide-inline");
  if (sgInline) sgInline.addEventListener("click", () => openSizeGuideModal("hoodies", sgInline));

  const footerSg = document.getElementById("footer-sg-link");
  if (footerSg) {
    footerSg.addEventListener("click", (e) => {
      e.preventDefault();
      openSizeGuideModal("hoodies", footerSg);
    });
  }

  const wishOpen = document.getElementById("wishlist-open-btn");
  if (wishOpen) wishOpen.addEventListener("click", () => openWishlistModal(wishOpen));

  const bagOpen = document.getElementById("bag-open-btn");
  if (bagOpen) bagOpen.addEventListener("click", () => openBagModal(bagOpen));

  const cmpOpen = document.getElementById("compare-open-btn");
  if (cmpOpen) cmpOpen.addEventListener("click", () => openCompareModal(cmpOpen));

  const cmpClear = document.getElementById("compare-clear-btn");
  if (cmpClear) {
    cmpClear.addEventListener("click", () => {
      compareIds = [];
      updateCompareBar();
      renderProducts();
    });
  }
}

function setupModalEvents() {
  const lbModal = document.getElementById("lookbook-modal");
  const closeBtn = document.getElementById("modal-close");
  const prevBtn = document.getElementById("modal-prev");
  const nextBtn = document.getElementById("modal-next");

  const closeLbModal = () => {
    if (!lbModal) return;
    lbModal.classList.remove("is-open");
    lbModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  };

  if (closeBtn) closeBtn.addEventListener("click", closeLbModal);
  if (prevBtn) prevBtn.addEventListener("click", () => stepLookbook(-1));
  if (nextBtn) nextBtn.addEventListener("click", () => stepLookbook(1));
  if (lbModal) {
    lbModal.addEventListener("click", (e) => { if (e.target === lbModal) closeLbModal(); });
    let lbModalStartX = 0;
    lbModal.addEventListener("touchstart", (e) => {
      lbModalStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    lbModal.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].screenX - lbModalStartX;
      if (Math.abs(dx) > 45) {
        const isRtl = document.documentElement.dir === "rtl";
        stepLookbook(dx < 0 ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1));
      }
    }, { passive: true });
  }

  ["detail-modal", "wishlist-modal", "bag-modal", "compare-modal", "size-guide-modal"].forEach((id) => {
    const m = document.getElementById(id);
    if (m) {
      m.addEventListener("click", (e) => {
        if (e.target === m) {
          if (id === "detail-modal") closeProductDetailModal();
          else closeGenericModal(id);
        }
      });
    }
  });

  document.addEventListener("keydown", (e) => {
    trapFocusInOpenModal(e);
    if (e.key === "Escape") {
      if (lbModal && lbModal.classList.contains("is-open")) closeLbModal();
      if (document.getElementById("size-guide-modal")?.classList.contains("is-open")) closeGenericModal("size-guide-modal");
      else if (document.getElementById("compare-modal")?.classList.contains("is-open")) closeGenericModal("compare-modal");
      else if (document.getElementById("bag-modal")?.classList.contains("is-open")) closeGenericModal("bag-modal");
      else if (document.getElementById("wishlist-modal")?.classList.contains("is-open")) closeGenericModal("wishlist-modal");
      else if (document.getElementById("detail-modal")?.classList.contains("is-open")) closeProductDetailModal();
    }
    if (lbModal && lbModal.classList.contains("is-open")) {
      const isRtl = document.documentElement.dir === "rtl";
      if (e.key === "ArrowRight") stepLookbook(isRtl ? -1 : 1);
      if (e.key === "ArrowLeft") stepLookbook(isRtl ? 1 : -1);
    } else if (document.getElementById("detail-modal")?.classList.contains("is-open")) {
      const pid = document.getElementById("detail-modal-content")?.dataset.productId;
      const prod = pid ? getProductById(pid) : null;
      if (prod && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        const v = getProductSelection(prod).variant;
        if (getVariantGalleryImages(v).length > 1) {
          const isRtl = document.documentElement.dir === "rtl";
          const delta = e.key === "ArrowRight" ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1);
          setDetailGallerySlide(v, activeDetailGalleryIndex + delta);
        }
      }
    }
  });
}

function setupBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("is-visible", window.scrollY > 520);
  }, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function setupLanguageToggle() {
  const langBtn = document.getElementById("lang-btn");
  if (!langBtn) return;
  langBtn.addEventListener("click", () => {
    currentLang = currentLang === "ar" ? "en" : "ar";
    saveLang(currentLang);
    applyLanguage();
  });
}

function setupScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  els.forEach((el) => observer.observe(el));
}

function checkDeepLinkProduct() {
  try {
    const params = new URLSearchParams(window.location.search);
    const pid = params.get("product");
    if (pid) {
      const prod = getProductById(pid);
      if (prod) openProductDetailModal(prod, null);
    }
  } catch (e) {}
}

document.addEventListener("DOMContentLoaded", () => {
  currentLang = getSavedLang();
  wishlistIds = readStorage("vanta_wishlist", []).filter((id) => Boolean(getProductById(id)));
  recentIds = readStorage("vanta_recent", []).filter((id) => Boolean(getProductById(id)));
  bagItems = readStorage("vanta_bag", []).filter((it) => it && Boolean(getProductById(it.productId)));
  updateWishlistBadge();
  updateBagBadge();
  setupMobileMenu();
  setupCatalogDiscovery();
  setupLookbookCarousel();
  setupModalEvents();
  setupBackToTop();
  setupLanguageToggle();
  applyLanguage();
  setupScrollReveal();
  checkDeepLinkProduct();
});
