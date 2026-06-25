(function () {
  function createDecorConfig(input) {
    const rules = window.DecorRules;
    const intensity = input.intensity ?? "medium";
    const limit = getLimit(intensity, input);
    const text = normalizeText(`${input.title ?? ""} ${input.body ?? ""} ${input.layout ?? ""} ${input.template ?? ""}`);
    const category = pickCategory(text, input);

    if (limit === 0) {
      return emptyDecor(category.id, intensity);
    }

    const placement = pickPlacements(input, limit);
    const config = {
      category: category.id,
      intensity,
      emojis: [],
      icons: [],
      stickers: [],
      underlines: [],
      badges: [],
      shapes: [],
      placement,
    };

    addDecorItems(config, category, input, limit);
    return config;
  }

  function emptyDecor(category, intensity) {
    return {
      category,
      intensity,
      emojis: [],
      icons: [],
      stickers: [],
      underlines: [],
      badges: [],
      shapes: [],
      placement: [],
    };
  }

  function getLimit(intensity, input) {
    const baseLimit = window.DecorRules.intensityLimits[intensity] ?? 4;
    const layoutLimit = input.layout === "cover" ? Math.min(baseLimit, 3) : input.layout === "final-cta" ? Math.min(baseLimit, 4) : baseLimit;
    const longTextPenalty = `${input.title ?? ""} ${input.body ?? ""}`.length > 460 ? 1 : 0;
    const minimalPenalty = input.template === "editorial-minimal" ? 2 : 0;
    return Math.max(0, layoutLimit - longTextPenalty - minimalPenalty);
  }

  function pickCategory(text, input) {
    if (input.layout === "final-cta") {
      return findCategory("cta");
    }

    const scored = window.DecorRules.categories
      .map((category) => ({
        category,
        score: category.keywords.reduce((sum, keyword) => sum + (text.includes(normalizeText(keyword)) ? 1 : 0), 0),
      }))
      .sort((a, b) => b.score - a.score);

    return scored[0]?.score > 0 ? scored[0].category : findCategory(fallbackCategory(input.layout));
  }

  function fallbackCategory(layout) {
    if (layout === "comparison") return "comparison";
    if (layout === "checklist") return "checklist";
    if (layout === "big-number") return "growth";
    if (layout === "quote") return "idea";
    return "marketing";
  }

  function findCategory(id) {
    return window.DecorRules.categories.find((category) => category.id === id) ?? window.DecorRules.categories[0];
  }

  function pickPlacements(input, limit) {
    const placements = ["top-right", "bottom-left", "side-right", "center-bg", "top-left", "bottom-right"];

    if (input.layout === "cover") return placements.filter((placement) => placement !== "center-bg").slice(0, limit);
    if (input.layout === "final-cta") return ["top-right", "bottom-left", "side-left", "bottom-right"].slice(0, limit);
    if (input.layout === "comparison") return ["top-left", "top-right", "bottom-left", "bottom-right"].slice(0, limit);
    return placements.slice(0, limit);
  }

  function addDecorItems(config, category, input, limit) {
    const template = input.template ?? "classic-lime";
    const pool = [];

    if (template !== "editorial-minimal") {
      pool.push(...category.emojis.map((value) => ({ type: "emojis", value })));
    }

    pool.push(...category.icons.map((value) => ({ type: "icons", value })));
    pool.push(...category.badges.map((value) => ({ type: "badges", value })));
    pool.push(...category.shapes.map((value) => ({ type: "shapes", value })));

    if (["hand-sketch", "classic-lime", "editorial-minimal"].includes(template)) {
      pool.push({ type: "underlines", value: category.id });
    }

    const usedEmoji = new Set();
    for (const item of pool) {
      if (totalItems(config) >= limit) break;
      if (item.type === "emojis") {
        if (usedEmoji.has(item.value)) continue;
        usedEmoji.add(item.value);
      }
      config[item.type].push(item.value);
    }
  }

  function totalItems(config) {
    return config.emojis.length + config.icons.length + config.stickers.length + config.underlines.length + config.badges.length + config.shapes.length;
  }

  function renderDecorLayer(config, context) {
    if (!config || config.intensity === "none" || !config.placement.length) {
      return "";
    }

    const items = flattenDecorItems(config);
    const markup = items
      .map((item, index) => renderDecorItem(item, config, context, config.placement[index % config.placement.length], index))
      .join("");

    return `<div class="decor-layer decor-${escapeAttr(config.category)} decor-intensity-${escapeAttr(config.intensity)}" aria-hidden="true">${markup}</div>`;
  }

  function flattenDecorItems(config) {
    return [
      ...config.shapes.map((value) => ({ type: "shape", value })),
      ...config.underlines.map((value) => ({ type: "underline", value })),
      ...config.badges.map((value) => ({ type: "badge", value })),
      ...config.icons.map((value) => ({ type: "icon", value })),
      ...config.emojis.map((value) => ({ type: "emoji", value })),
      ...config.stickers.map((value) => ({ type: "sticker", value })),
    ].slice(0, window.DecorRules.intensityLimits[config.intensity] ?? 4);
  }

  function renderDecorItem(item, config, context, placement, index) {
    const className = `decor-item decor-${item.type} decor-${escapeAttr(item.value)} decor-place-${placement} decor-seq-${index}`;
    const label = getDecorLabel(item, context);
    return `<span class="${className}">${label}</span>`;
  }

  function getDecorLabel(item) {
    if (item.type === "emoji") return escapeHtml(item.value);
    if (item.type === "badge") return escapeHtml(item.value);
    if (item.type === "icon") return inlineIcon(item.value);
    return "";
  }

  function inlineIcon(name) {
    const paths = {
      warning: '<path d="M12 3 2 21h20L12 3Z"/><path d="M12 9v5M12 17h.01"/>',
      cross: '<path d="m6 6 12 12M18 6 6 18"/>',
      chart: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="m7 15 4-4 3 3 5-7"/>',
      "arrow-up": '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
      chip: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M4 9h3M4 15h3M17 9h3M17 15h3M9 4v3M15 4v3M9 17v3M15 17v3"/>',
      workflow: '<path d="M6 6h.01M18 6h.01M12 18h.01"/><path d="M7 6h4a2 2 0 0 1 2 2v2M17 6h-4M12 10v6"/>',
      lamp: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4Z"/>',
      split: '<path d="M12 4v16"/><path d="M5 8h4M5 16h4M15 8h4M15 16h4"/>',
      check: '<path d="m5 12 4 4L19 6"/>',
      target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>',
      spoon: '<path d="M8 2c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5Z"/><path d="M8 12v10"/>',
      coin: '<circle cx="12" cy="12" r="8"/><path d="M12 7v10M9 10c0-2 6-2 6 0 0 3-6 1-6 4 0 2 6 2 6 0"/>',
      clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.6-4 14.4-4 16 0"/>',
      mask: '<path d="M4 9c5-4 11-4 16 0v5c0 4-4 7-8 7s-8-3-8-7V9Z"/><path d="M8 12h2M14 12h2M9 16c2 1 4 1 6 0"/>',
      save: '<path d="M5 5h14v16l-7-4-7 4V5Z"/>',
      send: '<path d="m3 11 18-8-8 18-2-7-8-3Z"/>',
    };
    const path = paths[name] ?? '<circle cx="12" cy="12" r="7"/>';
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
  }

  function normalizeText(value) {
    return String(value).toLowerCase();
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function escapeAttr(value) {
    return String(value).replace(/[^a-z0-9_-]/gi, "-").toLowerCase();
  }

  window.DecorEngine = {
    createDecorConfig,
    renderDecorLayer,
  };
})();
