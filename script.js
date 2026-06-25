const DEFAULT_TEXT = `Тестовый текст для генерации:

Слайд 1

Самая сладкая ложь про Nutella, в которую до сих пор верят миллионы

Её годами называли «идеальным завтраком». Но если посмотреть не на рекламу, а на состав, возникает совсем другой вопрос: почему продукт с таким количеством сахара воспринимается как полезное начало дня?

⸻

Слайд 2

Nutella продаёт не просто шоколадную пасту. Она продаёт эмоцию: уютное утро, счастливую семью, ароматный тост и стакан молока. Именно поэтому многие оценивают её по рекламе, а не по содержимому банки.

⸻

Слайд 3

Большинство уверено, что главный ингредиент — лесной орех. На самом деле орехи занимают далеко не первое место. Основа продукта — сахар и растительные масла, а орехи лишь дополняют вкус.

⸻

Слайд 4

Фраза «с орехами и какао» звучит полезно. Но натуральные ингредиенты не делают продукт автоматически полезным. Всё решает их количество и общий состав, а не красивые слова на упаковке.

⸻

Слайд 5

Проблема начинается не с одной ложки. Она начинается с привычки. Когда сладкая паста становится ежедневным завтраком, человек незаметно увеличивает потребление сахара, даже не считая это десертом.

⸻

Слайд 6

Самый сильный маркетинг Nutella — не вкус. Это отсутствие чувства вины. Люди говорят себе: «Там же молоко, какао и орехи». Так десерт постепенно превращается в якобы «полезную еду».

⸻

Слайд 7

Это не значит, что Nutella нельзя есть. Вопрос в ожиданиях. Если воспринимать её как десерт — всё честно. Если как основу здорового питания — появляется иллюзия, которая может мешать более сбалансированному рациону.

⸻

Слайд 8

Попробуйте простой эксперимент. Сравните состав Nutella с любой ореховой пастой без добавленного сахара. Разница станет заметна ещё до первой ложки. Иногда одна минута чтения этикетки меняет пищевые привычки надолго.

⸻

Слайд 9

Хороший продукт — не тот, который идеально рекламируют. Хороший продукт — тот, о котором вы принимаете решение осознанно. Маркетинг должен помогать выбирать, а не подменять собой факты.

⸻

Слайд 10

Nutella не становится «врагом» из-за своего состава. Но она точно перестаёт быть «полезным завтраком», если смотреть на неё без рекламных обещаний. Осознанный выбор всегда ценнее красивой упаковки.

Сохраните эту карусель и отправьте тому, кто до сих пор считает Nutella полезным завтраком.`;

const LAYOUT_SEQUENCE = ["text", "quote", "comparison", "cards", "checklist", "big-number"];
const SMART_LAYOUT_POOL = ["text", "quote", "comparison", "cards", "checklist", "big-number"];
const EXPORT_WIDTH = 1080;
const EXPORT_HEIGHT = 1350;
const EXPORT_SCALE = 2;

const templates = {
  "classic-lime": {
    label: "Classic Lime",
    className: "template-classic-lime",
  },
  "hand-sketch": {
    label: "Hand Sketch",
    className: "template-hand-sketch",
  },
  "bold-business": {
    label: "Bold Business",
    className: "template-bold-business",
  },
  "editorial-minimal": {
    label: "Editorial Minimal",
    className: "template-editorial-minimal",
  },
  "glass-premium": {
    label: "Glass Premium",
    className: "template-glass-premium",
  },
};

const layoutConfigs = {
  cover: {
    variants: ["cover-top", "cover-left", "cover-center", "cover-number", "cover-card"],
    regions: [
      { component: "kicker" },
      {
        component: "inner",
        children: [
          { component: "label", text: "Deep dive" },
          { component: "title" },
          { component: "description" },
        ],
      },
      { component: "footer" },
    ],
  },
  text: {
    variants: ["text-center", "text-left", "text-airy"],
    regions: [{ component: "kicker" }, { component: "inner", children: [{ component: "title" }, { component: "description" }] }, { component: "footer" }],
  },
  quote: {
    variants: ["quote-mark", "quote-card", "quote-editorial"],
    regions: [
      { component: "kicker" },
      { component: "inner", children: [{ component: "quoteMark" }, { component: "title" }, { component: "description" }] },
      { component: "footer" },
    ],
  },
  cards: {
    variants: ["cards-stack", "cards-grid", "cards-notes"],
    regions: [{ component: "kicker" }, { component: "inner", children: [{ component: "title" }, { component: "cards" }] }, { component: "footer" }],
  },
  comparison: {
    variants: ["comparison-split", "comparison-cards", "comparison-before-after"],
    regions: [{ component: "kicker" }, { component: "inner", children: [{ component: "title" }, { component: "comparison" }] }, { component: "footer" }],
  },
  checklist: {
    variants: ["checklist-list", "checklist-cards", "checklist-steps"],
    regions: [{ component: "kicker" }, { component: "inner", children: [{ component: "title" }, { component: "checklist" }] }, { component: "footer" }],
  },
  "big-number": {
    variants: ["number-circle", "number-split", "number-badge"],
    regions: [
      { component: "kicker" },
      { component: "inner", children: [{ component: "number" }, { component: "content", children: [{ component: "title" }, { component: "description" }] }] },
      { component: "footer" },
    ],
  },
  "final-cta": {
    variants: ["cta-button", "cta-card", "cta-minimal", "cta-save", "cta-comment"],
    regions: [
      { component: "kicker" },
      { component: "inner", children: [{ component: "title", source: "finalTitle" }, { component: "description", source: "finalDescription" }, { component: "cta" }] },
      { component: "footer" },
    ],
  },
};

const ctaVariants = [
  "Save this carousel",
  "Send it to a friend",
  "Write your take",
  "Get the checklist",
  "Follow for more",
];

const TEMPLATE_RENDERERS = {
  cover: renderCoverSlide,
  text: renderTextSlide,
  quote: renderQuoteSlide,
  cards: renderCardsSlide,
  comparison: renderComparisonSlide,
  checklist: renderChecklistSlide,
  "big-number": renderBigNumberSlide,
  "final-cta": renderFinalCtaSlide,
};

const state = {
  slides: [],
  template: "classic-lime",
  decorIntensity: "medium",
};

const sourceText = document.querySelector("#sourceText");
const generateBtn = document.querySelector("#generateBtn");
const downloadZipBtn = document.querySelector("#downloadZipBtn");
const slidesGrid = document.querySelector("#slidesGrid");
const slideCount = document.querySelector("#slideCount");
const statusText = document.querySelector("#statusText");
const templateControls = document.querySelectorAll('input[name="template"]');
const decorControls = document.querySelectorAll('input[name="decorIntensity"]');

sourceText.value = DEFAULT_TEXT;

generateBtn.addEventListener("click", generateCarousel);
downloadZipBtn.addEventListener("click", downloadZip);
templateControls.forEach((control) => {
  control.addEventListener("change", () => {
    state.template = control.value;
    renderSlides();
  });
});
decorControls.forEach((control) => {
  control.addEventListener("change", () => {
    state.decorIntensity = control.value;
    renderSlides();
  });
});
window.addEventListener("resize", scaleSlides);
document.addEventListener("DOMContentLoaded", generateCarousel);

function generateCarousel() {
  const parsedSlides = parseSlides(sourceText.value);

  if (!parsedSlides.length) {
    setStatus("Не нашел блоки вида «Слайд 1», «Слайд 2».");
    state.slides = [];
    renderSlides();
    return;
  }

  let previousLayout = "";
  state.slides = parsedSlides.map((slide, index, slides) => {
    const layout = getLayoutType(index, slides.length, slide, previousLayout);
    previousLayout = layout;

    return {
      ...slide,
      index,
      total: slides.length,
      layout,
      layoutVariant: pickLayoutVariant(layout, index),
      ctaVariant: pickCtaVariant(index),
    };
  });

  renderSlides();
  setStatus(`Создано слайдов: ${state.slides.length}. Можно скачивать PNG или ZIP.`);
}

function parseSlides(text) {
  const normalized = text.replace(/\r\n/g, "\n").trim();
  const markerPattern = /(?:^|\n)\s*Слайд\s+(\d+)\s*(?=\n)/gi;
  const markers = [...normalized.matchAll(markerPattern)];

  return markers
    .map((marker, markerIndex) => {
      const start = marker.index + marker[0].length;
      const end = markers[markerIndex + 1]?.index ?? normalized.length;
      const rawBlock = normalized.slice(start, end);
      const lines = rawBlock
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line && line !== "⸻" && !/^[-—–]{3,}$/.test(line));

      const title = lines.shift() ?? `Слайд ${marker[1]}`;
      const description = lines.join("\n\n").trim();

      return {
        number: Number(marker[1]),
        title,
        description,
        emoji: "",
        sticker: "",
        image: "",
        meme: "",
      };
    })
    .filter((slide) => slide.title || slide.description)
    .sort((a, b) => a.number - b.number);
}

function getLayoutType(index, total, slide, previousLayout = "") {
  if (index === 0) return "cover";
  if (index === total - 1) return "final-cta";
  const text = `${slide.title} ${slide.description}`;
  const candidates = [];

  if (hasNumberSignal(text)) candidates.push("big-number", "cards");
  if (hasComparisonSignal(text)) candidates.push("comparison");
  if (hasQuoteSignal(text) || hasProblemSignal(text)) candidates.push("quote");
  if (hasListSignal(text)) candidates.push("checklist", "cards");
  if (hasProcessSignal(text)) candidates.push("checklist");

  candidates.push(...shuffleArray(SMART_LAYOUT_POOL));

  return candidates.find((layout) => layout !== previousLayout) ?? LAYOUT_SEQUENCE[(index - 1) % LAYOUT_SEQUENCE.length];
}

function pickLayoutVariant(layout, index) {
  const variants = layoutConfigs[layout]?.variants ?? [layout];
  return variants[Math.floor(Math.random() * variants.length)] ?? `${layout}-${index}`;
}

function pickCtaVariant(index) {
  return ctaVariants[Math.floor(Math.random() * ctaVariants.length)] ?? ctaVariants[index % ctaVariants.length];
}

function shuffleArray(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function renderSlides() {
  slidesGrid.innerHTML = "";
  slidesGrid.classList.remove(...Object.values(templates).map((template) => template.className));
  slidesGrid.classList.add(templates[state.template].className);
  slideCount.textContent = `${state.slides.length} ${pluralizeSlides(state.slides.length)}`;
  downloadZipBtn.disabled = state.slides.length === 0;

  const fragment = document.createDocumentFragment();

  state.slides.forEach((slide) => {
    const card = document.createElement("article");
    card.className = "slide-card";

    const shell = document.createElement("div");
    shell.className = "slide-shell";

    const scale = document.createElement("div");
    scale.className = "slide-scale";
    scale.append(createSlideElement(slide));

    const button = document.createElement("button");
    button.className = "button download-btn";
    button.type = "button";
    button.textContent = "Скачать PNG";
    button.addEventListener("click", () => downloadSinglePng(slide.index));

    shell.append(scale);
    card.append(shell, button);
    fragment.append(card);
  });

  slidesGrid.append(fragment);
  requestAnimationFrame(() => {
    fitAllSlides();
    scaleSlides();
  });
}

function createSlideElement(slide) {
  const renderer = TEMPLATE_RENDERERS[slide.layout] ?? TEMPLATE_RENDERERS.text;
  const element = renderer(slide);
  const template = templates[state.template] ?? templates["classic-lime"];

  element.classList.add("slide", "ig-slide", template.className, `layout-${slide.layout}`, `variant-${slide.layoutVariant}`);
  element.dataset.index = String(slide.index);
  element.dataset.template = state.template;
  element.dataset.layout = slide.layout;
  element.dataset.variant = slide.layoutVariant;
  return element;
}

function renderCoverSlide(slide) {
  return slideFrame(
    slide,
    `
      <div class="slide-inner">
        <span class="lime-label">Разбор без рекламы</span>
        <h3 class="slide-title fit-text">${highlightImportantWords(slide.title)}</h3>
        <p class="slide-description fit-text fit-box">${escapeHtml(slide.description)}</p>
      </div>
    `,
  );
}

function renderTextSlide(slide) {
  return slideFrame(
    slide,
    `
      <div class="slide-inner">
        <h3 class="slide-title fit-text">${highlightImportantWords(slide.title)}</h3>
        <p class="slide-description fit-text fit-box">${escapeHtml(slide.description)}</p>
      </div>
    `,
  );
}

function renderQuoteSlide(slide) {
  return slideFrame(
    slide,
    `
      <div class="slide-inner">
        <div class="quote-mark">“</div>
        <h3 class="slide-title fit-text">${highlightImportantWords(slide.title)}</h3>
        <p class="slide-description fit-text fit-box">${escapeHtml(slide.description)}</p>
      </div>
    `,
  );
}

function renderCardsSlide(slide) {
  const cards = splitIntoCards(slide.description || slide.title);
  const cardMarkup = cards
    .map((card) => `<div class="mini-card fit-text">${highlightImportantWords(card)}</div>`)
    .join("");

  return slideFrame(
    slide,
    `
      <div class="slide-inner">
        <h3 class="slide-title fit-text">${highlightImportantWords(slide.title)}</h3>
        <div class="cards-list">${cardMarkup}</div>
      </div>
    `,
  );
}

function renderComparisonSlide(slide) {
  const cards = splitIntoCards(slide.description || slide.title);
  const left = cards[0] ?? slide.title;
  const right = cards.slice(1).join(" ") || slide.description || slide.title;

  return slideFrame(
    slide,
    `
      <div class="slide-inner">
        <h3 class="slide-title fit-text">${highlightImportantWords(slide.title)}</h3>
        <div class="comparison-grid">
          <div class="compare-card compare-card-bad">
            <span class="compare-mark">X</span>
            <p class="fit-text">${highlightImportantWords(left)}</p>
          </div>
          <div class="compare-card compare-card-good">
            <span class="compare-mark">OK</span>
            <p class="fit-text">${highlightImportantWords(right)}</p>
          </div>
        </div>
      </div>
    `,
  );
}

function renderChecklistSlide(slide) {
  const items = splitIntoCards(slide.description || slide.title).slice(0, 4);
  const listMarkup = items
    .map((item) => `<li><span class="check-dot"></span><span class="fit-text">${highlightImportantWords(item)}</span></li>`)
    .join("");

  return slideFrame(
    slide,
    `
      <div class="slide-inner">
        <h3 class="slide-title fit-text">${highlightImportantWords(slide.title)}</h3>
        <ul class="checklist-list">${listMarkup}</ul>
      </div>
    `,
  );
}

function renderBigNumberSlide(slide) {
  return slideFrame(
    slide,
    `
      <div class="slide-inner">
        <div class="big-number">${slide.number}</div>
        <div>
          <h3 class="slide-title fit-text">${highlightImportantWords(slide.title)}</h3>
          <p class="slide-description fit-text fit-box">${escapeHtml(slide.description)}</p>
        </div>
      </div>
    `,
  );
}

function renderFinalCtaSlide(slide) {
  const paragraphs = splitFinalText(slide);

  return slideFrame(
    slide,
    `
      <div class="slide-inner">
        <h3 class="slide-title fit-text">${highlightImportantWords(paragraphs.title)}</h3>
        <p class="slide-description fit-text fit-box">${escapeHtml(paragraphs.description)}</p>
        <div class="cta-box fit-text">${escapeHtml(paragraphs.cta)}</div>
      </div>
    `,
  );
}

function slideFrame(slide, content) {
  const element = document.createElement("section");
  element.innerHTML = `
    <div class="slide-kicker">
      <span class="topic-pill">Nutella</span>
      <span class="page-pill">${slide.index + 1}/${slide.total}</span>
    </div>
    ${content}
    <div class="slide-footer">
      <span>Осознанный выбор</span>
      <span>#carousel</span>
    </div>
  `;
  return element;
}

function renderConfiguredSlide(slide, layoutType) {
  const layoutJson = createSlideLayoutJson(slide, layoutType);
  const element = document.createElement("section");
  const decorLayer = window.DecorEngine?.renderDecorLayer(layoutJson.decor, layoutJson) ?? "";
  element.innerHTML = `${decorLayer}${layoutJson.regions.map((region) => renderComponent(region, slide, layoutJson)).join("")}`;
  return element;
}

function createSlideLayoutJson(slide, layoutType) {
  const config = layoutConfigs[layoutType] ?? layoutConfigs.text;

  return {
    template: state.template,
    layout: layoutType,
    variant: slide.layoutVariant,
    cta: slide.ctaVariant,
    decor: createDecorForSlide(slide, layoutType),
    regions: config.regions,
    future: {
      emoji: slide.emoji,
      sticker: slide.sticker,
      image: slide.image,
      meme: slide.meme,
    },
  };
}

function createDecorForSlide(slide, layoutType) {
  if (!window.DecorEngine) {
    return null;
  }

  return window.DecorEngine.createDecorConfig({
    title: slide.title,
    body: slide.description,
    layout: layoutType,
    template: state.template,
    slideNumber: slide.index + 1,
    totalSlides: slide.total,
    intensity: state.decorIntensity,
  });
}

function renderComponent(node, slide, layoutJson) {
  const children = () => (node.children ?? []).map((child) => renderComponent(child, slide, layoutJson)).join("");

  switch (node.component) {
    case "kicker":
      return `<div class="slide-kicker"><span class="topic-pill">Nutella</span><span class="page-pill">${slide.index + 1}/${slide.total}</span></div>`;
    case "footer":
      return `<div class="slide-footer"><span>Conscious choice</span><span>#carousel</span></div>`;
    case "inner":
      return `<div class="slide-inner">${children()}</div>`;
    case "content":
      return `<div class="component-content">${children()}</div>`;
    case "label":
      return `<span class="lime-label">${escapeHtml(node.text ?? "Deep dive")}</span>`;
    case "title":
      return `<h3 class="slide-title fit-text">${highlightImportantWords(getSlideTextSource(slide, node.source ?? "title"))}</h3>`;
    case "description":
      return `<p class="slide-description fit-text fit-box">${escapeHtml(getSlideTextSource(slide, node.source ?? "description"))}</p>`;
    case "quoteMark":
      return `<div class="quote-mark">"</div>`;
    case "cards":
      return renderCardsComponent(slide);
    case "comparison":
      return renderComparisonComponent(slide);
    case "checklist":
      return renderChecklistComponent(slide);
    case "number":
      return `<div class="big-number">${getPrimaryNumber(slide)}</div>`;
    case "cta":
      return `<div class="cta-box fit-text">${escapeHtml(layoutJson.cta)}</div>`;
    default:
      return "";
  }
}

function renderCoverSlide(slide) {
  return renderConfiguredSlide(slide, "cover");
}

function renderTextSlide(slide) {
  return renderConfiguredSlide(slide, "text");
}

function renderQuoteSlide(slide) {
  return renderConfiguredSlide(slide, "quote");
}

function renderCardsSlide(slide) {
  return renderConfiguredSlide(slide, "cards");
}

function renderComparisonSlide(slide) {
  return renderConfiguredSlide(slide, "comparison");
}

function renderChecklistSlide(slide) {
  return renderConfiguredSlide(slide, "checklist");
}

function renderBigNumberSlide(slide) {
  return renderConfiguredSlide(slide, "big-number");
}

function renderFinalCtaSlide(slide) {
  return renderConfiguredSlide(slide, "final-cta");
}

function renderCardsComponent(slide) {
  const cards = splitIntoCards(slide.description || slide.title)
    .slice(0, 4)
    .map((card) => `<div class="mini-card fit-text">${highlightImportantWords(card)}</div>`)
    .join("");

  return `<div class="cards-list">${cards}</div>`;
}

function renderComparisonComponent(slide) {
  const cards = splitIntoCards(slide.description || slide.title);
  const left = cards[0] ?? slide.title;
  const right = cards.slice(1).join(" ") || slide.description || slide.title;

  return `
    <div class="comparison-grid">
      <div class="compare-card compare-card-bad"><span class="compare-mark">X</span><p class="fit-text">${highlightImportantWords(left)}</p></div>
      <div class="compare-card compare-card-good"><span class="compare-mark">OK</span><p class="fit-text">${highlightImportantWords(right)}</p></div>
    </div>
  `;
}

function renderChecklistComponent(slide) {
  const items = splitIntoCards(slide.description || slide.title)
    .slice(0, 4)
    .map((item) => `<li><span class="check-dot"></span><span class="fit-text">${highlightImportantWords(item)}</span></li>`)
    .join("");

  return `<ul class="checklist-list">${items}</ul>`;
}

function getSlideTextSource(slide, source) {
  if (source === "finalTitle") return splitFinalText(slide).title;
  if (source === "finalDescription") return splitFinalText(slide).description;
  return slide[source] ?? "";
}

function getPrimaryNumber(slide) {
  const match = `${slide.title} ${slide.description}`.match(/x?\d+/i);
  return match ? match[0].toUpperCase() : slide.number;
}

function splitIntoCards(text) {
  const sentences = text
    .replace(/\n+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (sentences.length <= 3) return sentences;

  const groups = ["", "", ""];
  sentences.forEach((sentence, index) => {
    groups[index % 3] = `${groups[index % 3]} ${sentence}`.trim();
  });
  return groups.filter(Boolean);
}

function hasNumberSignal(text) {
  return /(?:\d+|x\d+)/i.test(text);
}

function hasProblemSignal(text) {
  return /\b(?:не|ошибка|проблема|problem|mistake|wrong)\b/iu.test(text);
}

function hasListSignal(text) {
  return /(?:^|\n)\s*(?:[-*•]|\d+[.)])\s+/.test(text) || text.split(/[;:]/).length > 3;
}

function splitFinalText(slide) {
  const chunks = slide.description
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  return {
    title: slide.title,
    description: chunks[0] ?? "",
    cta: chunks.slice(1).join(" ") || "Сохраните и отправьте тому, кому это важно.",
  };
}

function highlightImportantWords(text) {
  const escaped = escapeHtml(text);
  return escaped.replace(
    /\b(Nutella|сахар|маркетинг|десерт|завтрак|реклама|состав|выбор)\b/giu,
    '<span class="highlight-word">$1</span>',
  );
}

function fitAllSlides() {
  document.querySelectorAll(".slide").forEach((slide) => {
    fitSlide(slide);
  });
}

function fitSlide(slide) {
  const textElements = [...slide.querySelectorAll(".fit-text")];
  const minimums = new Map();

  textElements.forEach((element) => {
    const size = parseFloat(getComputedStyle(element).fontSize);
    minimums.set(element, Math.max(20, Math.floor(size * 0.52)));
  });

  for (let pass = 0; pass < 80; pass += 1) {
    const overflowing = textElements.filter(isOverflowing);
    const slideOverflowing = slide.scrollHeight > slide.clientHeight || slide.scrollWidth > slide.clientWidth;

    if (!overflowing.length && !slideOverflowing) return;

    const targets = overflowing.length ? overflowing : textElements;
    let changed = false;

    targets.forEach((element) => {
      const current = parseFloat(getComputedStyle(element).fontSize);
      const min = minimums.get(element) ?? 20;

      if (current > min) {
        element.style.fontSize = `${Math.max(min, current - 2)}px`;
        element.style.lineHeight = current > 42 ? "1.08" : "1.15";
        changed = true;
      }
    });

    if (!changed) return;
  }
}

function isOverflowing(element) {
  return element.scrollHeight > element.clientHeight + 2 || element.scrollWidth > element.clientWidth + 2;
}

function scaleSlides() {
  document.querySelectorAll(".slide-shell").forEach((shell) => {
    const scale = shell.querySelector(".slide-scale");
    if (!scale) return;

    const ratio = shell.clientWidth / EXPORT_WIDTH;
    scale.style.transform = `scale(${ratio})`;
  });
}

async function downloadSinglePng(index) {
  const slide = document.querySelector(`.slide[data-index="${index}"]`);
  if (!slide) return;

  try {
    setStatus(`Готовлю PNG для слайда ${index + 1}...`);
    const blob = await createPngBlob(slide);
    downloadBlob(blob, `carousel-slide-${pad(index + 1)}.png`);
    setStatus(`PNG слайда ${index + 1} скачан.`);
  } catch (error) {
    console.error(error);
    setStatus("Не удалось скачать PNG. Проверьте, что html2canvas загрузился.");
  }
}

async function downloadZip() {
  if (!state.slides.length || downloadZipBtn.disabled) return;

  try {
    downloadZipBtn.disabled = true;
    setStatus("Собираю ZIP со всеми PNG...");

    const zip = new JSZip();
    const slides = [...document.querySelectorAll(".slide")];

    for (const [index, slide] of slides.entries()) {
      setStatus(`Рендерю слайд ${index + 1}/${slides.length}...`);
      const blob = await createPngBlob(slide);
      zip.file(`carousel-slide-${pad(index + 1)}.png`, blob);
    }

    const zipBlob = await zip.generateAsync({ type: "blob" });
    downloadBlob(zipBlob, "instagram-carousel.zip");
    setStatus("ZIP скачан.");
  } catch (error) {
    console.error(error);
    setStatus("Не удалось скачать ZIP. Проверьте, что JSZip и html2canvas загрузились.");
  } finally {
    downloadZipBtn.disabled = state.slides.length === 0;
  }
}

async function createPngBlob(slide) {
  if (!window.html2canvas) {
    throw new Error("html2canvas is not loaded");
  }

  const previewScale = slide.closest(".slide-scale");
  const previousTransform = previewScale?.style.transform ?? "";
  const { exportStage, exportSlide } = createExportSlide(slide);

  if (previewScale) {
    previewScale.style.transform = "none";
  }

  document.body.append(exportStage);

  try {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    const canvas = await html2canvas(exportSlide, {
      backgroundColor: null,
      scale: EXPORT_SCALE,
      width: EXPORT_WIDTH,
      height: EXPORT_HEIGHT,
      windowWidth: EXPORT_WIDTH,
      windowHeight: EXPORT_HEIGHT,
      useCORS: true,
      logging: false,
    });

    if (canvas.width < EXPORT_WIDTH || canvas.height < EXPORT_HEIGHT) {
      throw new Error(`PNG is too small: ${canvas.width}x${canvas.height}`);
    }

    return canvasToPngBlob(canvas);
  } finally {
    if (previewScale) {
      previewScale.style.transform = previousTransform;
    }
    exportStage.remove();
    scaleSlides();
  }
}

function createExportSlide(sourceSlide) {
  const exportStage = document.createElement("div");
  const exportSlide = sourceSlide.cloneNode(true);

  exportStage.className = "export-stage";
  Object.assign(exportStage.style, {
    position: "fixed",
    left: `-${EXPORT_WIDTH * 2}px`,
    top: "0",
    width: `${EXPORT_WIDTH}px`,
    height: `${EXPORT_HEIGHT}px`,
    overflow: "hidden",
    pointerEvents: "none",
    transform: "none",
    zIndex: "-1",
  });

  exportSlide.classList.add("is-exporting");
  Object.assign(exportSlide.style, {
    width: `${EXPORT_WIDTH}px`,
    height: `${EXPORT_HEIGHT}px`,
    minWidth: `${EXPORT_WIDTH}px`,
    minHeight: `${EXPORT_HEIGHT}px`,
    maxWidth: `${EXPORT_WIDTH}px`,
    maxHeight: `${EXPORT_HEIGHT}px`,
    transform: "none",
  });

  exportStage.append(exportSlide);
  return { exportStage, exportSlide };
}

function canvasToPngBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Canvas export failed"));
    }, "image/png");
  });
}

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function setStatus(message) {
  statusText.textContent = message;
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function pluralizeSlides(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;

  if (mod10 === 1 && mod100 !== 11) return "слайд";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "слайда";
  return "слайдов";
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function hasComparisonSignal(text) {
  return /(?:vs|versus|before|after|compare|comparison|better|worse|compare|РІСЃ\.?|СЃСЂР°РІРЅ|Р»СѓС‡С€Рµ|С…СѓР¶Рµ)/iu.test(text);
}

function hasQuoteSignal(text) {
  return /(?:["В«В»вЂњвЂќ]|said|quote|РіРѕРІРѕСЂ|С†РёС‚Р°С‚)/iu.test(text);
}

function hasProcessSignal(text) {
  return /(?:step|process|first|then|after|stage|timeline|РїРѕС‚РѕРј|СЃРЅР°С‡Р°Р»Р°|СЌС‚Р°Рї|РїСЂРѕС†РµСЃСЃ)/iu.test(text);
}
