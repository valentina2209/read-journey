📚 Read Journey — Tracker for Your Reading Progress
Read Journey — це сучасний веб-застосунок для відстеження прочитаних книг, ведення власної бібліотеки та аналізу статистики читання. Проєкт побудований на React з використанням архітектурного підходу Feature-Sliced Design (FSD).

🚀 Технологічний стек
Frontend: React (Vite)

State Management: Redux Toolkit + Redux Persist

Routing: React Router DOM

Forms & Validation: React Hook Form + Yup

API: Axios

Styling: CSS Modules

Notifications: React Hot Toast

Architecture: Feature-Sliced Design (FSD)

🛠 Функціонал проєкту
🔐 Авторизація та Доступ
Реєстрація: Валідація даних (Name, Email, Password >= 7 символів). Автоматичний вхід після успішної реєстрації.

Логінізація: Перевірка облікових даних, збереження токенів у localStorage.

Приватні роути: Тільки авторизовані користувачі мають доступ до бібліотеки та статистики.

📖 Сторінки для авторизованих користувачів
Recommended Page (/recommended):

Перегляд списку рекомендованих книг.

Фільтрація за назвою та автором.

Серверна пагінація.

Додавання книг до власної бібліотеки через модальне вікно.

My Library (/library):

Додавання власних книг вручну.

Фільтрація книг за статусом (Unread, In progress, Done).

Видалення книг.

Можливість розпочати читання обраної книги.

Reading Page (/reading):

Контроль процесу читання (Start/Stop).

Diary: Щоденник подій з датами, часом та відсотком прочитаного.

Statistics: Графічне відображення прогресу читання.

📂 Структура проекту (FSD)
Plaintext
src/
├── app/ # Провайдери (Redux, Router), глобальні стилі
├── pages/ # Сторінки додатку (Register, Login, Library, etc.)
├── widgets/ # Складні компоненти (Header, Dashboard)
├── features/ # Взаємодії (AuthForm, AddBook, Filters)
├── entities/ # Бізнес-сутності (User, Book) — логіка Redux та API
└── shared/ # Перевикористовувані компоненти (Button, Input, UI-kit, Axios instance)
🚦 Як запустити проект локально
Клонувати репозиторій:

Bash
git clone https://github.com/YOUR_USERNAME/read-journey.git
Встановити залежності:

Bash
npm install
Запустити режим розробки:

Bash
npm run dev
Відкрити в браузері: http://localhost:5173

🔗 Ресурси
Макет у Figma: Read Journey Design

Backend API Documentation: Swagger UI
