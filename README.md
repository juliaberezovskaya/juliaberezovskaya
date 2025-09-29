# SA Portfolio — GitHub Pages Starter

Готовый стартовый шаблон портфолио системного аналитика (RU/EN, responsive).

## Быстрый старт
1. Создайте репозиторий `username.github.io` (или любой другой).
2. Скопируйте файлы из этого шаблона в репозиторий.
3. В Settings → Pages: Source = Deploy from a branch, Branch = `main` (`/root`).
4. Отредактируйте контакты и ссылки на артефакты в `index.html` и страницах в `projects/`.
5. (Опционально) Положите свои файлы в `files/…`, обновите пути.

## Структура
```
/
  index.html
  /projects
    city-car-driving.html
    roblox-forest.html
    rag-graph.html
  /assets
    styles.css
    script.js
  favicon.svg
  README.md
```
Вы можете добавлять артефакты в `/files/...` и ссылаться на них со страниц.

## Локальная проверка
Откройте `index.html` в браузере, или поднимите локальный сервер:
```bash
python3 -m http.server 8080
```

## Локализация
Кнопка RU/EN переключает язык основных блоков. При необходимости расширьте словарь в `assets/script.js`.

## Лицензия
MIT.
