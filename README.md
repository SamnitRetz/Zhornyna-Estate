# Zhornyna Estate — сайт https://zhornyna.estate

Сайт чайної плантації Жорнина та архів оцифрованих статей Zhornyna Plantation Project (ZPP).
Хостинг — GitHub Pages, збирається Jekyll автоматично.

## Структура
- `_data/works.yml` — єдиний перелік праць (бібліографія, метадані, перехресні посилання).
- `_archive/ZPP-DOC-XXXX.md` — сторінка оцифрованої статті: ключ праці + повний текст.
- `archive/ZPP-DOC-XXXX/` — PDF і `SHA256SUMS.txt` статті.
- `_layouts/`, `_includes/`, `assets/site.css` — шаблони й спільний стиль внутрішніх сторінок.
- `bibliography/`, `copyright/` — «Бібліографія» та «Авторські права».
- `index.html` — головна (шаблон `_layouts/home.html`); `standards*.html` — статичні сторінки (без змін).
- `en/` — англійські сторінки: головна, «Фото», «Авторські права», англомовна бібліографія.
- `_data/ui.yml` — написи інтерфейсу (меню, нижній рядок, кнопки) українською й англійською.

## Переклад сторінки
1. Створити сторінку в `en/…` з `lang: en` і `translation: /адреса-української/`.
2. В українській сторінці додати `translation: /en/…/`. Перемикач UA / EN і `hreflang` з'являться на обох.
3. Підписи до світлин англійською — поле `en` у записах `_data/photos.yml`.

## Нова стаття
1. Додати запис у `_data/works.yml` (з полем `zpp`).
2. Покласти PDF і `SHA256SUMS.txt` у `archive/ZPP-DOC-XXXX/`.
3. Створити `_archive/ZPP-DOC-XXXX.md` з `key`, `title`, `permalink: /archive/ZPP-DOC-XXXX/` і повним текстом.

## Аналітика
- `_includes/analytics.html` вставляється в `<head>` усіх сторінок на `base.html` і головної (`index.html`); сторінки `standards*.html` поки без лічильника.
- `goatcounter` у `_config.yml` — код сайту GoatCounter (лічильник без cookies, звіти на https://zhornyna.goatcounter.com). Відкриття PDF з архіву рахуються як події `pdf:/archive/…`.
- `google_site_verification` у `_config.yml` — код мета-тегу Google Search Console (якщо підтверджуємо мета-тегом, а не файлом чи DNS).
- `sitemap.xml` і `robots.txt` генерує плагін `jekyll-sitemap`.
