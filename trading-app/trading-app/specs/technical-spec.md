# Technical Specification: SafeTrade Architecture

## 1. База данных
- **IndexedDB:** Для локального хранения больших объемов исторических данных (свечей) и пользовательских настроек.
- **JSON Dictionary:** Статические файлы переводов для 5 языков (EN, RU, FR, DE, NL).

## 2. Страницы и навигация
- **SPA Architecture:** Реализация на Next.js App Router.
- **I18n Engine:** Динамический роутинг или контекстный провайдер для смены языка без перезагрузки.

## 3. Backend / API
- **WebSockets:** Для получения цен в реальном времени (Binance Streams).
- **Economic Calendar API:** Интеграция с Investing.com или Finnhub для отслеживания новостей и процентных ставок.

## 4. Связи между частями проекта
- **Signal Engine -> UI:** Реактивное обновление карточек сигналов.
- **Lang Context -> Content:** Все строки в приложении проходят через функцию `t('key')`.

---
*Created strictly following the Project Map methodology.*
