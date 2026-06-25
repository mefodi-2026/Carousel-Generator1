# Carousel Engine Architecture

Проект больше не должен расширяться через отдельный HTML для каждого слайда. Рабочий путь:

1. Текст парсится в обычные slide-данные.
2. `getLayoutType` выбирает layout по сигналам текста и избегает повторов подряд.
3. `createSlideLayoutJson` собирает JSON-структуру слайда: `template`, `layout`, `variant`, `regions`.
4. `renderConfiguredSlide` передает эту структуру в `renderComponent`.
5. `renderComponent` собирает DOM из переиспользуемых компонентов.

## Где что лежит

- `script.js` - runtime engine, renderer, выбор layout, экспорт PNG/ZIP.
- `layouts/layouts.json` - контракт layout-конфигов для будущего AI.
- `components/components.json` - список поддержанных компонентов.
- `templates/*/template.json` - metadata дизайн-шаблонов.
- `style.css` - визуальные темы и layout-variant классы.
- `decor-rules.js` - смысловые категории, ключевые слова и наборы декора.
- `decor-engine.js` - анализ слайда и генерация decor config.
- `assets/decor/` - будущие SVG/стикеры/декоративные ассеты.

## Как добавить шаблон

1. Создать папку `templates/my-template/template.json`.
2. Добавить запись в `templates` в `script.js`.
3. Добавить radio option в `index.html`.
4. Добавить CSS-секцию `.template-my-template` в `style.css`.

## Как добавить layout

1. Добавить layout в `layoutConfigs` в `script.js`.
2. Добавить такой же контракт в `layouts/layouts.json`.
3. Если нужен новый компонент, добавить его case в `renderComponent`.
4. Добавить CSS для `.layout-my-layout` и `.variant-my-layout-*`.

AI в будущем должен генерировать только структуру вроде `layout.json`; движок сам соберет DOM и экспортирует PNG/ZIP.

## Как добавить Decor

1. Добавить новую категорию в `decor-rules.js`.
2. Описать `keywords`, `emojis`, `icons`, `badges`, `shapes`.
3. Если нужен новый icon, добавить SVG path в `inlineIcon` внутри `decor-engine.js`.
4. Если нужен новый внешний вид, добавить CSS для `.decor-*` в `style.css`.

Decor Engine возвращает объект с `category`, `intensity`, `emojis`, `icons`, `stickers`, `underlines`, `badges`, `shapes`, `placement`. Renderer вставляет его отдельным `.decor-layer`, не внутрь текстовых блоков.
