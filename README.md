# Zhornyna Estate — сайт https://zhornyna.estate

Сайт чайної плантації Жорнина та архів оцифрованих статей Zhornyna Plantation Project (ZPP).
Хостинг — GitHub Pages, збирається Jekyll автоматично.

## Структура
- `_data/works.yml` — єдиний перелік праць (бібліографія, метадані, перехресні посилання).
- `_archive/ZPP-DOC-XXXX.md` — сторінка оцифрованої статті: ключ праці + повний текст.
- `archive/ZPP-DOC-XXXX/` — PDF і `SHA256SUMS.txt` статті.
- `_layouts/`, `_includes/`, `assets/site.css` — шаблони й спільний стиль внутрішніх сторінок.
- `bibliography/`, `copyright/` — «Бібліографія» та «Авторські права».
- `index.html`, `standards*.html` — статичні сторінки (без змін).

## Нова стаття
1. Додати запис у `_data/works.yml` (з полем `zpp`).
2. Покласти PDF і `SHA256SUMS.txt` у `archive/ZPP-DOC-XXXX/`.
3. Створити `_archive/ZPP-DOC-XXXX.md` з `key`, `title`, `permalink: /archive/ZPP-DOC-XXXX/` і повним текстом.
