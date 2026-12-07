---
name: run-dojo
description: Запуск Dojo LMS Lite локально та першого автотесту Playwright. Використовуй, коли просять запустити, підняти, перевірити в браузері чи зупинити застосунок.
---

# Запуск Dojo LMS Lite

## Запустити застосунок

З кореня проєкту:

```sh
npm run up
```

Команда перевіряє версію Node.js (від 22.17.0), створює `.env`, якщо його немає,
виконує `npm ci`, якщо залежності відсутні або застаріли, робить `db:seed` і
запускає dev-сервер на порту з `APP_URL`. Наявні `.env` і дані в базі
зберігаються.

Сервер не завершується сам: Claude запускає команду з `run_in_background: true`.
Повідомлення `LMS уже запущена` означає, що сервер працює і другий не потрібен.

## Перевірити

`http://localhost:3000/api/health` має повернути `{"status":"ok"}`
(порт бери з `APP_URL`). Сторінка входу: `/sign-in`.

Стандартні навчальні акаунти (якщо `SEED_*` у `.env` не змінювали до першого seed):

| Роль          | Email               | Пароль               |
| ------------- | ------------------- | -------------------- |
| Студент       | `student@dojo.test` | `Student-demo-2026!` |
| Адміністратор | `admin@dojo.test`   | `Admin-demo-2026!`   |

Записи на курс лежать у `data/dojo.sqlite`, таблиця `enrollments`. Запит і кроки
для DB Browser for SQLite: `docs/testing/local-setup.md`, розділ 5.

## Зупинити

Ctrl+C у терміналі сервера (Claude зупиняє фонову задачу).

## Перший тест Playwright

Спочатку зупини dev-сервер.

```sh
npx playwright install chromium
npm run build
npm run test:e2e -- tests/e2e/lms.spec.ts -g "invalid login" --headed
```

Тести самі піднімають сервер на порту 3106 з тимчасовою базою.

## Якщо щось не так

- `Порт ... зайнятий`: звільни порт або задай, наприклад,
  `APP_URL=http://localhost:3001` у `.env` і повтори `npm run up`.
- Помилка Origin у формах: відкривай саме ту адресу, що в `APP_URL`
  (`localhost`, а не `127.0.0.1`).
- Немає `.next/standalone/server.js`: `npm run build`.
- Інші симптоми: таблиця в кінці `docs/testing/local-setup.md`.
