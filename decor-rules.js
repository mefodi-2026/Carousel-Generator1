(function () {
  const problem = {
    id: "problem",
    keywords: [
      "ошибка",
      "ошибки",
      "ошибок",
      "проблема",
      "риск",
      "провал",
      "не работает",
      "теряет",
      "плохо",
      "минус",
      "боль",
      "хаос",
      "problem",
      "risk",
      "mistake",
      "wrong",
    ],
    emojis: ["✕", "!", "!!"],
    icons: ["warning", "cross", "broken-line"],
    badges: ["Risk", "Problem"],
    shapes: ["danger-ring", "rough-marker"],
  };

  const growth = {
    id: "growth",
    keywords: ["рост", "продажи", "заявки", "выручка", "прибыль", "клиенты", "лиды", "конверсия", "доход", "growth", "sales", "revenue"],
    emojis: ["↗", "$", "%"],
    icons: ["chart", "arrow-up", "funnel"],
    badges: ["Growth", "Up"],
    shapes: ["mini-chart", "progress-bar"],
  };

  const tech = {
    id: "tech",
    keywords: ["ai", "ии", "chatgpt", "автоматизация", "crm", "бот", "нейросеть", "интеграция", "api", "n8n", "system"],
    emojis: ["AI", "⚡", "{}"],
    icons: ["chip", "workflow", "database"],
    badges: ["AI", "Auto"],
    shapes: ["node-line", "tech-grid"],
  };

  const idea = {
    id: "idea",
    keywords: ["идея", "совет", "инсайт", "вывод", "важно", "главное", "секрет", "idea", "tip", "insight"],
    emojis: ["*", "✎", "★"],
    icons: ["lamp", "note", "star"],
    badges: ["Idea", "Note"],
    shapes: ["soft-highlight", "hand-arrow"],
  };

  const comparison = {
    id: "comparison",
    keywords: ["сравните", "вместо", "лучше", "хуже", "vs", "против", "отличие", "разница", "выбор", "compare", "versus"],
    emojis: ["↔", "vs"],
    icons: ["split", "arrows", "check-cross"],
    badges: ["Before", "After"],
    shapes: ["divider", "side-panels"],
  };

  const checklist = {
    id: "checklist",
    keywords: ["список", "чек-лист", "шаг", "шаги", "пункт", "инструкция", "план", "этап", "list", "checklist", "steps"],
    emojis: ["✓", "01"],
    icons: ["check", "checklist", "numbered-badge"],
    badges: ["Checklist", "Steps"],
    shapes: ["list-dots", "cards-stack"],
  };

  const marketing = {
    id: "marketing",
    keywords: ["маркетинг", "реклама", "бренд", "упаковка", "оффер", "контент", "instagram", "сайт", "landing", "marketing", "brand"],
    emojis: ["◎", "!", "eye"],
    icons: ["target", "megaphone", "cursor"],
    badges: ["Attention", "Brand"],
    shapes: ["target-circle", "ad-card"],
  };

  const food = {
    id: "food",
    keywords: ["nutella", "еда", "продукт", "сахар", "состав", "завтрак", "десерт", "рацион", "калории", "молоко", "орехи", "какао", "food", "sugar"],
    emojis: ["label", "milk", "sugar"],
    icons: ["spoon", "food-label", "ingredient"],
    badges: ["Label", "Ingredients"],
    shapes: ["nutrition-card", "product-tag"],
  };

  const money = {
    id: "money",
    keywords: ["цена", "стоимость", "бюджет", "дорого", "дешево", "оплата", "деньги", "прибыль", "маржа", "price", "money"],
    emojis: ["$", "₸", "ROI"],
    icons: ["coin", "wallet", "receipt"],
    badges: ["Price", "ROI"],
    shapes: ["price-tag", "invoice-card"],
  };

  const time = {
    id: "time",
    keywords: ["быстро", "медленно", "срок", "дедлайн", "время", "минута", "час", "день", "сейчас", "time", "deadline"],
    emojis: ["⏱", "now"],
    icons: ["clock", "timer", "lightning"],
    badges: ["Time", "Fast"],
    shapes: ["timeline", "speed-line"],
  };

  const person = {
    id: "person",
    keywords: ["клиент", "пользователь", "человек", "покупатель", "аудитория", "доверие", "решение", "client", "user"],
    emojis: ["user", "group"],
    icons: ["user", "group", "trust"],
    badges: ["People", "Trust"],
    shapes: ["profile-card", "speech-bubble"],
  };

  const myth = {
    id: "myth",
    keywords: ["миф", "ложь", "иллюзия", "кажется", "верят", "обман", "правда", "факт", "на самом деле", "myth", "truth"],
    emojis: ["?", "eye", "fact"],
    icons: ["mask", "eye", "magnifier"],
    badges: ["Fact", "Myth"],
    shapes: ["spotlight", "torn-paper"],
  };

  const cta = {
    id: "cta",
    keywords: ["сохраните", "отправьте", "подпишись", "комментарий", "save", "send", "follow", "comment"],
    emojis: ["save", "send", "→"],
    icons: ["save", "send", "comment"],
    badges: ["Save", "Share"],
    shapes: ["cta-card", "arrow-right"],
  };

  window.DecorRules = {
    categories: [problem, growth, tech, idea, comparison, checklist, marketing, food, money, time, person, myth, cta],
    intensityLimits: {
      none: 0,
      low: 2,
      medium: 4,
      high: 6,
    },
    safePlacements: ["top-left", "top-right", "bottom-left", "bottom-right", "center-bg", "behind-title", "side-left", "side-right"],
  };
})();
