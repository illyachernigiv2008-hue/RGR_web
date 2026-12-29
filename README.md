# BREAKDOWN

Інтернет-магазин мерчу рок- та металкор-гуртів: каталог товарів, умови доставки, відгуки та форма замовлення.

**Сайт:** <https://illyachernigiv2008-hue.github.io/RGR_web/>

> Це навчальний проєкт. Товари не продаються, замовлення не обробляються.

## Технології

- HTML5
- CSS3 (власна тема поверх Bootstrap)
- Bootstrap 5.3.3 через CDN
- JavaScript без збирання та залежностей
- Google Fonts (Inter, Oswald)
- GitHub Pages

## Структура проєкту

```text
RGR_web/
├── index.html        # головна
├── catalog.html      # каталог
├── delivery.html     # доставка та оплата
├── reviews.html      # відгуки
├── order.html        # оформлення замовлення
├── 404.html          # сторінку не знайдено
├── css/
│   └── style.css     # налаштування Bootstrap і власні стилі
├── js/
│   ├── catalog.js    # скрипт каталогу
│   └── order.js      # скрипт сторінки замовлення
├── img/
│   ├── og-cover.png  # обкладинка для соцмереж
│   └── *.svg         # зображення товарів
├── favicon.ico
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── README.md
└── .gitignore
```

## Запуск локально

```bash
git clone https://github.com/illyachernigiv2008-hue/RGR_web.git
cd RGR_web
python -m http.server 8000
```

Відкрийте <http://localhost:8000>. Замість Python підійде будь-який локальний сервер, наприклад розширення Live Server для VS Code.

## Автор

Зазульченков Ілля, група ПІ-251
