/**
 * 毛選誌 PawPick — Frontend Application (Vanilla ES Module)
 * Pure objective pet food nutrition review, PK comparison, and RER/DER calorie guide.
 * Dependencies: ../data/products.js
 */

import { PRODUCTS, HEALTH_TAGS, CATEGORIES } from '../data/products.js';

/* ==========================================================================
   Constants & Storage Keys
   ========================================================================== */

const STORAGE_KEYS = {
  favorites: 'pawpick_favorites_v1',
  compare: 'pawpick_compare_v1',
  petProfile: 'pawpick_pet_profile_v1',
};

const MAX_COMPARE_ITEMS = 3;

const SPECIES_LABELS = {
  cat: '貓咪',
  dog: '狗狗',
  both: '貓狗通用',
};

const LIFE_STAGES = {
  cat: [
    { id: 'kitten', label: '幼貓成長期（未滿 1 歲）', factor: 2.5 },
    { id: 'neutered', label: '成貓・已結紮（一般室內）', factor: 1.2 },
    { id: 'intact', label: '成貓・未結紮／活潑好動', factor: 1.4 },
    { id: 'weight-loss', label: '過重減脂控制期', factor: 0.8 },
    { id: 'senior', label: '高齡樂齡（10 歲以上）', factor: 1.1 },
  ],
  dog: [
    { id: 'puppy', label: '幼犬成長期（未滿 1 歲）', factor: 2.0 },
    { id: 'neutered', label: '成犬・已結紮（一般活動）', factor: 1.6 },
    { id: 'intact', label: '成犬・未結紮／高活動量', factor: 1.8 },
    { id: 'weight-loss', label: '過重減脂控制期', factor: 1.0 },
    { id: 'senior', label: '高齡樂齡（8 歲以上）', factor: 1.2 },
  ],
};

const PRODUCT_MAP = new Map(PRODUCTS.map((p) => [p.id, p]));
const HEALTH_TAG_SET = new Set(HEALTH_TAGS);

/* ==========================================================================
   Safe LocalStorage Helpers
   ========================================================================== */

function safeReadStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function safeWriteStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode failures gracefully
  }
}

function loadInitialFavorites() {
  const saved = safeReadStorage(STORAGE_KEYS.favorites, []);
  if (!Array.isArray(saved)) return [];
  return saved.filter((id) => PRODUCT_MAP.has(id));
}

function loadInitialCompare() {
  const saved = safeReadStorage(STORAGE_KEYS.compare, []);
  if (!Array.isArray(saved)) return [];
  return saved.filter((id) => PRODUCT_MAP.has(id)).slice(0, MAX_COMPARE_ITEMS);
}

function loadInitialPetProfile() {
  const fallback = { species: 'cat', weight: 4.5, stage: 'neutered' };
  const saved = safeReadStorage(STORAGE_KEYS.petProfile, null);
  if (!saved || typeof saved !== 'object') return fallback;
  const species = saved.species === 'dog' ? 'dog' : 'cat';
  const weight = Number(saved.weight);
  const validWeight = Number.isFinite(weight) && weight >= 0.5 && weight <= 50 ? weight : fallback.weight;
  const validStage = LIFE_STAGES[species].some((s) => s.id === saved.stage) ? saved.stage : 'neutered';
  return { species, weight: validWeight, stage: validStage };
}

/* ==========================================================================
   Application State
   ========================================================================== */

const state = {
  search: '',
  species: 'all', // 'all' | 'cat' | 'dog'
  category: '全部',
  brand: 'all',
  healthTags: new Set(),
  favoritesOnly: false,
  sort: 'recommend',

  favorites: loadInitialFavorites(),
  compareIds: loadInitialCompare(),
  petProfile: loadInitialPetProfile(),

  // Multi-flavor selection per productId (defaults to index 0)
  selectedFlavors: {},
  manualFlavors: new Set(),

  // Active modals & view state
  openOverlays: [],
  detailProductId: null,
  detailBasis: 'as-fed', // 'as-fed' | 'dm'
};

/* ==========================================================================
   DOM References
   ========================================================================== */

const dom = {
  brandResetBtn: document.getElementById('brand-reset-btn'),
  searchInput: document.getElementById('search-input'),
  searchClearBtn: document.getElementById('search-clear-btn'),
  speciesBtns: document.querySelectorAll('.species-btn'),

  openCalculatorBtn: document.getElementById('open-calculator-btn'),
  openCompareBtn: document.getElementById('open-compare-btn'),
  openFavoritesBtn: document.getElementById('open-favorites-btn'),

  headerCompareCount: document.getElementById('header-compare-count'),
  headerFavoritesCount: document.getElementById('header-favorites-count'),

  categoryPills: document.getElementById('category-pills'),
  brandSelect: document.getElementById('brand-select'),
  sortSelect: document.getElementById('sort-select'),
  healthChips: document.getElementById('health-chips'),
  favoritesOnlyPill: document.getElementById('favorites-only-pill'),
  resultCount: document.getElementById('result-count'),
  clearFiltersBtn: document.getElementById('clear-filters-btn'),

  productGrid: document.getElementById('product-grid'),
  emptyState: document.getElementById('empty-state'),
  emptyResetBtn: document.getElementById('empty-reset-btn'),

  backToTopBtn: document.getElementById('back-to-top-btn'),

  compareBar: document.getElementById('compare-bar'),
  compareBarCount: document.getElementById('compare-bar-count'),
  compareBarClear: document.getElementById('compare-bar-clear'),
  compareSlots: document.getElementById('compare-slots'),
  compareBarLaunch: document.getElementById('compare-bar-launch'),

  detailModal: document.getElementById('detail-modal'),
  detailModalBody: document.getElementById('detail-modal-body'),

  compareModal: document.getElementById('compare-modal'),
  compareModalBody: document.getElementById('compare-modal-body'),
  compareModalClear: document.getElementById('compare-modal-clear'),

  calculatorModal: document.getElementById('calculator-modal'),
  calcSpeciesBtns: document.querySelectorAll('[data-calc-species]'),
  calcWeightInput: document.getElementById('calc-weight-input'),
  calcWeightRange: document.getElementById('calc-weight-range'),
  calcStageSelect: document.getElementById('calc-stage-select'),
  calcResults: document.getElementById('calc-results'),

  favoritesDrawer: document.getElementById('favorites-drawer'),
  favoritesDrawerCount: document.getElementById('favorites-drawer-count'),
  favoritesDrawerBody: document.getElementById('favorites-drawer-body'),

  toastContainer: document.getElementById('toast-container'),
};

/* ==========================================================================
   Utilities & Calculations
   ========================================================================== */

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatTWD(amount) {
  return `NT$${Math.round(amount).toLocaleString('zh-TW')}`;
}

function formatNum(value) {
  return Number(value).toLocaleString('zh-TW');
}

function calcDryMatter(val, moisturePct) {
  const dryTotal = 100 - moisturePct;
  if (dryTotal <= 0) return 0;
  return (val / dryTotal) * 100;
}

function getPhosphorusInfo(mg) {
  if (mg === null || mg === undefined) {
    return {
      tone: 'treat',
      label: '零食少量餵食參考',
      shortLabel: '零食參考',
      valueText: '純原肉零食',
      note: '凍乾與肉乾屬於純原肉點心，不硬套主食低磷標準；建議零食熱量佔毛孩每日總熱量 ≤ 10%。',
      barPct: 0,
    };
  }
  if (mg < 250) {
    return {
      tone: 'low',
      label: '低磷友善',
      shortLabel: '低磷友善',
      valueText: `${mg} mg/100kcal`,
      note: '磷含量低於 250 mg/100kcal，屬於社群公認低磷友善等級，熟齡與日常腎臟保養更安心。',
      barPct: Math.min(100, Math.round((mg / 450) * 100)),
    };
  }
  if (mg <= 350) {
    return {
      tone: 'mid',
      label: '一般標準',
      shortLabel: '一般標準',
      valueText: `${mg} mg/100kcal`,
      note: '磷含量位於 250–350 mg/100kcal 一般成貓／成犬主食標準區間，健康毛孩可正常享用。',
      barPct: Math.min(100, Math.round((mg / 450) * 100)),
    };
  }
  return {
    tone: 'high',
    label: '磷量偏高／腎病留意',
    shortLabel: '磷偏高留意',
    valueText: `${mg} mg/100kcal`,
    note: '磷含量高於 350 mg/100kcal，若毛孩有慢性腎臟病或高齡控磷需求，請先與獸醫師討論。',
    barPct: Math.min(100, Math.round((mg / 450) * 100)),
  };
}

function calcPetCalories(profile) {
  const stages = LIFE_STAGES[profile.species] || LIFE_STAGES.cat;
  const stageObj = stages.find((s) => s.id === profile.stage) || stages[1];
  const weight = Math.max(0.5, Math.min(50, Number(profile.weight) || 4.5));
  const rerExact = 70 * Math.pow(weight, 0.75);
  const rer = Math.round(rerExact);
  const der = Math.round(rerExact * stageObj.factor);
  const treatMax = Math.max(5, Math.round(der * 0.1));
  return { rer, der, treatMax, stageObj, weight };
}

/* ==========================================================================
   Toast Notifications
   ========================================================================== */

function showToast(message, variant = 'default') {
  while (dom.toastContainer.children.length >= 2) {
    dom.toastContainer.firstElementChild.remove();
  }
  const toast = document.createElement('div');
  toast.className = `toast${variant === 'sage' ? ' toast--sage' : ''}${variant === 'warn' ? ' toast--warn' : ''}`;
  toast.textContent = message;
  dom.toastContainer.appendChild(toast);

  window.setTimeout(() => {
    toast.classList.add('is-leaving');
    window.setTimeout(() => toast.remove(), 220);
  }, 2400);
}

/* ==========================================================================
   State Mutations + Persistence
   ========================================================================== */

function toggleFavorite(productId) {
  const product = PRODUCT_MAP.get(productId);
  if (!product) return;

  const idx = state.favorites.indexOf(productId);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    showToast(`已將「${product.brand} ${product.flavor}」移出常餵清單`);
  } else {
    state.favorites.unshift(productId);
    showToast(`已收藏「${product.brand} ${product.flavor}」至常餵清單`, 'sage');
  }
  safeWriteStorage(STORAGE_KEYS.favorites, state.favorites);
  renderAllDynamicViews();
}

function clearFavorites() {
  if (state.favorites.length === 0) return;
  state.favorites = [];
  state.favoritesOnly = false;
  safeWriteStorage(STORAGE_KEYS.favorites, state.favorites);
  renderAllDynamicViews();
  showToast('已清空收藏清單');
}

function toggleCompare(productId) {
  const product = PRODUCT_MAP.get(productId);
  if (!product) return;

  const idx = state.compareIds.indexOf(productId);
  if (idx >= 0) {
    state.compareIds.splice(idx, 1);
    showToast(`已從 PK 比較移除「${product.brand}」`);
  } else {
    if (state.compareIds.length >= MAX_COMPARE_ITEMS) {
      showToast(`PK 比較最多只能選擇 ${MAX_COMPARE_ITEMS} 款，請先移除一款再加入`, 'warn');
      return;
    }
    state.compareIds.push(productId);
    showToast(`已加入 PK 比較（${state.compareIds.length}/${MAX_COMPARE_ITEMS}）`, 'sage');
  }
  safeWriteStorage(STORAGE_KEYS.compare, state.compareIds);
  renderAllDynamicViews();
}

function applyFavoritesToCompare() {
  if (state.favorites.length === 0) return;
  const nextIds = [...state.compareIds];
  let added = 0;

  for (const id of state.favorites) {
    if (nextIds.length >= MAX_COMPARE_ITEMS) break;
    if (!nextIds.includes(id)) {
      nextIds.push(id);
      added += 1;
    }
  }

  const hasUncomparedFav = state.favorites.some((id) => !nextIds.includes(id));
  state.compareIds = nextIds;
  safeWriteStorage(STORAGE_KEYS.compare, state.compareIds);
  renderAllDynamicViews();
  renderCompareModal();
  openOverlay('compare-modal');

  if (added > 0) {
    showToast(`已將 ${added} 款收藏加入 PK 比較`, 'sage');
  } else if (hasUncomparedFav && nextIds.length >= MAX_COMPARE_ITEMS) {
    showToast(`PK 比較已達 ${MAX_COMPARE_ITEMS} 款上限，以下顯示目前比較清單`, 'warn');
  }
}

function clearCompare() {
  state.compareIds = [];
  safeWriteStorage(STORAGE_KEYS.compare, state.compareIds);
  renderAllDynamicViews();
  showToast('已清空 PK 比較清單');
}

function openCalculatorForProduct(productId) {
  const product = PRODUCT_MAP.get(productId);
  if (product) {
    if (product.species === 'cat' || product.species === 'dog') {
      if (state.petProfile.species !== product.species) {
        state.petProfile.species = product.species;
        state.petProfile.weight = product.species === 'cat' ? 4.5 : 8.0;
        state.petProfile.stage = 'neutered';
        safeWriteStorage(STORAGE_KEYS.petProfile, state.petProfile);
      }
    }
  }
  populateCalculatorStages();
  renderCalculator({ syncWeightInput: true });
  openOverlay('calculator-modal');
}

/* ==========================================================================
   Overlay (Modal / Drawer) Management
   ========================================================================== */

function isOverlayOpen(id) {
  return state.openOverlays.includes(id);
}

function openOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;

  state.openOverlays = state.openOverlays.filter((item) => item !== id);
  state.openOverlays.push(id);

  state.openOverlays.forEach((overlayId, idx) => {
    const node = document.getElementById(overlayId);
    if (node) node.style.zIndex = String(75 + idx * 5);
  });

  el.hidden = false;
  document.body.classList.add('has-overlay');

  const focusTarget = el.querySelector('button, input, select, [tabindex]');
  if (focusTarget) {
    window.requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));
  }
}

function closeOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;

  el.hidden = true;
  state.openOverlays = state.openOverlays.filter((item) => item !== id);

  if (state.openOverlays.length === 0) {
    document.body.classList.remove('has-overlay');
  }
}

function closeTopOverlay() {
  if (state.openOverlays.length === 0) return;
  const topId = state.openOverlays[state.openOverlays.length - 1];
  closeOverlay(topId);
}

/* ==========================================================================
   Multi-Flavor Helpers & Smart Search Matching
   ========================================================================== */

function getProductFlavors(product) {
  if (Array.isArray(product.flavors) && product.flavors.length > 0) {
    return product.flavors;
  }
  return [
    {
      name: product.flavor,
      kcalPer100g: product.nutrition.kcalPer100g,
      kcalPerServing: product.nutrition.kcalPerServing,
      proteinPct: product.nutrition.proteinPct,
      fatPct: product.nutrition.fatPct,
      fiberPct: product.nutrition.fiberPct,
      ashPct: product.nutrition.ashPct,
      moisturePct: product.nutrition.moisturePct,
      carbPct: product.nutrition.carbPct,
      phosphorusMgPer100kcal: product.nutrition.phosphorusMgPer100kcal,
      mainIngredients: product.nutrition.mainIngredients || [],
      note: '',
    },
  ];
}

function getActiveFlavorIndex(product) {
  const flavors = getProductFlavors(product);
  const idx = state.selectedFlavors[product.id];
  if (Number.isInteger(idx) && idx >= 0 && idx < flavors.length) {
    return idx;
  }
  return 0;
}

function getActiveFlavor(product) {
  const flavors = getProductFlavors(product);
  return flavors[getActiveFlavorIndex(product)] || flavors[0];
}

function setSelectedFlavor(productId, flavorIdx, { manual = true } = {}) {
  const product = PRODUCT_MAP.get(productId);
  if (!product) return;
  const flavors = getProductFlavors(product);
  const idx = Math.max(0, Math.min(flavors.length - 1, Number(flavorIdx) || 0));
  state.selectedFlavors[productId] = idx;
  if (manual) {
    state.manualFlavors.add(productId);
  }
  renderAllDynamicViews();
}

function syncFlavorsForSearch(queryText) {
  const query = queryText.trim().toLowerCase();
  const terms = query ? query.split(/\s+/).filter(Boolean) : [];

  if (terms.length === 0) {
    for (const p of PRODUCTS) {
      if (!state.manualFlavors.has(p.id)) {
        delete state.selectedFlavors[p.id];
      }
    }
    return;
  }

  for (const p of PRODUCTS) {
    const flavors = getProductFlavors(p);
    if (flavors.length <= 1) continue;

    // Score each flavor by how many search terms match its name, ingredients, or note
    let bestIdx = 0;
    let bestScore = -1;
    let bestNameHits = -1;

    flavors.forEach((f, idx) => {
      const nameLower = String(f.name || '').toLowerCase();
      const fullLower = [
        f.name || '',
        ...(f.mainIngredients || []),
        f.note || '',
      ]
        .join(' ')
        .toLowerCase();

      const nameHits = terms.filter((t) => nameLower.includes(t)).length;
      const fullHits = terms.filter((t) => fullLower.includes(t)).length;

      if (
        nameHits > bestNameHits ||
        (nameHits === bestNameHits && fullHits > bestScore)
      ) {
        bestNameHits = nameHits;
        bestScore = fullHits;
        bestIdx = idx;
      }
    });

    if (bestNameHits > 0 || bestScore > 0) {
      state.selectedFlavors[p.id] = bestIdx;
    } else if (!state.manualFlavors.has(p.id)) {
      delete state.selectedFlavors[p.id];
    }
  }
}

/* ==========================================================================
   Filtering & Sorting
   ========================================================================== */

function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();
  const terms = query ? query.split(/\s+/).filter(Boolean) : [];

  const filtered = PRODUCTS.filter((p) => {
    if (state.species === 'cat' && p.species !== 'cat' && p.species !== 'both') return false;
    if (state.species === 'dog' && p.species !== 'dog' && p.species !== 'both') return false;

    if (state.category !== '全部' && p.category !== state.category) return false;

    if (state.brand !== 'all' && p.brand !== state.brand) return false;

    if (state.healthTags.size > 0) {
      for (const tag of state.healthTags) {
        if (!p.nutrition.tags.includes(tag)) return false;
      }
    }

    if (state.favoritesOnly && !state.favorites.includes(p.id)) return false;

    if (terms.length > 0) {
      const flavors = getProductFlavors(p);
      const flavorTokens = flavors.flatMap((f) => [
        f.name || '',
        ...(f.mainIngredients || []),
        f.note || '',
      ]);
      const haystack = [
        p.brand,
        p.name,
        p.flavor,
        p.category,
        p.origin,
        p.summary || '',
        SPECIES_LABELS[p.species] || '',
        ...p.nutrition.mainIngredients,
        ...p.nutrition.tags,
        ...p.community.sources,
        ...flavorTokens,
      ]
        .join(' ')
        .toLowerCase();

      if (!terms.every((t) => haystack.includes(t))) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (state.sort) {
    case 'palatability':
      sorted.sort(
        (a, b) =>
          b.community.palatability - a.community.palatability ||
          b.community.recommendScore - a.community.recommendScore
      );
      break;
    case 'cp':
      sorted.sort((a, b) => a.pricePer100g - b.pricePer100g || a.priceTWD - b.priceTWD);
      break;
    case 'kcal-asc':
      sorted.sort((a, b) => {
        const fa = getActiveFlavor(a);
        const fb = getActiveFlavor(b);
        return fa.kcalPerServing - fb.kcalPerServing || fa.kcalPer100g - fb.kcalPer100g;
      });
      break;
    case 'price-asc':
      sorted.sort((a, b) => a.priceTWD - b.priceTWD || a.pricePer100g - b.pricePer100g);
      break;
    case 'recommend':
    default:
      sorted.sort(
        (a, b) =>
          b.community.recommendScore - a.community.recommendScore ||
          b.community.rating - a.community.rating ||
          b.community.reviewCount - a.community.reviewCount
      );
      break;
  }

  return sorted;
}

function hasActiveFilters() {
  return (
    state.search.trim().length > 0 ||
    state.species !== 'all' ||
    state.category !== '全部' ||
    state.brand !== 'all' ||
    state.healthTags.size > 0 ||
    state.favoritesOnly
  );
}

function resetAllFilters() {
  state.search = '';
  state.species = 'all';
  state.category = '全部';
  state.brand = 'all';
  state.healthTags.clear();
  state.favoritesOnly = false;
  state.sort = 'recommend';
  syncFlavorsForSearch('');

  dom.searchInput.value = '';
  dom.searchClearBtn.hidden = true;
  dom.sortSelect.value = 'recommend';
  renderFiltersUI();
  renderProductGrid();
}

/* ==========================================================================
   Rendering: Header, Filters & Product Grid
   ========================================================================== */

function renderHeaderBadges() {
  const compareLen = state.compareIds.length;
  dom.headerCompareCount.textContent = String(compareLen);
  dom.headerCompareCount.hidden = compareLen === 0;
  dom.openCompareBtn.classList.toggle('is-active', compareLen > 0);

  const favLen = state.favorites.length;
  dom.headerFavoritesCount.textContent = String(favLen);
  dom.headerFavoritesCount.hidden = favLen === 0;
  dom.openFavoritesBtn.classList.toggle('is-active', state.favoritesOnly);
}

function renderFiltersUI() {
  dom.speciesBtns.forEach((btn) => {
    const active = btn.dataset.species === state.species;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  const speciesScoped = PRODUCTS.filter((p) => {
    if (state.species === 'cat') return p.species === 'cat' || p.species === 'both';
    if (state.species === 'dog') return p.species === 'dog' || p.species === 'both';
    return true;
  });

  dom.categoryPills.innerHTML = CATEGORIES.map((cat) => {
    const active = state.category === cat;
    const count =
      cat === '全部'
        ? speciesScoped.length
        : speciesScoped.filter((p) => p.category === cat).length;
    return `
      <button
        type="button"
        role="tab"
        class="cat-pill${active ? ' is-active' : ''}"
        data-category="${escapeHtml(cat)}"
        aria-selected="${active}"
      >
        <span>${escapeHtml(cat)}</span><span class="cat-pill-count num">${count}</span>
      </button>
    `;
  }).join('');

  // Dynamic species-scoped brand dropdown
  const brandCounts = new Map();
  for (const p of speciesScoped) {
    brandCounts.set(p.brand, (brandCounts.get(p.brand) || 0) + 1);
  }
  if (state.brand !== 'all' && !brandCounts.has(state.brand)) {
    state.brand = 'all';
  }
  const sortedBrands = [...brandCounts.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-Hant')
  );
  dom.brandSelect.innerHTML = [
    `<option value="all"${state.brand === 'all' ? ' selected' : ''}>全部品牌 (${sortedBrands.length})</option>`,
    ...sortedBrands.map(
      ([brand, count]) =>
        `<option value="${escapeHtml(brand)}"${state.brand === brand ? ' selected' : ''}>${escapeHtml(
          brand
        )} (${count})</option>`
    ),
  ].join('');
  dom.brandSelect.value = state.brand;

  dom.healthChips.innerHTML = HEALTH_TAGS.map((tag) => {
    const active = state.healthTags.has(tag);
    return `
      <button
        type="button"
        class="chip-btn${active ? ' is-active' : ''}"
        data-health-tag="${escapeHtml(tag)}"
        aria-pressed="${active}"
      >
        ${active ? '✓ ' : ''}${escapeHtml(tag)}
      </button>
    `;
  }).join('');

  dom.favoritesOnlyPill.classList.toggle('is-active', state.favoritesOnly);
  dom.favoritesOnlyPill.setAttribute('aria-pressed', String(state.favoritesOnly));

  dom.clearFiltersBtn.hidden = !hasActiveFilters();
}

function getCardDisplayTags(product) {
  const tags = product.nutrition.tags || [];
  const ordered = [...tags].sort((a, b) => {
    const aActive = state.healthTags.has(a) ? 0 : HEALTH_TAG_SET.has(a) ? 1 : 2;
    const bActive = state.healthTags.has(b) ? 0 : HEALTH_TAG_SET.has(b) ? 1 : 2;
    return aActive - bActive;
  });
  return ordered.slice(0, 3);
}

function renderProductGrid() {
  const items = getFilteredProducts();
  const totalFlavors = items.reduce((sum, p) => sum + getProductFlavors(p).length, 0);
  dom.resultCount.textContent = `共 ${items.length} 款・${totalFlavors} 種口味`;
  dom.clearFiltersBtn.hidden = !hasActiveFilters();

  if (items.length === 0) {
    dom.productGrid.innerHTML = '';
    dom.emptyState.hidden = false;
    return;
  }

  dom.emptyState.hidden = true;

  dom.productGrid.innerHTML = items
    .map((p, idx) => {
      const isFav = state.favorites.includes(p.id);
      const isComparing = state.compareIds.includes(p.id);
      const speciesText = SPECIES_LABELS[p.species] || '寵物';
      const displayTags = getCardDisplayTags(p);
      const flavors = getProductFlavors(p);
      const activeFlavor = getActiveFlavor(p);
      const flavorPreview = flavors.map((f) => f.name).join('・');
      const imgPriorityAttrs =
        idx < 4
          ? 'loading="eager" fetchpriority="high" decoding="async"'
          : 'loading="lazy" decoding="async"';

      return `
        <article class="product-card${isComparing ? ' is-comparing' : ''}" data-product-id="${escapeHtml(p.id)}">
          <div class="card-media" data-open-detail="${escapeHtml(p.id)}">
            <img
              src="${escapeHtml(p.image)}"
              alt="${escapeHtml(`${p.brand} ${p.name} ${activeFlavor.name} 實拍包裝`)}"
              width="400"
              height="400"
              ${imgPriorityAttrs}
            />
            <div class="card-badges-top-left">
              <span class="micro-pill micro-pill--species">${escapeHtml(speciesText)}</span>
              <span class="micro-pill">${escapeHtml(p.category)}</span>
            </div>
            <button
              type="button"
              class="card-fav-btn${isFav ? ' is-active' : ''}"
              data-toggle-fav="${escapeHtml(p.id)}"
              aria-label="${isFav ? '取消收藏' : '加入收藏'} ${escapeHtml(p.name)}"
              aria-pressed="${isFav}"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 20.4s-7.5-4.8-9.2-9.2C1.7 8.4 3.4 5.5 6.4 5.2c1.8-.2 3.5.7 4.6 2.1 1.1-1.4 2.8-2.3 4.6-2.1 3 .3 4.7 3.2 3.6 6-1.7 4.4-9.2 9.2-9.2 9.2Z"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
            <div class="card-kcal-pill num">
              <span class="kcal-bolt" aria-hidden="true">⚡</span>
              ${escapeHtml(activeFlavor.kcalPerServing)} kcal/${escapeHtml(p.servingShort)}
            </div>
          </div>

          <div class="card-body">
            <div class="card-community-row">
              <div class="rating-inline">
                <svg class="star-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" />
                </svg>
                <span class="rating-score num">${p.community.rating.toFixed(1)}</span>
                <span class="rating-count num">(${formatNum(p.community.reviewCount)})</span>
              </div>
              <span class="recommend-badge num">${escapeHtml(p.community.recommendBadge)}</span>
            </div>

            <div class="card-title-group">
              <span class="card-brand">${escapeHtml(p.brand)}</span>
              <button type="button" class="card-title-btn" data-open-detail="${escapeHtml(p.id)}">
                ${escapeHtml(p.name)}・${escapeHtml(activeFlavor.name)}
              </button>
              <div class="card-spec-row">
                <span class="card-spec">${escapeHtml(p.unitLabel)}</span>
                ${
                  flavors.length > 1
                    ? `<span class="flavor-count-badge num">共 ${flavors.length} 口味</span>`
                    : ''
                }
              </div>
              ${
                flavors.length > 1
                  ? `<p class="card-flavors-preview" title="口味：${escapeHtml(flavorPreview)}">口味：${escapeHtml(
                      flavorPreview
                    )}</p>`
                  : ''
              }
            </div>

            <div class="card-tags">
              ${displayTags
                .map((tag) => {
                  const isHealth = HEALTH_TAG_SET.has(tag);
                  const isMatched = state.healthTags.has(tag);
                  return `<span class="health-tag${isHealth ? '' : ' health-tag--neutral'}${
                    isMatched ? ' health-tag--matched' : ''
                  }">${escapeHtml(tag)}</span>`;
                })
                .join('')}
            </div>

            <div class="card-footer">
              <div class="price-block">
                <span class="price-ref-label">市售參考</span>
                <span class="price-main num">${formatTWD(p.priceTWD)}</span>
                <span class="price-unit num">$${escapeHtml(p.pricePer100g)}/100g</span>
              </div>
              <div class="card-actions">
                <button
                  type="button"
                  class="card-compare-btn${isComparing ? ' is-active' : ''}"
                  data-toggle-compare="${escapeHtml(p.id)}"
                  aria-pressed="${isComparing}"
                >
                  ${isComparing ? '✓ 已選' : '+比較'}
                </button>
                <button
                  type="button"
                  class="card-detail-btn"
                  data-open-detail="${escapeHtml(p.id)}"
                >
                  成分詳情
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   Rendering: Floating PK Compare Bar & PK Modal
   ========================================================================== */

function renderCompareBar() {
  const count = state.compareIds.length;
  const visible = count > 0;
  dom.compareBar.classList.toggle('is-visible', visible);
  dom.compareBar.setAttribute('aria-hidden', String(!visible));
  if (dom.backToTopBtn) {
    dom.backToTopBtn.classList.toggle('has-compare-bar', visible);
  }
  dom.compareBarCount.textContent = `${count} / ${MAX_COMPARE_ITEMS}`;

  const slotsHtml = [];
  for (let i = 0; i < MAX_COMPARE_ITEMS; i += 1) {
    const id = state.compareIds[i];
    const product = id ? PRODUCT_MAP.get(id) : null;
    if (product) {
      const activeFlavor = getActiveFlavor(product);
      slotsHtml.push(`
        <div class="compare-slot">
          <img class="compare-slot-img" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
          <div class="compare-slot-info">
            <span class="compare-slot-brand">${escapeHtml(product.brand)}</span>
            <span class="compare-slot-name">${escapeHtml(activeFlavor.name)}</span>
          </div>
          <button
            type="button"
            class="compare-slot-remove"
            data-toggle-compare="${escapeHtml(product.id)}"
            aria-label="從比較移除 ${escapeHtml(product.name)}"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
            </svg>
          </button>
        </div>
      `);
    } else {
      slotsHtml.push(`
        <div class="compare-slot compare-slot--empty">
          <span>＋ 可再選 1 款食品</span>
        </div>
      `);
    }
  }
  dom.compareSlots.innerHTML = slotsHtml.join('');

  if (count < 2) {
    dom.compareBarLaunch.textContent = `查看比較 (${count}/${MAX_COMPARE_ITEMS})`;
  } else {
    dom.compareBarLaunch.textContent = `開始 PK 對比 (${count})`;
  }
}

function renderCompareModal() {
  const items = state.compareIds.map((id) => PRODUCT_MAP.get(id)).filter(Boolean);

  if (items.length === 0) {
    dom.compareModalBody.innerHTML = `
      <div class="compare-empty">
        <p>目前尚未選擇任何比較食品。</p>
        <p class="modal-subtitle">在卡片點擊「+比較」，最多可同時對比 3 款食品的熱量、蛋白乾物比、磷含量與社群推薦度。</p>
      </div>
    `;
    return;
  }

  const canHighlight = items.length >= 2;
  const activeFlavors = items.map((p) => getActiveFlavor(p));

  const metrics = items.map((p, idx) => {
    const f = activeFlavors[idx];
    return {
      price: p.priceTWD,
      pricePer100g: p.pricePer100g,
      kcal100g: f.kcalPer100g,
      dmProtein: calcDryMatter(f.proteinPct, f.moisturePct),
      dmFat: calcDryMatter(f.fatPct, f.moisturePct),
      dmCarb: calcDryMatter(f.carbPct, f.moisturePct),
      phos: f.phosphorusMgPer100kcal,
      palatability: p.community.palatability,
      repurchase: p.community.repurchaseRate,
      recommend: p.community.recommendScore,
    };
  });

  const minPrice = Math.min(...metrics.map((m) => m.price));
  const minPrice100g = Math.min(...metrics.map((m) => m.pricePer100g));
  const minKcal100g = Math.min(...metrics.map((m) => m.kcal100g));
  const maxDmProtein = Math.max(...metrics.map((m) => m.dmProtein));
  const minDmCarb = Math.min(...metrics.map((m) => m.dmCarb));
  const nonNullPhos = metrics.map((m) => m.phos).filter((v) => v !== null && v !== undefined);
  const canHighlightPhos = nonNullPhos.length >= 2;
  const minPhos = canHighlightPhos ? Math.min(...nonNullPhos) : null;
  const maxPalatability = Math.max(...metrics.map((m) => m.palatability));
  const maxRepurchase = Math.max(...metrics.map((m) => m.repurchase));
  const maxRecommend = Math.max(...metrics.map((m) => m.recommend));

  const winTag = '<span class="win-pill">勝出</span>';

  dom.compareModalBody.innerHTML = `
    <div class="compare-table-wrap">
      <table class="compare-table">
        <thead>
          <tr>
            <th scope="col">比較項目</th>
            ${items
              .map((p, idx) => {
                const isFav = state.favorites.includes(p.id);
                const flavors = getProductFlavors(p);
                const activeIdx = getActiveFlavorIndex(p);
                const activeFlavor = activeFlavors[idx];
                return `
              <th scope="col" class="compare-col-head">
                <div class="compare-product-card">
                  <button
                    type="button"
                    class="compare-remove-btn"
                    data-toggle-compare="${escapeHtml(p.id)}"
                    aria-label="移除 ${escapeHtml(p.name)}"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
                    </svg>
                  </button>
                  <img
                    class="compare-product-img"
                    src="${escapeHtml(p.image)}"
                    alt="${escapeHtml(p.name)}"
                    data-open-detail="${escapeHtml(p.id)}"
                  />
                  <span class="compare-product-brand">${escapeHtml(p.brand)}</span>
                  <button type="button" class="compare-product-title" data-open-detail="${escapeHtml(p.id)}">
                    ${escapeHtml(p.name)}（${escapeHtml(activeFlavor.name)}）
                  </button>
                  ${
                    flavors.length > 1
                      ? `<select
                          class="compare-flavor-select"
                          data-pk-flavor="${escapeHtml(p.id)}"
                          aria-label="切換 ${escapeHtml(p.brand)} ${escapeHtml(p.name)} 比較口味"
                        >
                          ${flavors
                            .map(
                              (f, fIdx) =>
                                `<option value="${fIdx}"${fIdx === activeIdx ? ' selected' : ''}>${escapeHtml(
                                  f.name
                                )}</option>`
                            )
                            .join('')}
                        </select>`
                      : ''
                  }
                  <div class="compare-col-actions">
                    <button type="button" class="btn btn--soft-primary btn--sm" data-open-detail="${escapeHtml(p.id)}">
                      查看詳情
                    </button>
                    <button
                      type="button"
                      class="btn ${isFav ? 'btn--soft-sage' : 'btn--secondary'} btn--sm"
                      data-toggle-fav="${escapeHtml(p.id)}"
                    >
                      ${isFav ? '♥ 已收藏' : '♡ 收藏'}
                    </button>
                  </div>
                </div>
              </th>
            `;
              })
              .join('')}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">適用對象 / 品類</th>
            ${items
              .map(
                (p) =>
                  `<td>${escapeHtml(SPECIES_LABELS[p.species])}・${escapeHtml(p.category)}<span class="compare-cell-sub">${escapeHtml(
                    p.unitLabel
                  )}｜產地：${escapeHtml(p.origin)}</span></td>`
              )
              .join('')}
          </tr>
          <tr>
            <th scope="row">市售參考價</th>
            ${items
              .map((p, i) => {
                const win = canHighlight && metrics[i].price === minPrice;
                return `<td class="num${win ? ' compare-cell--win' : ''}">${formatTWD(p.priceTWD)}${
                  win ? winTag : ''
                }</td>`;
              })
              .join('')}
          </tr>
          <tr>
            <th scope="row">每 100g 單價 (CP值)</th>
            ${items
              .map((p, i) => {
                const win = canHighlight && metrics[i].pricePer100g === minPrice100g;
                return `<td class="num${win ? ' compare-cell--win' : ''}">$${escapeHtml(p.pricePer100g)} / 100g${
                  win ? winTag : ''
                }</td>`;
              })
              .join('')}
          </tr>
          <tr>
            <th scope="row">每份熱量</th>
            ${items
              .map(
                (p, i) =>
                  `<td class="num">${escapeHtml(activeFlavors[i].kcalPerServing)} kcal<span class="compare-cell-sub">${escapeHtml(
                    p.servingLabel
                  )}</span></td>`
              )
              .join('')}
          </tr>
          <tr>
            <th scope="row">每 100g 熱量</th>
            ${items
              .map((p, i) => {
                const win = canHighlight && metrics[i].kcal100g === minKcal100g;
                return `<td class="num${win ? ' compare-cell--win' : ''}">${escapeHtml(
                  activeFlavors[i].kcalPer100g
                )} kcal${win ? winTag : ''}</td>`;
              })
              .join('')}
          </tr>
          <tr>
            <th scope="row">粗蛋白（乾物比）</th>
            ${items
              .map((p, i) => {
                const win = canHighlight && Math.abs(metrics[i].dmProtein - maxDmProtein) < 0.05;
                return `<td class="num${win ? ' compare-cell--win' : ''}">${activeFlavors[i].proteinPct.toFixed(
                  1
                )}%${win ? winTag : ''}<span class="compare-cell-sub">乾物比 ${metrics[i].dmProtein.toFixed(
                  1
                )}%</span></td>`;
              })
              .join('')}
          </tr>
          <tr>
            <th scope="row">粗脂肪（乾物比）</th>
            ${items
              .map(
                (p, i) =>
                  `<td class="num">${activeFlavors[i].fatPct.toFixed(
                    1
                  )}%<span class="compare-cell-sub">乾物比 ${metrics[i].dmFat.toFixed(1)}%</span></td>`
              )
              .join('')}
          </tr>
          <tr>
            <th scope="row">碳水化合物（乾物比）</th>
            ${items
              .map((p, i) => {
                const win = canHighlight && Math.abs(metrics[i].dmCarb - minDmCarb) < 0.05;
                return `<td class="num${win ? ' compare-cell--win' : ''}">${activeFlavors[i].carbPct.toFixed(
                  1
                )}%${win ? winTag : ''}<span class="compare-cell-sub">乾物比 ${metrics[i].dmCarb.toFixed(
                  1
                )}%</span></td>`;
              })
              .join('')}
          </tr>
          <tr>
            <th scope="row">磷含量 (mg/100kcal)</th>
            ${items
              .map((p, i) => {
                const phos = getPhosphorusInfo(activeFlavors[i].phosphorusMgPer100kcal);
                const win = canHighlightPhos && metrics[i].phos === minPhos;
                return `<td class="num${win ? ' compare-cell--win' : ''}">${escapeHtml(phos.valueText)}${
                  win ? winTag : ''
                }<span class="compare-cell-sub">${escapeHtml(phos.shortLabel)}</span></td>`;
              })
              .join('')}
          </tr>
          <tr>
            <th scope="row">飼主適口性</th>
            ${items
              .map((p, i) => {
                const win = canHighlight && metrics[i].palatability === maxPalatability;
                return `<td class="num${win ? ' compare-cell--win' : ''}">★ ${p.community.palatability.toFixed(
                  1
                )} / 5${win ? winTag : ''}</td>`;
              })
              .join('')}
          </tr>
          <tr>
            <th scope="row">社群回購率</th>
            ${items
              .map((p, i) => {
                const win = canHighlight && metrics[i].repurchase === maxRepurchase;
                return `<td class="num${win ? ' compare-cell--win' : ''}">${escapeHtml(
                  p.community.repurchaseRate
                )}%${win ? winTag : ''}</td>`;
              })
              .join('')}
          </tr>
          <tr>
            <th scope="row">社群推薦度</th>
            ${items
              .map((p, i) => {
                const win = canHighlight && metrics[i].recommend === maxRecommend;
                return `<td class="num${win ? ' compare-cell--win' : ''}">${escapeHtml(
                  p.community.recommendScore
                )}%${win ? winTag : ''}<span class="compare-cell-sub">${escapeHtml(
                  p.community.recommendBadge
                )}（${formatNum(p.community.reviewCount)}則）</span></td>`;
              })
              .join('')}
          </tr>
          <tr>
            <th scope="row">健康與安心特色</th>
            ${items
              .map(
                (p) => `
              <td>
                <div class="card-tags" style="justify-content:center;">
                  ${p.nutrition.tags
                    .map(
                      (t) =>
                        `<span class="health-tag${HEALTH_TAG_SET.has(t) ? '' : ' health-tag--neutral'}">${escapeHtml(
                          t
                        )}</span>`
                    )
                    .join('')}
                </div>
              </td>
            `
              )
              .join('')}
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

/* ==========================================================================
   Rendering: Product Detail Modal
   ========================================================================== */

function openDetailModal(productId) {
  const product = PRODUCT_MAP.get(productId);
  if (!product) return;

  state.detailProductId = productId;
  state.detailBasis = 'as-fed';

  renderDetailModal();
  openOverlay('detail-modal');
}

function renderDetailModal() {
  const p = PRODUCT_MAP.get(state.detailProductId);
  if (!p) return;

  const flavors = getProductFlavors(p);
  const activeFlavorIdx = getActiveFlavorIndex(p);
  const activeFlavor = getActiveFlavor(p);

  const isFav = state.favorites.includes(p.id);
  const isComparing = state.compareIds.includes(p.id);
  const phos = getPhosphorusInfo(activeFlavor.phosphorusMgPer100kcal);
  const isDM = state.detailBasis === 'dm';
  const dryMatterPct = 100 - activeFlavor.moisturePct;
  const ingredients = activeFlavor.mainIngredients || p.nutrition.mainIngredients || [];

  const nutriRows = [
    { key: 'proteinPct', label: '粗蛋白', color: 'var(--bar-protein)' },
    { key: 'fatPct', label: '粗脂肪', color: 'var(--bar-fat)' },
    { key: 'carbPct', label: '碳水化合物', color: 'var(--bar-carb)' },
    { key: 'fiberPct', label: '粗纖維', color: 'var(--bar-fiber)' },
    { key: 'ashPct', label: '灰分', color: 'var(--bar-ash)' },
  ];

  if (!isDM) {
    nutriRows.push({ key: 'moisturePct', label: '水分', color: 'var(--bar-moisture)' });
  }

  const barsHtml = nutriRows
    .map((row) => {
      const rawVal = activeFlavor[row.key];
      const val = isDM ? calcDryMatter(rawVal, activeFlavor.moisturePct) : rawVal;
      const width = val <= 0 ? 0 : Math.max(2, Math.min(100, val));
      return `
        <div class="nutri-row">
          <span class="nutri-name">${escapeHtml(row.label)}</span>
          <div class="nutri-track" role="progressbar" aria-valuenow="${val.toFixed(1)}" aria-valuemin="0" aria-valuemax="100">
            <div class="nutri-fill" style="width:${width.toFixed(1)}%; background-color:${row.color};"></div>
          </div>
          <span class="nutri-val num">${val.toFixed(1)}%</span>
        </div>
      `;
    })
    .join('');

  const flavorSwitcherHtml =
    flavors.length > 1
      ? `
        <div class="detail-flavors-box">
          <div class="detail-flavors-header">
            <span class="detail-flavors-label">切換口味</span>
            <span class="detail-flavors-count num">共 ${flavors.length} 種市售口味</span>
          </div>
          <div class="flavor-switcher" role="group" aria-label="切換食品口味">
            ${flavors
              .map(
                (f, idx) => `
              <button
                type="button"
                class="flavor-pill${idx === activeFlavorIdx ? ' is-active' : ''}"
                data-select-flavor="${escapeHtml(p.id)}"
                data-flavor-idx="${idx}"
                aria-pressed="${idx === activeFlavorIdx}"
              >
                ${escapeHtml(f.name)}
              </button>
            `
              )
              .join('')}
          </div>
          ${activeFlavor.note ? `<p class="flavor-note">✦ ${escapeHtml(activeFlavor.note)}</p>` : ''}
        </div>
      `
      : '';

  dom.detailModalBody.innerHTML = `
    <div class="detail-layout">
      <!-- Left Column -->
      <div class="detail-left">
        <div class="detail-image-wrap">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(`${p.brand} ${p.name} ${activeFlavor.name} 實拍包裝`)}" />
          <div class="card-badges-top-left">
            <span class="micro-pill micro-pill--species">${escapeHtml(SPECIES_LABELS[p.species])}</span>
            <span class="micro-pill">${escapeHtml(p.category)}</span>
          </div>
          <span class="detail-origin-badge">產地：${escapeHtml(p.origin)}</span>
        </div>

        <div class="detail-price-card">
          <div class="detail-price-top">
            <div>
              <span class="detail-price-label">市售參考價</span>
              <span class="detail-price-main num">${formatTWD(p.priceTWD)}</span>
            </div>
            <span class="detail-price-sub num">${escapeHtml(p.unitLabel)}・$${escapeHtml(p.pricePer100g)}/100g</span>
          </div>
          <div class="detail-sources" aria-label="社群口碑來源">
            ${p.community.sources.map((src) => `<span class="source-pill">${escapeHtml(src)}</span>`).join('')}
          </div>
        </div>

        <div class="detail-metrics-grid">
          <div class="metric-box">
            <span class="metric-label">飼主實測適口性</span>
            <span class="metric-value num">
              <svg class="star-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" />
              </svg>
              ${p.community.palatability.toFixed(1)} / 5.0
            </span>
          </div>
          <div class="metric-box">
            <span class="metric-label">社群回購率</span>
            <span class="metric-value num">${escapeHtml(p.community.repurchaseRate)}%</span>
          </div>
        </div>

        <div class="detail-action-stack">
          <button
            type="button"
            class="btn btn--primary btn--full"
            data-apply-calculator="${escapeHtml(p.id)}"
          >
            ${
              p.feedingRole === '零食'
                ? '套用至熱量計算機（換算 10% 零食上限）'
                : '套用至熱量計算機（換算每日建議份數）'
            }
          </button>
          <div class="detail-secondary-actions">
            <button
              type="button"
              class="btn ${isComparing ? 'btn--soft-primary' : 'btn--secondary'}"
              data-toggle-compare="${escapeHtml(p.id)}"
            >
              ${isComparing ? '✓ 已在 PK 比較中' : '+ 加入 PK 比較'}
            </button>
            <button
              type="button"
              class="btn ${isFav ? 'btn--soft-sage' : 'btn--secondary'}"
              data-toggle-fav="${escapeHtml(p.id)}"
            >
              ${isFav ? '♥ 已收藏常餵清單' : '♡ 收藏至常餵清單'}
            </button>
          </div>
        </div>
      </div>

      <!-- Right Column -->
      <div class="detail-right">
        <div class="detail-head">
          <div class="detail-brand">${escapeHtml(p.brand)}</div>
          <h2 class="detail-title" id="detail-modal-title">${escapeHtml(p.name)}（${escapeHtml(activeFlavor.name)}）</h2>
          <div class="card-community-row" style="justify-content:flex-start; gap:10px;">
            <div class="rating-inline">
              <svg class="star-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" />
              </svg>
              <span class="rating-score num">${p.community.rating.toFixed(1)}</span>
              <span class="rating-count num">(${formatNum(p.community.reviewCount)} 則社群討論)</span>
            </div>
            <span class="recommend-badge num">${escapeHtml(p.community.recommendBadge)}</span>
          </div>
          ${p.summary ? `<p class="detail-summary">${escapeHtml(p.summary)}</p>` : ''}
        </div>

        ${flavorSwitcherHtml}

        <!-- Calories Side-by-Side -->
        <div class="detail-kcal-grid">
          <div class="kcal-card">
            <div class="kcal-card-label">每份熱量（${escapeHtml(p.servingLabel)}）</div>
            <div class="kcal-card-val num">${escapeHtml(activeFlavor.kcalPerServing)}<span>kcal</span></div>
          </div>
          <div class="kcal-card">
            <div class="kcal-card-label">每 100g 熱量密度</div>
            <div class="kcal-card-val num">${escapeHtml(activeFlavor.kcalPer100g)}<span>kcal</span></div>
          </div>
        </div>

        <!-- Nutrition Bars with As-Fed / DM% Toggle -->
        <section class="detail-section">
          <div class="detail-section-header">
            <h3 class="detail-section-title">營養成分分析</h3>
            <div class="basis-toggle" role="group" aria-label="切換營養基準">
              <button
                type="button"
                class="basis-btn${!isDM ? ' is-active' : ''}"
                data-detail-basis="as-fed"
                aria-pressed="${!isDM}"
              >
                原樣態 As-Fed %
              </button>
              <button
                type="button"
                class="basis-btn${isDM ? ' is-active' : ''}"
                data-detail-basis="dm"
                aria-pressed="${isDM}"
              >
                乾物比 DM%
              </button>
            </div>
          </div>
          <p class="basis-hint">
            濕食含水量高，切換「乾物比 DM%」（扣除水分後換算）可與凍乾或乾糧公平對比營養密度。
          </p>
          <div class="nutrition-bars">${barsHtml}</div>
          ${
            isDM
              ? `<p class="dm-moisture-note num">原樣態水分佔 ${activeFlavor.moisturePct.toFixed(
                  1
                )}%，扣除水分後乾物質佔比 ${dryMatterPct.toFixed(1)}%。</p>`
              : ''
          }
        </section>

        <!-- Phosphorus 3-Level Indicator -->
        <section class="detail-section">
          <h3 class="detail-section-title">磷含量指標</h3>
          <div class="phos-card phos-card--${phos.tone}">
            <div class="phos-top">
              <span class="phos-badge">
                <span class="phos-dot" aria-hidden="true"></span>
                ${escapeHtml(phos.label)}
              </span>
              <span class="phos-value num">${escapeHtml(phos.valueText)}</span>
            </div>
            ${
              phos.tone !== 'treat'
                ? `<div class="phos-scale"><div class="phos-scale-fill" style="width:${phos.barPct}%;"></div></div>`
                : ''
            }
            <p class="phos-note">${escapeHtml(phos.note)}</p>
          </div>
        </section>

        <!-- Main Ingredients & Tags -->
        <section class="detail-section">
          <h3 class="detail-section-title">前 ${ingredients.length} 項主要原料與標章</h3>
          <ol class="ingredients-list">
            ${ingredients
              .map(
                (ing, idx) =>
                  `<li class="ingredient-item"><span class="ingredient-idx num">0${idx + 1}</span>${escapeHtml(
                    ing
                  )}</li>`
              )
              .join('')}
          </ol>
          <div class="detail-all-tags">
            ${p.nutrition.tags
              .map(
                (tag) =>
                  `<span class="health-tag${HEALTH_TAG_SET.has(tag) ? '' : ' health-tag--neutral'}">${escapeHtml(
                    tag
                  )}</span>`
              )
              .join('')}
          </div>
        </section>

        <!-- Community Reviews -->
        <section class="detail-section">
          <h3 class="detail-section-title">台灣社群飼主真實短評</h3>
          <div class="reviews-list">
            ${p.community.reviews
              .map(
                (rev) => `
              <article class="review-card">
                <div class="review-head">
                  <div class="review-author-wrap">
                    <span class="review-author">${escapeHtml(rev.author)}</span>
                    <span class="review-pet">${escapeHtml(rev.petInfo)}</span>
                  </div>
                  <div class="review-meta-right">
                    <span class="source-pill">${escapeHtml(rev.source)}</span>
                    <span class="review-stars" aria-label="${rev.rating} 顆星">${'★'.repeat(
                      rev.rating
                    )}${'☆'.repeat(Math.max(0, 5 - rev.rating))}</span>
                  </div>
                </div>
                <div class="review-line">
                  <span class="review-sign review-sign--pro" aria-label="優點">＋</span>
                  <span>${escapeHtml(rev.pros)}</span>
                </div>
                <div class="review-line review-line--cons">
                  <span class="review-sign review-sign--con" aria-label="留意">−</span>
                  <span>${escapeHtml(rev.cons)}</span>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>
      </div>
    </div>
  `;
}

/* ==========================================================================
   Rendering: Calorie Calculator Modal (RER / DER)
   ========================================================================== */

function populateCalculatorStages() {
  const stages = LIFE_STAGES[state.petProfile.species] || LIFE_STAGES.cat;
  if (!stages.some((s) => s.id === state.petProfile.stage)) {
    state.petProfile.stage = 'neutered';
  }
  dom.calcStageSelect.innerHTML = stages
    .map(
      (s) =>
        `<option value="${escapeHtml(s.id)}"${
          s.id === state.petProfile.stage ? ' selected' : ''
        }>${escapeHtml(s.label)}（係數 ×${s.factor}）</option>`
    )
    .join('');
}

function renderCalculator({ syncWeightInput = false } = {}) {
  const { species, weight } = state.petProfile;

  dom.calcSpeciesBtns.forEach((btn) => {
    const active = btn.dataset.calcSpecies === species;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  dom.calcWeightRange.max = species === 'cat' ? '15' : '40';
  if (syncWeightInput || document.activeElement !== dom.calcWeightInput) {
    dom.calcWeightInput.value = String(weight);
  }
  dom.calcWeightRange.value = String(Math.min(Number(dom.calcWeightRange.max), weight));

  const { rer, der, treatMax, stageObj } = calcPetCalories(state.petProfile);

  const freezeDriedG = Math.max(1, Math.round((treatMax / 396) * 100));
  const pureeSticks = (treatMax / 6.5).toFixed(1);
  const supplementaryCans = (treatMax / 45).toFixed(1);
  const jerkyG = Math.max(1, Math.round((treatMax / 350) * 100));
  const catDentalBites = Math.max(2, Math.round(treatMax / 2));
  const dogDentalSticks = (treatMax / 55).toFixed(1);

  const treatEquivHtml =
    species === 'cat'
      ? `約 <strong>${pureeSticks} 條</strong>貓肉泥、約 <strong>${freezeDriedG}g</strong> 原肉凍乾、約 <strong>${supplementaryCans} 罐</strong>副食罐，或約 <strong>${catDentalBites} 顆</strong>潔牙點心`
      : `約 <strong>${pureeSticks} 條</strong>犬肉泥、約 <strong>${freezeDriedG}g</strong> 原肉凍乾、約 <strong>${jerkyG}g</strong> 雞肉乾，或約 <strong>${dogDentalSticks} 支</strong>潔牙點心`;

  const staples = PRODUCTS.filter(
    (p) =>
      p.feedingRole === '主食' &&
      p.category !== '副食罐' &&
      p.category !== '潔牙點心' &&
      (p.species === species || p.species === 'both')
  );

  dom.calcResults.innerHTML = `
    <div class="calc-summary-grid">
      <div class="calc-hero-card">
        <div class="calc-hero-label">每日建議總熱量（DER）</div>
        <div class="calc-hero-val num">${formatNum(der)} <span>kcal / 天</span></div>
        <div class="calc-hero-sub num">
          靜止能量需求 RER = ${formatNum(rer)} kcal × ${stageObj.factor}（${escapeHtml(stageObj.label)}）
        </div>
      </div>

      <div class="calc-treat-card">
        <div>
          <div class="calc-treat-title">10% 零食熱量紅線</div>
          <div class="calc-treat-val num">≤ ${formatNum(treatMax)} kcal / 天</div>
        </div>
        <div class="calc-treat-equiv num">換算參考：${treatEquivHtml}</div>
      </div>
    </div>

    <div>
      <h3 class="calc-staples-title">
        站內「${species === 'cat' ? '貓咪' : '狗狗'}主食」每日建議份數與參考預算
      </h3>
      <div class="calc-staples-list">
        ${staples
          .map((p) => {
            const activeFlavor = getActiveFlavor(p);
            const servingsPerDay = der / activeFlavor.kcalPerServing;
            const monthlyCost = Math.round(servingsPerDay * 30 * p.priceTWD);
            return `
              <div class="calc-staple-item">
                <img
                  class="calc-staple-img"
                  src="${escapeHtml(p.image)}"
                  alt="${escapeHtml(p.name)}"
                  data-open-detail="${escapeHtml(p.id)}"
                />
                <div class="calc-staple-info">
                  <div class="calc-staple-name" data-open-detail="${escapeHtml(p.id)}">
                    ${escapeHtml(p.brand)} ${escapeHtml(p.name)}（${escapeHtml(activeFlavor.name)}）
                  </div>
                  <div class="calc-staple-meta num">
                    ${escapeHtml(activeFlavor.kcalPerServing)} kcal/${escapeHtml(p.servingShort)}・市售參考 ${formatTWD(
              p.priceTWD
            )}
                  </div>
                </div>
                <div class="calc-staple-portion">
                  <div class="calc-staple-cans num">約 ${servingsPerDay.toFixed(1)} ${escapeHtml(
              p.servingShort
            )} / 天</div>
                  <div class="calc-staple-monthly num">參考月伙食費 ${formatTWD(monthlyCost)}</div>
                </div>
                <button type="button" class="btn btn--soft-primary btn--sm" data-open-detail="${escapeHtml(p.id)}">
                  查看成分
                </button>
              </div>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

/* ==========================================================================
   Rendering: Favorites Drawer (常餵清單管理)
   ========================================================================== */

function renderFavoritesDrawer() {
  const favProducts = state.favorites.map((id) => PRODUCT_MAP.get(id)).filter(Boolean);
  dom.favoritesDrawerCount.textContent = `${favProducts.length} 款`;

  if (favProducts.length === 0) {
    dom.favoritesDrawerBody.innerHTML = `
      <div class="drawer-empty">
        <div class="drawer-empty-icon" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M12 20.4s-7.5-4.8-9.2-9.2C1.7 8.4 3.4 5.5 6.4 5.2c1.8-.2 3.5.7 4.6 2.1 1.1-1.4 2.8-2.3 4.6-2.1 3 .3 4.7 3.2 3.6 6-1.7 4.4-9.2 9.2-9.2 9.2Z" stroke="currentColor" stroke-width="1.8" />
          </svg>
        </div>
        <strong style="color:var(--text-primary);">尚未收藏任何食品</strong>
        <p style="margin:0; font-size:0.84rem;">點擊卡片右上角的愛心，就能建立毛孩的常餵名單，方便隨時進行成分 PK 與熱量查閱。</p>
      </div>
    `;
    return;
  }

  dom.favoritesDrawerBody.innerHTML = `
    <div class="fav-drawer-bar">
      <div class="fav-drawer-bar-row">
        <span>已存 ${favProducts.length} 款常餵候選清單</span>
        <button type="button" class="btn btn--sm ${state.favoritesOnly ? 'btn--soft-primary' : 'btn--secondary'}" id="drawer-toggle-fav-filter">
          ${state.favoritesOnly ? '✓ 主頁僅顯示已收藏' : '在主頁只看已收藏'}
        </button>
      </div>
    </div>
    <div class="drawer-list">
      ${favProducts
        .map((p) => {
          const isComparing = state.compareIds.includes(p.id);
          const activeFlavor = getActiveFlavor(p);
          return `
            <div class="fav-item">
              <img
                class="fav-item-img"
                src="${escapeHtml(p.image)}"
                alt="${escapeHtml(p.name)}"
                data-open-detail="${escapeHtml(p.id)}"
              />
              <div class="fav-item-info">
                <div class="fav-item-top">
                  <div>
                    <div class="fav-item-brand">${escapeHtml(p.brand)}・${escapeHtml(activeFlavor.kcalPerServing)} kcal/${escapeHtml(
            p.servingShort
          )}</div>
                    <div class="fav-item-name" data-open-detail="${escapeHtml(p.id)}">
                      ${escapeHtml(p.name)}（${escapeHtml(activeFlavor.name)}）
                    </div>
                  </div>
                  <button
                    type="button"
                    class="fav-remove-btn"
                    data-toggle-fav="${escapeHtml(p.id)}"
                    aria-label="移出收藏 ${escapeHtml(p.name)}"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                    </svg>
                  </button>
                </div>
                <div class="fav-item-bottom">
                  <span class="fav-item-price num">參考 ${formatTWD(p.priceTWD)}</span>
                  <div class="card-actions">
                    <button
                      type="button"
                      class="card-compare-btn${isComparing ? ' is-active' : ''}"
                      data-toggle-compare="${escapeHtml(p.id)}"
                    >
                      ${isComparing ? '✓ 已選' : '+比較'}
                    </button>
                    <button type="button" class="card-detail-btn" data-open-detail="${escapeHtml(p.id)}">
                      成分詳情
                    </button>
                  </div>
                </div>
              </div>
            </div>
          `;
        })
        .join('')}
    </div>
    <div class="drawer-footer">
      <button type="button" class="text-btn" id="favorites-clear-all-btn">清空清單</button>
      <button type="button" class="btn btn--primary btn--sm" id="favorites-compare-all-btn">
        一鍵加入 PK 比較（最多 3 款）
      </button>
    </div>
  `;
}

function renderAllDynamicViews() {
  renderHeaderBadges();
  renderFiltersUI();
  renderProductGrid();
  renderCompareBar();

  if (isOverlayOpen('detail-modal') && state.detailProductId) {
    renderDetailModal();
  }
  if (isOverlayOpen('compare-modal')) {
    renderCompareModal();
  }
  if (isOverlayOpen('calculator-modal')) {
    renderCalculator();
  }
  if (isOverlayOpen('favorites-drawer')) {
    renderFavoritesDrawer();
  }
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */

function bindEvents() {
  dom.brandResetBtn.addEventListener('click', () => {
    resetAllFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  let searchDebounceTimer = null;

  dom.searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    dom.searchClearBtn.hidden = state.search.length === 0;
    window.clearTimeout(searchDebounceTimer);
    searchDebounceTimer = window.setTimeout(() => {
      syncFlavorsForSearch(state.search);
      renderProductGrid();
      renderCompareBar();
    }, 120);
  });

  dom.searchClearBtn.addEventListener('click', () => {
    window.clearTimeout(searchDebounceTimer);
    state.search = '';
    dom.searchInput.value = '';
    dom.searchClearBtn.hidden = true;
    syncFlavorsForSearch('');
    dom.searchInput.focus();
    renderProductGrid();
    renderCompareBar();
  });

  dom.speciesBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.species = btn.dataset.species || 'all';
      renderFiltersUI();
      renderProductGrid();
    });
  });

  dom.categoryPills.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]');
    if (!btn) return;
    state.category = btn.dataset.category;
    renderFiltersUI();
    renderProductGrid();
  });

  dom.healthChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-health-tag]');
    if (!btn) return;
    const tag = btn.dataset.healthTag;
    if (state.healthTags.has(tag)) {
      state.healthTags.delete(tag);
    } else {
      state.healthTags.add(tag);
    }
    renderFiltersUI();
    renderProductGrid();
  });

  dom.favoritesOnlyPill.addEventListener('click', () => {
    state.favoritesOnly = !state.favoritesOnly;
    renderHeaderBadges();
    renderFiltersUI();
    renderProductGrid();
  });

  dom.brandSelect.addEventListener('change', (e) => {
    state.brand = e.target.value || 'all';
    renderFiltersUI();
    renderProductGrid();
  });

  dom.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderProductGrid();
  });

  if (dom.backToTopBtn) {
    const updateBackToTopVisibility = () => {
      dom.backToTopBtn.classList.toggle('is-visible', window.scrollY > 480);
    };
    window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });
    updateBackToTopVisibility();

    dom.backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  dom.clearFiltersBtn.addEventListener('click', () => {
    resetAllFilters();
    showToast('已清除所有篩選條件');
  });
  dom.emptyResetBtn.addEventListener('click', resetAllFilters);

  // Header action buttons
  dom.openCalculatorBtn.addEventListener('click', () => {
    populateCalculatorStages();
    renderCalculator({ syncWeightInput: true });
    openOverlay('calculator-modal');
  });

  dom.openCompareBtn.addEventListener('click', () => {
    renderCompareModal();
    openOverlay('compare-modal');
  });

  dom.openFavoritesBtn.addEventListener('click', () => {
    renderFavoritesDrawer();
    openOverlay('favorites-drawer');
  });

  // Compare bar controls
  dom.compareBarClear.addEventListener('click', clearCompare);
  dom.compareModalClear.addEventListener('click', clearCompare);
  dom.compareBarLaunch.addEventListener('click', () => {
    renderCompareModal();
    openOverlay('compare-modal');
  });

  // Calorie calculator inputs
  dom.calcSpeciesBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextSpecies = btn.dataset.calcSpecies === 'dog' ? 'dog' : 'cat';
      if (state.petProfile.species !== nextSpecies) {
        state.petProfile.species = nextSpecies;
        state.petProfile.weight = nextSpecies === 'cat' ? 4.5 : 8.0;
        state.petProfile.stage = 'neutered';
        populateCalculatorStages();
        safeWriteStorage(STORAGE_KEYS.petProfile, state.petProfile);
        renderCalculator({ syncWeightInput: true });
      }
    });
  });

  dom.calcWeightRange.addEventListener('input', (e) => {
    state.petProfile.weight = Number(e.target.value);
    safeWriteStorage(STORAGE_KEYS.petProfile, state.petProfile);
    renderCalculator({ syncWeightInput: true });
  });

  dom.calcWeightInput.addEventListener('input', (e) => {
    const trimmed = e.target.value.trim();
    if (trimmed === '') return;
    const val = Number(trimmed);
    if (Number.isFinite(val) && val >= 0.5 && val <= 50) {
      state.petProfile.weight = Math.round(val * 10) / 10;
      safeWriteStorage(STORAGE_KEYS.petProfile, state.petProfile);
      renderCalculator({ syncWeightInput: false });
    }
  });

  dom.calcWeightInput.addEventListener('blur', () => {
    const trimmed = dom.calcWeightInput.value.trim();
    if (trimmed === '') {
      renderCalculator({ syncWeightInput: true });
      return;
    }
    const raw = Number(trimmed);
    const clamped = Number.isFinite(raw)
      ? Math.max(0.5, Math.min(50, Math.round(raw * 10) / 10))
      : state.petProfile.weight;
    state.petProfile.weight = clamped;
    safeWriteStorage(STORAGE_KEYS.petProfile, state.petProfile);
    renderCalculator({ syncWeightInput: true });
  });

  dom.calcStageSelect.addEventListener('change', (e) => {
    state.petProfile.stage = e.target.value;
    safeWriteStorage(STORAGE_KEYS.petProfile, state.petProfile);
    renderCalculator();
  });

  // Delegated change handler for PK per-column flavor selector
  document.addEventListener('change', (e) => {
    const pkFlavorSelect = e.target.closest('[data-pk-flavor]');
    if (pkFlavorSelect) {
      setSelectedFlavor(pkFlavorSelect.dataset.pkFlavor, Number(pkFlavorSelect.value), { manual: true });
    }
  });

  // Global delegated click handler
  document.addEventListener('click', (e) => {
    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      closeOverlay(closeBtn.dataset.closeModal);
      return;
    }

    const favBtn = e.target.closest('[data-toggle-fav]');
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(favBtn.dataset.toggleFav);
      return;
    }

    const compareBtn = e.target.closest('[data-toggle-compare]');
    if (compareBtn) {
      e.stopPropagation();
      toggleCompare(compareBtn.dataset.toggleCompare);
      return;
    }

    const applyCalcBtn = e.target.closest('[data-apply-calculator]');
    if (applyCalcBtn) {
      openCalculatorForProduct(applyCalcBtn.dataset.applyCalculator);
      return;
    }

    const flavorBtn = e.target.closest('[data-select-flavor]');
    if (flavorBtn) {
      setSelectedFlavor(flavorBtn.dataset.selectFlavor, Number(flavorBtn.dataset.flavorIdx), { manual: true });
      return;
    }

    const detailTrigger = e.target.closest('[data-open-detail]');
    if (detailTrigger) {
      openDetailModal(detailTrigger.dataset.openDetail);
      return;
    }

    const basisBtn = e.target.closest('[data-detail-basis]');
    if (basisBtn) {
      state.detailBasis = basisBtn.dataset.detailBasis === 'dm' ? 'dm' : 'as-fed';
      renderDetailModal();
      return;
    }

    if (e.target.closest('#drawer-toggle-fav-filter')) {
      state.favoritesOnly = !state.favoritesOnly;
      renderAllDynamicViews();
      if (state.favoritesOnly) {
        closeOverlay('favorites-drawer');
        showToast('主頁已切換為「只看已收藏」');
      }
      return;
    }

    if (e.target.closest('#favorites-compare-all-btn')) {
      applyFavoritesToCompare();
      return;
    }

    if (e.target.closest('#favorites-clear-all-btn')) {
      clearFavorites();
    }
  });

  // Escape key closes topmost open modal/drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.openOverlays.length > 0) {
      e.preventDefault();
      closeTopOverlay();
    }
  });
}

/* ==========================================================================
   PWA Service Worker & Add-to-Home-Screen Support
   ========================================================================== */

function initPwaSupport() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Ignore registration error in unsupported contexts
      });
    });
  }
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */

function init() {
  populateCalculatorStages();
  bindEvents();
  renderAllDynamicViews();
  initPwaSupport();
}

init();
