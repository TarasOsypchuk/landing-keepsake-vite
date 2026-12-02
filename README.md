# Keepsake Landing — Лабораторна робота №9

🔗 **Живий сайт:** https://tarasosypchuk.github.io/landing-keepsake-vite/

## Стек

- Vite + Vituum
- Pug (шаблонізатор)
- SCSS (abstracts, base, layout, components)
- PostCSS + Autoprefixer + Browserslist
- Prettier + Stylelint + husky + lint-staged

## Команди

```bash
npm install       # встановити залежності
npm run dev       # запуск локально
npm run build     # збірка
npm run preview   # перегляд збірки
npm run format    # форматування Prettier
npm run lint:css  # перевірка SCSS
npm run deploy    # публікація на GitHub Pages
```

## Структура проекту

```
src/
 ├─ assets/images/   # зображення (PNG, WebP, AVIF)
 ├─ components/      # Pug-компоненти
 ├─ data/            # дані (works, stats, journal)
 ├─ includes/        # mixins, icons, fonts
 ├─ layouts/         # головний макет
 ├─ pages/           # сторінки
 └─ styles/          # SCSS (abstracts, base, layout, components)
```
