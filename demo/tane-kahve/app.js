(function () {
  "use strict";

  var data = window.TANE_MENU;
  if (!data) {
    return;
  }

  var TAG_LABELS = {
    vegan: "Vegan",
    glutensiz: "Glutensiz",
    kafeinsiz: "Kafeinsiz"
  };

  var CATEGORY_ICONS = {
    "sicak-kahve": '<svg class="cat-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
    "soguk-icecek": '<svg class="cat-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l-1.5 13h-9L6 8Z"/><path d="M11 3l2 5"/><line x1="5" y1="8" x2="19" y2="8"/></svg>',
    "cay-bitki": '<svg class="cat-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    "firin-tatli": '<svg class="cat-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.6 13.11 5.79 6.67C6.2 4.47 8.44 3 10.67 3h2.66c2.23 0 4.47 1.47 4.88 3.67l1.19 6.44"/><path d="M2 15c0-1.66 1.34-3 3-3h14c1.66 0 3 1.34 3 3v2c0 1.66-1.34 3-3 3H5c-1.66 0-3-1.34-3-3v-2Z"/></svg>',
    "tuzlu": '<svg class="cat-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11c0-4.5 4-8 9-8s9 3.5 9 8H3Z"/><path d="M4 11v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/></svg>'
  };

  var state = {
    activeCategory: "all",
    activeFilter: "all",
    searchQuery: "",
    theme: "light"
  };

  var els = {
    brandName: document.getElementById("brand-name"),
    brandSubtitle: document.getElementById("brand-subtitle"),
    brandMeta: document.getElementById("brand-meta"),
    heroCaption: document.getElementById("hero-caption"),
    wifiBtn: document.getElementById("wifi-btn"),
    themeBtn: document.getElementById("theme-btn"),
    themeIconMoon: document.getElementById("theme-icon-moon"),
    themeIconSun: document.getElementById("theme-icon-sun"),
    themeLabel: document.getElementById("theme-label"),
    themeColorMeta: document.querySelector('meta[name="theme-color"]'),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    categoryTabs: document.getElementById("category-tabs"),
    filterChips: document.getElementById("filter-chips"),
    menuList: document.getElementById("menu-list"),
    emptyState: document.getElementById("empty-state"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    dailyPourBtn: document.getElementById("daily-pour-btn"),
    footerInfo: document.getElementById("footer-info"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    itemModal: document.getElementById("item-modal"),
    modalClose: document.getElementById("modal-close"),
    modalBody: document.getElementById("modal-body"),
    toast: document.getElementById("toast")
  };

  var toastTimer = null;
  var lastFocusedEl = null;

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function normalizeTR(value) {
    if (!value) {
      return "";
    }
    return String(value)
      .toLocaleLowerCase("tr-TR")
      .replace(/i\u0307/g, "i")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ı/g, "i")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .trim();
  }

  function formatPrice(amount) {
    return amount + " " + data.CAFE_CONFIG.currency;
  }

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) {
      el.className = className;
    }
    if (typeof text === "string") {
      el.textContent = text;
    }
    return el;
  }

  function setResponsiveImg(img, src, sizes) {
    img.src = src;
    if (src && /\.jpg$/i.test(src)) {
      var xs = src.replace(/\.jpg$/i, "-xs.jpg");
      var sm = src.replace(/\.jpg$/i, "-sm.jpg");
      img.srcset = xs + " 140w, " + sm + " 280w, " + src + " 480w";
      img.sizes = sizes;
    }
  }

  function getSavedTheme() {
    try {
      var saved = window.localStorage.getItem("tane_theme");
      if (saved === "dark" || saved === "light") {
        return saved;
      }
    } catch (e) {
      // ignore storage errors
    }
    return "light";
  }

  function applyTheme(theme) {
    state.theme = theme;
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      els.themeIconMoon.setAttribute("hidden", "");
      els.themeIconSun.removeAttribute("hidden");
      if (els.themeLabel) els.themeLabel.textContent = "Açık";
      els.themeBtn.setAttribute("aria-label", "Açık temaya geç");
      els.themeBtn.setAttribute("aria-pressed", "true");
      if (els.themeColorMeta) {
        els.themeColorMeta.setAttribute("content", "#13110F");
      }
    } else {
      document.documentElement.removeAttribute("data-theme");
      els.themeIconSun.setAttribute("hidden", "");
      els.themeIconMoon.removeAttribute("hidden");
      if (els.themeLabel) els.themeLabel.textContent = "Koyu";
      els.themeBtn.setAttribute("aria-label", "Koyu temaya geç");
      els.themeBtn.setAttribute("aria-pressed", "false");
      if (els.themeColorMeta) {
        els.themeColorMeta.setAttribute("content", "#EAE2D3");
      }
    }
    try {
      window.localStorage.setItem("tane_theme", theme);
    } catch (e) {
      // ignore storage errors
    }
  }

  function showToast(message) {
    if (!els.toast) {
      return;
    }
    els.toast.textContent = message;
    els.toast.removeAttribute("hidden");
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      els.toast.setAttribute("hidden", "");
    }, 2600);
  }

  function copyWifiPassword() {
    var cfg = data.CAFE_CONFIG;
    var text = cfg.wifiPass;
    var msg = "Wi-Fi (" + cfg.wifiName + ") şifresi kopyalandı: " + cfg.wifiPass;

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(msg);
        },
        function () {
          fallbackCopy(text, msg);
        }
      );
      return;
    }
    fallbackCopy(text, msg);
  }

  function fallbackCopy(text, msg) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (e) {
      // ignore copy errors
    }
    showToast(msg);
  }

  function populateStaticInfo() {
    var cfg = data.CAFE_CONFIG;
    if (els.brandName) els.brandName.textContent = cfg.name;
    if (els.brandSubtitle) els.brandSubtitle.textContent = cfg.subtitle;
    if (els.brandMeta) els.brandMeta.textContent = cfg.location + " · " + cfg.hours;
    if (els.heroCaption) els.heroCaption.textContent = cfg.heroCaption;
    if (els.footerInfo) els.footerInfo.textContent = cfg.location + " · " + cfg.hours + " · " + cfg.instagram;
  }

  function renderTabs() {
    els.categoryTabs.innerHTML = "";
    var allTabs = [{ id: "all", name: "Tümü" }].concat(data.CATEGORIES);

    allTabs.forEach(function (cat) {
      var btn = createEl("button", "tab-btn", cat.name);
      btn.type = "button";
      if (state.activeCategory === cat.id) {
        btn.classList.add("is-active");
      }
      btn.setAttribute("aria-pressed", state.activeCategory === cat.id ? "true" : "false");
      btn.addEventListener("click", function () {
        state.activeCategory = cat.id;
        renderTabs();
        renderMenu();
        btn.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", inline: "center", block: "nearest" });
      });
      els.categoryTabs.appendChild(btn);
    });
  }

  function renderFilterChips() {
    els.filterChips.innerHTML = "";
    data.DIETARY_FILTERS.forEach(function (filter) {
      var btn = createEl("button", "chip-btn", filter.label);
      btn.type = "button";
      if (state.activeFilter === filter.id) {
        btn.classList.add("is-active");
      }
      btn.setAttribute("aria-pressed", state.activeFilter === filter.id ? "true" : "false");
      btn.addEventListener("click", function () {
        if (state.activeFilter === filter.id && filter.id !== "all") {
          state.activeFilter = "all";
        } else {
          state.activeFilter = filter.id;
        }
        renderFilterChips();
        renderMenu();
      });
      els.filterChips.appendChild(btn);
    });
  }

  function itemMatches(item) {
    if (state.activeCategory !== "all" && item.category !== state.activeCategory) {
      return false;
    }

    if (state.activeFilter === "featured" && !item.featured) {
      return false;
    } else if (
      state.activeFilter !== "all" &&
      state.activeFilter !== "featured" &&
      item.tags.indexOf(state.activeFilter) === -1
    ) {
      return false;
    }

    var query = normalizeTR(state.searchQuery);
    if (!query) {
      return true;
    }

    var haystack = normalizeTR(
      [
        item.name,
        item.shortDesc,
        item.detailDesc,
        item.tags.map(function (t) { return TAG_LABELS[t] || t; }).join(" "),
        item.allergens.join(" ")
      ].join(" ")
    );

    return haystack.indexOf(query) !== -1;
  }

  function appendInlineStamps(rowTitleGroup, item) {
    if (item.featured) {
      rowTitleGroup.appendChild(createEl("span", "stamp-pill stamp-pill--solid", "Seçki"));
      return;
    }
    if (item.tags && item.tags.length > 0) {
      var priority = item.tags.indexOf("vegan") !== -1 ? "vegan" : item.tags[0];
      rowTitleGroup.appendChild(createEl("span", "stamp-pill", TAG_LABELS[priority] || priority));
    }
  }

  function renderMenu() {
    els.menuList.innerHTML = "";

    var categoriesToRender = data.CATEGORIES.filter(function (cat) {
      return state.activeCategory === "all" || state.activeCategory === cat.id;
    });

    var renderedGroups = 0;
    var totalRendered = 0;

    categoriesToRender.forEach(function (cat) {
      var items = data.MENU_ITEMS.filter(function (item) {
        return item.category === cat.id && itemMatches(item);
      });

      if (items.length === 0) {
        return;
      }

      renderedGroups += 1;
      totalRendered += items.length;

      var group = createEl("section", "menu-category-group");
      group.setAttribute("aria-label", cat.name);

      var header = createEl("div", "category-header");
      var titleWrap = createEl("div", "category-title-wrap");
      if (CATEGORY_ICONS[cat.id]) {
        titleWrap.insertAdjacentHTML("beforeend", CATEGORY_ICONS[cat.id]);
      }
      titleWrap.appendChild(createEl("h2", "category-title", cat.name));
      header.appendChild(titleWrap);
      header.appendChild(createEl("span", "category-count", items.length + " ürün"));
      group.appendChild(header);

      var list = createEl("div", "category-items");

      items.forEach(function (item) {
        var row = createEl("button", "menu-row");
        row.type = "button";
        row.setAttribute("aria-label", item.name + ", " + formatPrice(item.price));
        row.addEventListener("click", function () {
          openModal(item);
        });

        var top = createEl("div", "menu-row-top");
        var titleGroup = createEl("div", "row-title-group");
        titleGroup.appendChild(createEl("span", "item-name", item.name));
        appendInlineStamps(titleGroup, item);

        top.appendChild(titleGroup);
        top.appendChild(createEl("span", "item-price", formatPrice(item.price)));
        row.appendChild(top);

        row.appendChild(createEl("p", "item-desc", item.shortDesc));
        list.appendChild(row);
      });

      group.appendChild(list);
      els.menuList.appendChild(group);
    });

    if (renderedGroups <= 1) {
      els.menuList.classList.add("is-single");
    } else {
      els.menuList.classList.remove("is-single");
    }

    if (totalRendered === 0) {
      els.emptyState.removeAttribute("hidden");
    } else {
      els.emptyState.setAttribute("hidden", "");
    }
  }

  function buildModalBadges(item) {
    var hasTags = item.tags && item.tags.length > 0;
    var hasAllergens = item.allergens && item.allergens.length > 0;
    if (!hasTags && !hasAllergens && !item.featured) {
      return null;
    }

    var wrap = createEl("div", "modal-badges");
    if (item.featured) {
      wrap.appendChild(createEl("span", "stamp-pill stamp-pill--solid", "Öne Çıkan"));
    }
    item.tags.forEach(function (tag) {
      wrap.appendChild(createEl("span", "stamp-pill", TAG_LABELS[tag] || tag));
    });
    if (hasAllergens) {
      wrap.appendChild(createEl("span", "stamp-pill", "Alerjen: " + item.allergens.join(", ")));
    }
    return wrap;
  }

  function openModal(item) {
    lastFocusedEl = document.activeElement;
    els.modalBody.innerHTML = "";

    if (item.image) {
      var img = createEl("img", "modal-hero-img");
      setResponsiveImg(img, item.image, "(max-width: 560px) 92vw, 480px");
      img.alt = item.name;
      img.width = 480;
      img.height = 480;
      img.decoding = "async";
      img.addEventListener("error", function () {
        img.style.display = "none";
      });
      els.modalBody.appendChild(img);
    }

    var headerRow = createEl("div", "modal-header-row");
    var title = createEl("h2", "modal-title", item.name);
    title.id = "modal-title";
    headerRow.appendChild(title);
    headerRow.appendChild(createEl("span", "modal-price", formatPrice(item.price)));
    els.modalBody.appendChild(headerRow);

    els.modalBody.appendChild(createEl("p", "modal-desc", item.detailDesc || item.shortDesc));

    var badges = buildModalBadges(item);
    if (badges) {
      els.modalBody.appendChild(badges);
    }

    if (item.options && item.options.length > 0) {
      els.modalBody.appendChild(createEl("h3", "modal-section-label", "Seçenekler & Ekstralar"));
      var ul = createEl("ul", "modal-options-list");
      item.options.forEach(function (opt) {
        ul.appendChild(createEl("li", "modal-option-item", opt));
      });
      els.modalBody.appendChild(ul);
    }

    els.modalBackdrop.removeAttribute("hidden");
    els.itemModal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    els.modalClose.focus();
  }

  function closeModal() {
    els.itemModal.setAttribute("hidden", "");
    els.modalBackdrop.setAttribute("hidden", "");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function" && document.body.contains(lastFocusedEl)) {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  function resetAllFilters() {
    state.activeCategory = "all";
    state.activeFilter = "all";
    state.searchQuery = "";
    els.searchInput.value = "";
    els.searchClear.setAttribute("hidden", "");
    renderTabs();
    renderFilterChips();
    renderMenu();
  }

  function bindEvents() {
    els.wifiBtn.addEventListener("click", copyWifiPassword);

    els.themeBtn.addEventListener("click", function () {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    els.searchInput.addEventListener("input", function (e) {
      state.searchQuery = e.target.value;
      if (state.searchQuery.length > 0) {
        els.searchClear.removeAttribute("hidden");
      } else {
        els.searchClear.setAttribute("hidden", "");
      }
      renderMenu();
    });

    els.searchClear.addEventListener("click", function () {
      state.searchQuery = "";
      els.searchInput.value = "";
      els.searchClear.setAttribute("hidden", "");
      els.searchInput.focus();
      renderMenu();
    });

    els.resetFiltersBtn.addEventListener("click", resetAllFilters);

    if (els.dailyPourBtn) {
      els.dailyPourBtn.addEventListener("click", function () {
        var dailyItem = data.MENU_ITEMS.filter(function (i) { return i.id === "v60-demleme"; })[0];
        if (dailyItem) {
          openModal(dailyItem);
        }
      });
    }

    els.modalClose.addEventListener("click", closeModal);
    els.modalBackdrop.addEventListener("click", closeModal);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !els.itemModal.hasAttribute("hidden")) {
        closeModal();
      }
    });
  }

  function init() {
    applyTheme(getSavedTheme());
    populateStaticInfo();
    renderTabs();
    renderFilterChips();
    renderMenu();
    bindEvents();
  }

  init();
})();
