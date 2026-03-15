📚 Read Journey — Tracker for Your Reading Progress

Read Journey — це сучасний веб-застосунок для відстеження прочитаних книг, ведення власної бібліотеки та аналізу статистики читання.

Застосунок дозволяє керувати своїм списком книг, фіксувати прогрес читання та отримувати наочну статистику.
Проєкт побудований на React з використанням архітектури Feature-Sliced Design (FSD) для масштабованості та чистої структури коду.

✨ Основні можливості
🔐 Авторизація та доступ
Реєстрація

валідація полів Name / Email / Password

пароль мінімум 7 символів

автоматичний вхід після успішної реєстрації

Логін

перевірка облікових даних

збереження токена у localStorage

Приватні маршрути

Тільки авторизовані користувачі мають доступ до:

бібліотеки

сторінки читання

статистики

📖 Сторінки застосунку
📚 Recommended Page (/recommended)

Сторінка рекомендованих книг:

перегляд списку книг

фільтрація за назвою та автором

серверна пагінація

можливість додати книгу до власної бібліотеки

модальне вікно додавання книги

📖 My Library (/library)

Персональна бібліотека користувача:

додавання власних книг

фільтрація за статусом:

Unread
In progress
Done

видалення книг

можливість розпочати читання

📊 Reading Page (/reading)

Контроль процесу читання:

Start / Stop Reading

можливість фіксувати початок та завершення читання.

Diary

щоденник читання з:

датою

часом

відсотком прочитаного

Statistics

графічна статистика прогресу читання.

🛠 Tech Stack
Technology Description
⚛️ React (Vite) UI framework
🧠 Redux Toolkit State management
💾 Redux Persist Збереження стану
🧭 React Router DOM Routing
📋 React Hook Form Робота з формами
✅ Yup Валідація
🌐 Axios Робота з API
🎨 CSS Modules Стилізація
🔔 React Hot Toast Сповіщення
🧩 Feature-Sliced Design Архітектура
🏗 Архітектура (Feature-Sliced Design)

Проєкт організований за методологією Feature-Sliced Design, що дозволяє:

легко масштабувати застосунок

підтримувати чисту архітектуру

розділяти бізнес-логіку

src/

app/ # провайдери (Redux, Router), глобальні стилі
pages/ # сторінки застосунку
widgets/ # великі UI блоки (Header, Dashboard)
features/ # взаємодії користувача (AuthForm, AddBook, Filters)
entities/ # бізнес-сутності (User, Book) — Redux + API
shared/ # UI-kit, перевикористовувані компоненти, Axios instance
🚀 Запуск проєкту локально

1. Клонувати репозиторій
   git clone https://github.com/YOUR_USERNAME/read-journey.git
2. Перейти у папку проєкту
   cd read-journey
3. Встановити залежності
   npm install
4. Запустити проєкт
   npm run dev

Відкрити в браузері:

http://localhost:5173
🔗 Ресурси

🎨 Figma Design

Read Journey Design

📡 Backend API

Swagger UI

📈 Мета проєкту

Read Journey допомагає користувачам:

систематизувати читання

аналізувати прогрес

мотивувати себе читати більше

📖 Track your reading. Understand your progress. Grow every day.
