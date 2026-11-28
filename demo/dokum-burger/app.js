(function () {
  "use strict";

  var data = window.DOKUM_MENU;
  if (!data) {
    return;
  }

  var TAG_LABELS = {
    acili: "Acılı",
    tavuk: "Tavuk",
    vejetaryen: "Vejetaryen",
    glutensiz: "Glutensiz"
  };

  var CATEGORY_ICONS = {
    "smash-burger": '<svg class="category-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 10c0-3.2 3.1-5.5 7-5.5s7 2.3 7 5.5H5z"/><path d="M4 13.5h16"/><path d="M5 17h14a1.5 1.5 0 0 1-1.5 2H6.5A1.5 1.5 0 0 1 5 17z"/></svg>',
    "tavuk-burger": '<svg class="category-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c2.5 2.3 4.5 5.1 4.5 8a4.5 4.5 0 1 1-9 0c0-1.6.7-3.3 1.7-4.7 0 1.4.8 2.4 1.8 2.9-.2-2 .3-4.1 1-6.2z"/><path d="M5 20h14"/></svg>',
    "yan-urun": '<svg class="category-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 10l1.4 9.5h9.2L18 10H6z"/><path d="M8 10V5.5M11 10V4M14 10V4.5M16.5 10V6"/></svg>',
    "soslar": '<svg class="category-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 12h12a6 6 0 0 1-12 0z"/><path d="M4 12h16"/></svg>',
    "icecek-tatli": '<svg class="category-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8h10l-1 11H8L7 8z"/><path d="M12 8V4l3-1"/><path d="M7.5 12h9"/></svg>'
  };

  var state = {
    activeCategory: "all",
    activeFilter: "all",
    searchQuery: "",
    theme: "dark"
  };

  var els = {
    brandName: document.getElementById("brand-name"),
    brandSubtitle: document.getElementById("brand-subtitle"),
    brandMeta: document.getElementById("brand-meta"),
    sideRailText: document.getElementById("side-rail-text"),
    heroCaption: document.getElementById("hero-caption"),
    wifiBtn: document.getElementById("wifi-btn"),
    themeBtn: document.getElementById("theme-btn"),
    themeLabel: document.getElementById("theme-label"),
    themeIconMoon: document.getElementById("theme-icon-moon"),
    themeIconSun: document.getElementById("theme-icon-sun"),
    themeColorMeta: document.querySelector('meta[name="theme-color"]'),
    featuredSection: document.getElementById("featured-section"),
    featuredTrack: document.getElementById("featured-track"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    categoryTabs: document.getElementById("category-tabs"),
    filterChips: document.getElementById("filter-chips"),
    menuList: document.getElementById("menu-list"),
    emptyState: document.getElementById("empty-state"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    kitchenCallout: document.getElementById("kitchen-callout"),
    footerInfo: document.getElementById("footer-info"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    itemModal: document.getElementById("item-modal"),
    modalClose: document.getElementById("modal-close"),
    modalBody: document.getElementById("modal-body"),
    toast: document.getElementById("toast")
  };

  var toastTimer = null;
  var lastFocusedEl = null;

  var prefersReducedMotion = function () {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  };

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
    return amount + " " + data.SHOP_CONFIG.currency;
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
      var saved = window.localStorage.getItem("dokum_theme");
      if (saved === "dark" || saved === "light") {
        return saved;
      }
    } catch (e) {
      // ignore storage errors
    }
    return "dark";
  }

  function applyTheme(theme) {
    state.theme = theme;
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      els.themeIconMoon.setAttribute("hidden", "");
      els.themeIconSun.removeAttribute("hidden");
      els.themeBtn.setAttribute("aria-label", "Açık krem temaya geç");
      els.themeBtn.setAttribute("aria-pressed", "true");
      if (els.themeLabel) {
        els.themeLabel.textContent = "Açık";
      }
      if (els.themeColorMeta) {
        els.themeColorMeta.setAttribute("content", "#133829");
      }
    } else {
      document.documentElement.removeAttribute("data-theme");
      els.themeIconSun.setAttribute("hidden", "");
      els.themeIconMoon.removeAttribute("hidden");
      els.themeBtn.setAttribute("aria-label", "Orman yeşili koyu temaya geç");
      els.themeBtn.setAttribute("aria-pressed", "false");
      if (els.themeLabel) {
        els.themeLabel.textContent = "Koyu";
      }
      if (els.themeColorMeta) {
        els.themeColorMeta.setAttribute("content", "#EFE7CE");
      }
    }
    try {
      window.localStorage.setItem("dokum_theme", theme);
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
    var cfg = data.SHOP_CONFIG;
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

  function pickPrimaryBadge(item) {
    if (state.activeFilter === "acili" && item.tags.indexOf("acili") !== -1) {
      return { label: "Acılı", mod: "stamp-pill--spicy" };
    }
    if (
      state.activeFilter !== "all" &&
      state.activeFilter !== "bestseller" &&
      item.tags.indexOf(state.activeFilter) !== -1
    ) {
      return {
        label: TAG_LABELS[state.activeFilter] || state.activeFilter,
        mod: "stamp-pill--outline"
      };
    }
    if (item.tags && item.tags.indexOf("acili") !== -1) {
      return { label: "Acılı", mod: "stamp-pill--spicy" };
    }
    if (item.bestseller) {
      return { label: "Çok Satan", mod: "" };
    }
    if (item.tags && item.tags.length > 0) {
      var firstTag = item.tags[0];
      return { label: TAG_LABELS[firstTag] || firstTag, mod: "stamp-pill--outline" };
    }
    return null;
  }

  function populateStaticInfo() {
    var cfg = data.SHOP_CONFIG;
    els.brandName.textContent = cfg.name.toLocaleUpperCase("tr-TR") + " MENÜ";
    els.brandSubtitle.textContent = cfg.subtitle;
    els.brandMeta.textContent = cfg.location + " · " + cfg.hours;
    if (els.sideRailText) {
      els.sideRailText.textContent = cfg.location + " · " + cfg.hours + " · " + cfg.instagram;
    }
    els.heroCaption.textContent = cfg.heroCaption;
    els.footerInfo.textContent = cfg.location + " · " + cfg.hours + " · " + cfg.instagram;
  }

  function renderFeatured() {
    els.featuredTrack.innerHTML = "";
    var featuredItems = data.MENU_ITEMS.filter(function (item) {
      return item.featured;
    });

    featuredItems.forEach(function (item, idx) {
      var isOdd = idx % 2 === 0;
      var row = createEl("button", "zigzag-row " + (isOdd ? "zigzag-row--odd" : "zigzag-row--even"));
      row.type = "button";
      row.setAttribute("aria-label", item.name + ", " + formatPrice(item.price) + " detaylarını aç");
      row.addEventListener("click", function () {
        openModal(item);
      });

      var photoWrap = createEl("div", "zigzag-photo-wrap");
      if (item.image) {
        var img = createEl("img", "zigzag-photo");
        setResponsiveImg(img, item.image, "(max-width: 679px) 130px, 196px");
        img.alt = item.name;
        img.width = 480;
        img.height = 480;
        img.loading = "eager";
        if (idx === 0) {
          img.fetchPriority = "high";
        }
        img.decoding = "async";
        img.addEventListener("error", function () {
          photoWrap.style.display = "none";
        });
        photoWrap.appendChild(img);
      }

      var cutout = createEl("div", "zigzag-cutout");
      var titleLine = createEl("div", "zigzag-title-line");
      titleLine.appendChild(createEl("h3", "zigzag-title", item.name));
      titleLine.appendChild(createEl("span", "zigzag-price", formatPrice(item.price)));
      cutout.appendChild(titleLine);

      var badge = pickPrimaryBadge(item);
      if (item.portion || badge) {
        var meta = createEl("div", "zigzag-meta");
        if (item.portion) {
          meta.appendChild(createEl("span", "portion-pill", item.portion));
        }
        if (badge) {
          meta.appendChild(createEl("span", ("stamp-pill " + badge.mod).trim(), badge.label));
        }
        cutout.appendChild(meta);
      }

      cutout.appendChild(createEl("p", "zigzag-desc", item.shortDesc));

      row.appendChild(photoWrap);
      row.appendChild(cutout);
      els.featuredTrack.appendChild(row);
    });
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

    if (state.activeFilter === "bestseller" && !item.bestseller) {
      return false;
    } else if (
      state.activeFilter !== "all" &&
      state.activeFilter !== "bestseller" &&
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
        item.portion || "",
        item.shortDesc,
        item.detailDesc,
        item.bestseller ? "cok satan" : "",
        item.tags.map(function (t) { return TAG_LABELS[t] || t; }).join(" "),
        item.allergens.join(" ")
      ].join(" ")
    );

    return haystack.indexOf(query) !== -1;
  }

  function buildAllBadges(item) {
    var hasAny =
      item.bestseller ||
      (item.tags && item.tags.length > 0) ||
      (item.allergens && item.allergens.length > 0);
    if (!hasAny) {
      return null;
    }

    var row = createEl("div", "modal-badges");

    if (item.bestseller) {
      row.appendChild(createEl("span", "stamp-pill", "Çok Satan"));
    }

    item.tags.forEach(function (tag) {
      var mod = tag === "acili" ? "stamp-pill--spicy" : "stamp-pill--outline";
      row.appendChild(createEl("span", "stamp-pill " + mod, TAG_LABELS[tag] || tag));
    });

    if (item.allergens && item.allergens.length > 0) {
      row.appendChild(
        createEl("span", "portion-pill", "Alerjen: " + item.allergens.join(", "))
      );
    }

    return row;
  }

  function renderMenu() {
    var showFeatured =
      !state.searchQuery.trim() &&
      state.activeCategory === "all" &&
      state.activeFilter === "all";

    if (showFeatured) {
      els.featuredSection.removeAttribute("hidden");
    } else {
      els.featuredSection.setAttribute("hidden", "");
    }

    els.menuList.innerHTML = "";

    var categoriesToRender = data.CATEGORIES.filter(function (cat) {
      return state.activeCategory === "all" || state.activeCategory === cat.id;
    });

    var renderedGroups = [];
    var totalRendered = 0;

    categoriesToRender.forEach(function (cat) {
      var items = data.MENU_ITEMS.filter(function (item) {
        return item.category === cat.id && itemMatches(item);
      });

      if (items.length === 0) {
        return;
      }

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
        var row = createEl("button", "menu-item-row");
        row.type = "button";
        row.setAttribute("aria-label", item.name + ", " + formatPrice(item.price) + " detaylarını aç");
        row.addEventListener("click", function () {
          openModal(item);
        });

        var topLine = createEl("div", "item-top-line");
        var headingGroup = createEl("div", "item-heading-group");
        headingGroup.appendChild(createEl("h3", "item-name", item.name));
        if (item.portion) {
          headingGroup.appendChild(createEl("span", "portion-pill", item.portion));
        }

        var badge = pickPrimaryBadge(item);
        if (badge) {
          headingGroup.appendChild(createEl("span", ("stamp-pill " + badge.mod).trim(), badge.label));
        }

        topLine.appendChild(headingGroup);
        topLine.appendChild(createEl("span", "item-price", formatPrice(item.price)));

        row.appendChild(topLine);
        row.appendChild(createEl("p", "item-desc", item.shortDesc));
        list.appendChild(row);
      });

      group.appendChild(list);
      renderedGroups.push(group);
      els.menuList.appendChild(group);
    });

    if (renderedGroups.length === 1) {
      els.menuList.classList.add("is-single-col");
    } else {
      els.menuList.classList.remove("is-single-col");
      if (renderedGroups.length > 2 && renderedGroups.length % 2 === 1) {
        renderedGroups[renderedGroups.length - 1].classList.add("menu-category-group--wide");
      }
    }

    if (totalRendered === 0) {
      els.emptyState.removeAttribute("hidden");
    } else {
      els.emptyState.setAttribute("hidden", "");
    }
  }

  function openModal(item) {
    lastFocusedEl = document.activeElement;
    els.modalBody.innerHTML = "";

    if (item.image) {
      var img = createEl("img", "modal-hero-img");
      setResponsiveImg(img, item.image, "(max-width: 540px) 92vw, 480px");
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
    var titleGroup = createEl("div", "modal-title-group");
    var title = createEl("h2", "modal-title", item.name);
    title.id = "modal-title";
    titleGroup.appendChild(title);
    if (item.portion) {
      titleGroup.appendChild(createEl("span", "portion-pill", item.portion));
    }
    headerRow.appendChild(titleGroup);
    headerRow.appendChild(createEl("span", "modal-price", formatPrice(item.price)));
    els.modalBody.appendChild(headerRow);

    els.modalBody.appendChild(createEl("p", "modal-desc", item.detailDesc || item.shortDesc));

    var badges = buildAllBadges(item);
    if (badges) {
      els.modalBody.appendChild(badges);
    }

    if (item.options && item.options.length > 0) {
      els.modalBody.appendChild(createEl("h3", "modal-section-label", "Seçenekler & Menü Eklentileri"));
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

    if (els.kitchenCallout) {
      els.kitchenCallout.addEventListener("click", function () {
        var signature = data.MENU_ITEMS.find(function (item) {
          return item.id === "double-truffle-smash";
        }) || data.MENU_ITEMS[0];
        if (signature) {
          openModal(signature);
        }
      });
    }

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
    renderFeatured();
    renderTabs();
    renderFilterChips();
    renderMenu();
    bindEvents();
  }

  init();
})();
